<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  loading?: boolean
  block?: boolean
}

interface Emits {
  (e: 'click'): void
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  disabled: false,
  loading: false,
  block: false
})

const emit = defineEmits<Emits>()

const variantClasses = {
  primary: 'bg-primary-600 hover:bg-primary-700 text-white',
  secondary: 'bg-gray-600 hover:bg-gray-700 text-white',
  success: 'bg-green-600 hover:bg-green-700 text-white',
  danger: 'bg-red-600 hover:bg-red-700 text-white',
  warning: 'bg-yellow-600 hover:bg-yellow-700 text-white'
}

const sizeClasses = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-6 py-3 text-lg'
}

const handleClick = () => {
  if (!props.disabled && !props.loading) {
    emit('click')
  }
}
</script>

<template>
  <button
    :class="[
      'rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2',
      variantClasses[variant],
      sizeClasses[size],
      {
        'opacity-50 cursor-not-allowed': disabled || loading,
        'w-full': block,
        'focus:ring-primary-500': variant === 'primary',
        'focus:ring-gray-500': variant === 'secondary',
        'focus:ring-green-500': variant === 'success',
        'focus:ring-red-500': variant === 'danger',
        'focus:ring-yellow-500': variant === 'warning'
      }
    ]"
    @click="handleClick"
    :disabled="disabled || loading"
  >
    <span v-if="loading" class="flex items-center">
      <span class="animate-spin mr-2">⏳</span>
      Loading...
    </span>
    <span v-else>
      <slot />
    </span>
  </button>
</template>