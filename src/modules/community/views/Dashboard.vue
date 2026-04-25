<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useCommunityStore } from '../store'
import type { CommunityPost } from '../types'

// Icons (using Heroicons classes)
const SearchIcon = 'search'
const PlusIcon = 'plus'
const XIcon = 'x'
const DotsHorizontalIcon = 'dots-horizontal'
const HeartIcon = 'heart'
const ChatBubbleLeftRightIcon = 'chat-bubble-left-right'
const ArrowUpTrayIcon = 'arrow-up-tray'
const FireIcon = 'fire'
const TrophyIcon = 'trophy'
const UserGroupIcon = 'user-group'
const CalendarIcon = 'calendar'
const LightBulbIcon = 'light-bulb'

const communityStore = useCommunityStore()

// Reactive state
const activeTab = ref('feed')
const showCreatePost = ref(false)
const searchQuery = ref('')
const isLoading = ref(false)

const newPost = ref({
  content: '',
  hasImage: false,
  category: 'general'
})

// Computed properties
const filteredPosts = computed(() => {
  let posts = activeTab.value === 'trending' 
    ? communityStore.popularPosts 
    : communityStore.recentPosts
  
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    posts = posts.filter(post => 
      post.content.toLowerCase().includes(query) ||
      post.author.name.toLowerCase().includes(query) ||
      post.category.toLowerCase().includes(query)
    )
  }
  
  return posts.map(post => ({
    ...post,
    showComments: post.showComments || false,
    newComment: ''
  }))
})

// Mock data for sidebar
const trendingTopics = [
  { id: 1, name: 'WorkoutMotivation', posts: 1247 },
  { id: 2, name: 'HealthyEating', posts: 892 },
  { id: 3, name: 'FitnessJourney', posts: 654 },
  { id: 4, name: 'GymLife', posts: 432 },
  { id: 5, name: 'StrengthTraining', posts: 321 }
]

