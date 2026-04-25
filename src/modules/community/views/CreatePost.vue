<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useCommunityStore } from '../store'
import type { CommunityPost } from '@/types'

const router = useRouter()
const communityStore = useCommunityStore()

const formData = reactive({
  content: '',
  image: ''
})

const isSubmitting = ref(false)
const imagePreview = ref<string | null>(null)
const showImageUpload = ref(false)

const handleImageUpload = (event: Event) => {
  const file = (event.target as HTMLInputElement).files?.[0]
  if (file) {
    const reader = new FileReader()
    reader.onload = (e) => {
      imagePreview.value = e.target?.result as string
      formData.image = file.name // In real app, this would be upload URL
    }
    reader.readAsDataURL(file)
  }
}

const removeImage = () => {
  imagePreview.value = null
  formData.image = ''
}

const handleSubmit = async () => {
  isSubmitting.value = true
  try {
    const postData: Omit<CommunityPost, 'id' | 'createdAt' | 'likes' | 'comments' | 'author'> = {
      content: formData.content,
      image: formData.image || undefined
    }
    
    // Mock author data
    const postWithAuthor = {
      ...postData,
      author: {
        id: 'current-user',
        name: 'You',
        avatar: 'https://ui-avatars.com/api/?name=You&background=random'
      }
    }
    
    await communityStore.createPost(postWithAuthor)
    router.push('/community')
  } catch (error) {
    console.error('Failed to create post:', error)
  } finally {
    isSubmitting.value = false
  }
}

const cancel = () => {
  router.push('/community')
}
</script>

<template>
  <div class="max-w-2xl mx-auto">
    <div class="mb-6">
      <h1 class="text-2xl font-bold text-gray-900 mb-2">Create Post</h1>
      <p class="text-gray-600">Share your fitness journey with the community</p>
    </div>

    <form @submit.prevent="handleSubmit" class="bg-white rounded-xl shadow-sm p-6">
      <!-- Content -->
      <div class="mb-6">
        <label class="block text-sm font-medium text-gray-700 mb-2">
          What's on your mind? *
        </label>
        <textarea
          v-model="formData.content"
          rows="6"
          placeholder="Share your workout, achievement, tip, or anything fitness-related..."
          class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
          required
        ></textarea>
        <div class="mt-2 text-right text-sm text-gray-500">
          {{ formData.content.length }}/500 characters
        </div>
      </div>

      <!-- Image Upload -->
      <div class="mb-6">
        <div class="flex items-center justify-between mb-3">
          <label class="block text-sm font-medium text-gray-700">
            Add Photo (Optional)
          </label>
          <button
            v-if="!imagePreview"
            type="button"
            @click="showImageUpload = !showImageUpload"
            class="text-primary-600 hover:text-primary-700 text-sm font-medium"
          >
            {{ showImageUpload ? 'Cancel' : '+ Add Photo' }}
          </button>
        </div>

        <!-- Image Upload Area -->
        <div v-if="showImageUpload && !imagePreview" class="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
          <div class="text-gray-400 mb-4">
            <svg class="mx-auto h-12 w-12" stroke="currentColor" fill="none" viewBox="0 0 48 48">
              <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </div>
          <p class="text-gray-600 mb-4">Drag and drop your image here, or click to browse</p>
          <input
            type="file"
            accept="image/*"
            @change="handleImageUpload"
            class="hidden"
            id="image-upload"
          />
          <label
            for="image-upload"
            class="inline-flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors cursor-pointer"
          >
            Choose File
          </label>
        </div>

        <!-- Image Preview -->
        <div v-if="imagePreview" class="relative">
          <img
            :src="imagePreview"
            alt="Preview"
            class="rounded-lg max-h-64 w-full object-cover"
          />
          <button
            type="button"
            @click="removeImage"
            class="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
          >
            ×
          </button>
        </div>
      </div>

      <!-- Preview -->
      <div v-if="formData.content" class="mb-6 p-4 bg-gray-50 rounded-lg">
        <h3 class="font-medium text-gray-900 mb-3">Preview</h3>
        <div class="bg-white rounded-lg p-4 border">
          <div class="flex items-center mb-3">
            <div class="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center mr-3">
              <span class="text-gray-600 font-medium">Y</span>
            </div>
            <div>
              <div class="font-medium text-gray-900">You</div>
              <div class="text-sm text-gray-500">Just now</div>
            </div>
          </div>
          <p class="text-gray-800 whitespace-pre-wrap">{{ formData.content }}</p>
          <div v-if="imagePreview" class="mt-3">
            <img :src="imagePreview" alt="Post image" class="rounded-lg max-h-48 w-full object-cover" />
          </div>
        </div>
      </div>

      <!-- Hashtags Suggestion -->
      <div class="mb-6">
        <label class="block text-sm font-medium text-gray-700 mb-2">
          Popular Hashtags
        </label>
        <div class="flex flex-wrap gap-2">
          <span
            v-for="tag in ['#fitness', '#workout', '#healthylifestyle', '#motivation', '#gymlife']"
            :key="tag"
            class="px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm cursor-pointer hover:bg-primary-200 transition-colors"
            @click="formData.content += ` ${tag}`"
          >
            {{ tag }}
          </span>
        </div>
      </div>

      <!-- Form Actions -->
      <div class="flex justify-end space-x-4 pt-6 border-t border-gray-200">
        <button
          type="button"
          @click="cancel"
          class="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          :disabled="isSubmitting || !formData.content.trim()"
          class="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
        >
          <span v-if="isSubmitting" class="animate-spin mr-2">⏳</span>
          {{ isSubmitting ? 'Posting...' : 'Post to Community' }}
        </button>
      </div>
    </form>
  </div>
</template>