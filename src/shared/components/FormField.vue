<script setup lang="ts">
interface Props {
  label?: string
  error?: string
  required?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  label: '',
  error: '',
  required: false
})
</script>

<template>
  <div class="mb-4">
    <label 
      v-if="label" 
      class="block text-sm font-medium text-gray-700 mb-2"
      :class="{ 'text-red-600': error }"
    >
      {{ label }}
      <span v-if="required" class="text-red-500">*</span>
    </label>
    
    <slot />
    
    <p v-if="error" class="mt-1 text-sm text-red-600">
      {{ error }}
    </p>
  </div>
</template>