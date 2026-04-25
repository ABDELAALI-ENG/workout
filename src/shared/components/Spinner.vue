<script setup lang="ts">
interface Props {
  isLoading?: boolean
  size?: 'sm' | 'md' | 'lg'
}

const props = withDefaults(defineProps<Props>(), {
  isLoading: true,
  size: 'md'
})

const sizeClasses = {
  sm: 'h-4 w-4',
  md: 'h-8 w-8',
  lg: 'h-12 w-12'
}
</script>

<template>
  <div v-if="isLoading" class="flex justify-center items-center">
    <div 
      class="animate-spin rounded-full border-b-2 border-primary-600"
      :class="sizeClasses[size]"
    ></div>
    <span class="ml-2 text-gray-600">Loading...</span>
  </div>
</template>