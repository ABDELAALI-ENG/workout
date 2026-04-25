import { defineStore } from 'pinia'
import type { CommunityPost, Comment } from '@/types'
import { communityService } from '@/services/communityService'
import { mockPosts } from './mockData'

interface CommunityState {
  posts: CommunityPost[]
  loading: boolean
  error: string | null
}

export const useCommunityStore = defineStore('community', {
  state: (): CommunityState => ({
    posts: [],
    loading: false,
    error: null
  }),

  getters: {
    popularPosts: (state) => {
      return [...state.posts]
        .sort((a, b) => b.likes - a.likes)
        .slice(0, 5)
    },
    recentPosts: (state) => {
      return state.posts
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    }
  },

  actions: {
    async fetchPosts() {
      this.loading = true
      try {
        // Use mock data for now, can switch to API later
        this.posts = [...mockPosts]
        // Uncomment below to use actual API
        // const posts = await communityService.getPosts()
        // this.posts = posts
      } catch (error) {
        this.error = 'Failed to fetch posts'
        console.error(error)
        // Fallback to mock data on error
        this.posts = [...mockPosts]
      } finally {
        this.loading = false
      }
    },

    async createPost(postData: Omit<CommunityPost, 'id' | 'createdAt' | 'likes' | 'comments' | 'author' | 'isLiked' | 'showComments' | 'newComment'>) {
      this.loading = true
      try {
        // Create mock post
        const newPost: CommunityPost = {
          id: `post_${Date.now()}`,
          ...postData,
          author: {
            id: 'current-user',
            name: 'You',
            avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
          },
          likes: 0,
          comments: [],
          createdAt: new Date().toISOString(),
          isLiked: false,
          showComments: false,
          newComment: ''
        } as any // Type assertion to handle extended properties
        
        this.posts.unshift(newPost)
        return newPost
      } catch (error) {
        this.error = 'Failed to create post'
        throw error
      } finally {
        this.loading = false
      }
    },

    async addComment(postId: string, content: string) {
      try {
        // Create mock comment
        const newComment: Comment = {
          id: `comment_${Date.now()}`,
          content,
          author: {
            id: 'current-user',
            name: 'You',
            avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
          },
          createdAt: new Date().toISOString()
        }
        
        const post = this.posts.find(p => p.id === postId)
        if (post) {
          post.comments.push(newComment)
        }
        return newComment
      } catch (error) {
        this.error = 'Failed to add comment'
        throw error
      }
    },

    toggleLike(postId: string) {
      const post = this.posts.find(p => p.id === postId)
      if (post) {
        post.isLiked = !post.isLiked
        post.likes += post.isLiked ? 1 : -1
      }
    },

    toggleComments(postId: string) {
      const post = this.posts.find(p => p.id === postId)
      if (post) {
        post.showComments = !post.showComments
      }
    }
  }
})