const topContributors = [
  { id: 1, name: 'Alex Johnson', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face', posts: 156 },
  { id: 2, name: 'Sarah Chen', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face', posts: 142 },
  { id: 3, name: 'Mike Rodriguez', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face', posts: 128 }
]

// Methods
const handleCreatePost = () => {
  if (!newPost.value.content.trim()) return
  
  const postData = {
    content: newPost.value.content,
    category: newPost.value.category as any,
    image: newPost.value.hasImage ? 'https://images.unsplash.com/photo-1534367507873-d2d7e24c38ae?w=600&h=400&fit=crop' : undefined
  }
  
  communityStore.createPost(postData)
  newPost.value = { content: '', hasImage: false, category: 'general' }
  showCreatePost.value = false
}

const toggleLike = (postId: string) => {
  const post = communityStore.recentPosts.find(p => p.id === postId)
  if (post) {
    post.isLiked = !post.isLiked
    post.likes += post.isLiked ? 1 : -1
  }
}

const toggleComments = (postId: string) => {
  const post = communityStore.recentPosts.find(p => p.id === postId)
  if (post) {
    post.showComments = !post.showComments
  }
}

const addComment = (postId: string) => {
  const post = communityStore.recentPosts.find(p => p.id === postId)
  if (post && post.newComment?.trim()) {
    communityStore.addComment(postId, post.newComment.trim())
    post.newComment = ''
  }
}

const formatDate = (date: string) => {
  const now = new Date()
  const postDate = new Date(date)
  const diffInHours = Math.floor((now.getTime() - postDate.getTime()) / (1000 * 60 * 60))
  
  if (diffInHours < 1) return 'Just now'
  if (diffInHours < 24) return `${diffInHours}h ago`
  if (diffInHours < 168) return `${Math.floor(diffInHours / 24)}d ago`
  return postDate.toLocaleDateString()
}

const calculateEngagementScore = (post: CommunityPost) => {
  const baseScore = post.likes + post.comments.length * 2
  const timeDecay = Math.max(1, (new Date().getTime() - new Date(post.createdAt).getTime()) / (1000 * 60 * 60 * 24))
  return Math.round(baseScore / Math.sqrt(timeDecay))
}

const loadMorePosts = () => {
  isLoading.value = true
  setTimeout(() => {
    // Simulate loading more posts
    isLoading.value = false
  }, 1000)
}

onMounted(() => {
  communityStore.fetchPosts()
})
</script>

<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <div class="bg-white shadow-sm border-b sticky top-0 z-10">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          <div class="flex items-center space-x-4">
            <h1 class="text-xl font-bold text-gray-900">Community</h1>
            <div class="flex space-x-1 bg-gray-100 rounded-lg p-1">
              <button 
                @click="activeTab = 'feed'"
                :class="[
                  activeTab === 'feed' ? 'bg-white shadow-sm' : 'hover:bg-gray-200',
                  'px-3 py-1 rounded-md text-sm font-medium transition-all'
                ]"
              >
                Feed
              </button>
              <button 
                @click="activeTab = 'trending'"
                :class="[
                  activeTab === 'trending' ? 'bg-white shadow-sm' : 'hover:bg-gray-200',
                  'px-3 py-1 rounded-md text-sm font-medium transition-all'
                ]"
              >
                Trending
              </button>
            </div>
          </div>
          
          <div class="flex items-center space-x-3">
            <div class="relative">
              <input 
                v-model="searchQuery"
                type="text" 
                placeholder="Search posts..." 
                class="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
              >
              <SearchIcon class="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            </div>
            <button 
              @click="showCreatePost = true"
              class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
            >
              <PlusIcon class="h-5 w-5" />
              <span>New Post</span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <!-- Main Content -->
        <div class="lg:col-span-3">
          <!-- Create Post Modal -->
          <transition name="fade">
            <div v-if="showCreatePost" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div class="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
                <div class="p-6 border-b">
                  <div class="flex items-center justify-between">
                    <h3 class="text-lg font-semibold">Create New Post</h3>
                    <button @click="showCreatePost = false" class="text-gray-400 hover:text-gray-600">
                      <XIcon class="h-6 w-6" />
                    </button>
                  </div>
                </div>
                <div class="p-6">
                  <textarea 
                    v-model="newPost.content"
                    placeholder="Share your fitness journey, tips, or achievements..." 
                    class="w-full h-32 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  ></textarea>
                  
                  <div class="mt-4 flex items-center space-x-4">
                    <label class="flex items-center space-x-2 cursor-pointer">
                      <input 
                        v-model="newPost.hasImage" 
                        type="checkbox" 
                        class="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      >
                      <span class="text-sm text-gray-600">Add Image</span>
                    </label>
                    
                    <select 
                      v-model="newPost.category"
                      class="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="general">General</option>
                      <option value="workout">Workout</option>
                      <option value="nutrition">Nutrition</option>
                      <option value="progress">Progress</option>
                      <option value="tips">Tips & Advice</option>
                    </select>
                  </div>
                  
                  <div class="mt-6 flex justify-end space-x-3">
                    <button 
                      @click="showCreatePost = false"
                      class="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      Cancel
                    </button>
                    <button 
                      @click="handleCreatePost"
                      :disabled="!newPost.content.trim()"
                      :class="[
                        newPost.content.trim() ? 'bg-blue-500 hover:bg-blue-600' : 'bg-gray-300 cursor-not-allowed',
                        'px-4 py-2 text-white rounded-lg transition-colors'
                      ]"
                    >
                      Post
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </transition>

          <!-- Posts Feed -->
          <div class="space-y-6">
            <div v-for="post in filteredPosts" :key="post.id" class="bg-white rounded-xl shadow-sm border hover:shadow-md transition-shadow">
              <div class="p-6">
                <!-- Post Header -->
                <div class="flex items-start justify-between mb-4">
                  <div class="flex items-center space-x-3">
                    <img 
                      :src="post.author.avatar" 
                      :alt="post.author.name"
                      class="w-10 h-10 rounded-full object-cover"
                    >
                    <div>
                      <h4 class="font-semibold text-gray-900">{{ post.author.name }}</h4>
                      <p class="text-sm text-gray-500">{{ formatDate(post.createdAt) }} • {{ post.category }}</p>
                    </div>
                  </div>
                  <button class="text-gray-400 hover:text-gray-600 p-1">
                    <DotsHorizontalIcon class="h-5 w-5" />
                  </button>
                </div>

                <!-- Post Content -->
                <div class="mb-4">
                  <p class="text-gray-800 whitespace-pre-wrap">{{ post.content }}</p>
                  <img 
                    v-if="post.image" 
                    :src="post.image" 
                    :alt="post.content.substring(0, 50)"
                    class="mt-3 rounded-lg max-h-96 w-full object-cover"
                  >
                </div>

                <!-- Post Stats -->
                <div class="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div class="flex items-center space-x-6">
                    <button 
                      @click="toggleLike(post.id)"
                      :class="[
                        post.isLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-500',
                        'flex items-center space-x-2 transition-colors'
                      ]"
                    >
                      <HeartIcon :class="['h-5 w-5', post.isLiked ? 'fill-current' : '']" />
                      <span>{{ post.likes }}</span>
                    </button>
                    
                    <button 
                      @click="toggleComments(post.id)"
                      class="flex items-center space-x-2 text-gray-500 hover:text-blue-500 transition-colors"
                    >
                      <ChatBubbleLeftRightIcon class="h-5 w-5" />
                      <span>{{ post.comments.length }}</span>
                    </button>
                    
                    <button class="flex items-center space-x-2 text-gray-500 hover:text-green-500 transition-colors">
                      <ArrowUpTrayIcon class="h-5 w-5" />
                      <span>Share</span>
                    </button>
                  </div>
                  
                  <div class="flex items-center space-x-2 text-sm text-gray-500">
                    <FireIcon class="h-4 w-4 text-orange-500" />
                    <span>{{ calculateEngagementScore(post) }}</span>
                  </div>
                </div>

                <!-- Comments Section -->
                <transition name="slide">
                  <div v-if="post.showComments" class="mt-6 pt-6 border-t border-gray-100">
                    <!-- Add Comment -->
                    <div class="flex items-start space-x-3 mb-4">
                      <img 
                        src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face" 
                        alt="Current User"
                        class="w-8 h-8 rounded-full object-cover"
                      >
                      <div class="flex-1">
                        <textarea 
                          v-model="post.newComment"
                          placeholder="Write a comment..." 
                          class="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                          rows="2"
                        ></textarea>
                        <div class="flex justify-end mt-2">
                          <button 
                            @click="addComment(post.id)"
                            :disabled="!post.newComment?.trim()"
                            :class="[
                              post.newComment?.trim() ? 'bg-blue-500 hover:bg-blue-600' : 'bg-gray-300 cursor-not-allowed',
                              'px-3 py-1 text-white rounded-lg text-sm transition-colors'
                            ]"
                          >
                            Comment
                          </button>
                        </div>
                      </div>
                    </div>

                    <!-- Existing Comments -->
                    <div class="space-y-4">
                      <div v-for="comment in post.comments" :key="comment.id" class="flex items-start space-x-3">
                        <img 
                          :src="comment.author.avatar" 
                          :alt="comment.author.name"
                          class="w-8 h-8 rounded-full object-cover"
                        >
                        <div class="flex-1 bg-gray-50 rounded-lg p-3">
                          <div class="flex items-center justify-between mb-1">
                            <span class="font-medium text-sm">{{ comment.author.name }}</span>
                            <span class="text-xs text-gray-500">{{ formatDate(comment.createdAt) }}</span>
                          </div>
                          <p class="text-gray-700 text-sm">{{ comment.content }}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </transition>
              </div>
            </div>

            <!-- Loading State -->
            <div v-if="isLoading" class="text-center py-12">
              <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
              <p class="mt-2 text-gray-600">Loading more posts...</p>
            </div>

            <!-- Empty State -->
            <div v-if="filteredPosts.length === 0 && !isLoading" class="text-center py-12">
              <div class="mx-auto h-16 w-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                <ChatBubbleLeftRightIcon class="h-8 w-8 text-gray-400" />
              </div>
              <h3 class="text-lg font-medium text-gray-900 mb-2">No posts yet</h3>
              <p class="text-gray-500 mb-4">Be the first to share something with the community!</p>
              <button 
                @click="showCreatePost = true"
                class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg inline-flex items-center space-x-2 transition-colors"
              >
                <PlusIcon class="h-5 w-5" />
                <span>Create First Post</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Sidebar -->
        <div class="lg:col-span-1">
          <div class="sticky top-24 space-y-6">
            <!-- Trending Topics -->
            <div class="bg-white rounded-xl shadow-sm border p-6">
              <h3 class="font-semibold text-gray-900 mb-4 flex items-center">
                <FireIcon class="h-5 w-5 text-orange-500 mr-2" />
                Trending Topics
              </h3>
              <div class="space-y-3">
                <div 
                  v-for="topic in trendingTopics" 
                  :key="topic.id"
                  class="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  <span class="text-sm font-medium text-gray-700">#{{ topic.name }}</span>
                  <span class="text-xs text-gray-500">{{ topic.posts }} posts</span>
                </div>
              </div>
            </div>

            <!-- Top Contributors -->
            <div class="bg-white rounded-xl shadow-sm border p-6">
              <h3 class="font-semibold text-gray-900 mb-4">Top Contributors</h3>
              <div class="space-y-4">
                <div 
                  v-for="contributor in topContributors" 
                  :key="contributor.id"
                  class="flex items-center space-x-3"
                >
                  <img 
                    :src="contributor.avatar" 
                    :alt="contributor.name"
                    class="w-10 h-10 rounded-full object-cover"
                  >
                  <div class="flex-1 min-w-0">
                    <p class="text-sm font-medium text-gray-900 truncate">{{ contributor.name }}</p>
                    <p class="text-xs text-gray-500">{{ contributor.posts }} posts</p>
                  </div>
                  <div class="flex-shrink-0">
                    <TrophyIcon class="h-5 w-5 text-yellow-500" />
                  </div>
                </div>
              </div>
            </div>

            <!-- Quick Actions -->
            <div class="bg-white rounded-xl shadow-sm border p-6">
              <h3 class="font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div class="space-y-2">
                <button class="w-full text-left p-3 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-3">
                  <UserGroupIcon class="h-5 w-5 text-blue-500" />
                  <span class="text-sm">Find Workout Buddies</span>
                </button>
                <button class="w-full text-left p-3 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-3">
                  <CalendarIcon class="h-5 w-5 text-green-500" />
                  <span class="text-sm">Join Challenges</span>
                </button>
                <button class="w-full text-left p-3 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-3">
                  <LightBulbIcon class="h-5 w-5 text-purple-500" />
                  <span class="text-sm">Fitness Tips</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Transitions */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s ease;
  max-height: 1000px;
  overflow: hidden;
}

.slide-enter-from,
.slide-leave-to {
  max-height: 0;
  opacity: 0;
  transform: translateY(-10px);
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 3px;
}

::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}

/* Loading spinner animation */
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.animate-spin {
  animation: spin 1s linear infinite;
}

/* Responsive adjustments */
@media (max-width: 1024px) {
  .lg\:col-span-3 {
    grid-column: span 4 / span 4;
  }
  
  .lg\:col-span-1 {
    display: none;
  }
}

@media (max-width: 768px) {
  .w-64 {
    width: 100%;
  }
  
  .space-x-4 > :not([hidden]) ~ :not([hidden]) {
    margin-left: 1rem;
  }
  
  .space-x-3 > :not([hidden]) ~ :not([hidden]) {
    margin-left: 0.75rem;
  }
}
</style>