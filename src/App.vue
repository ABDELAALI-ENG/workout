<script setup lang="ts">
import { onMounted } from 'vue'
import { useGlobalStore } from './stores/global'

const globalStore = useGlobalStore()

onMounted(() => {
  globalStore.initializeApp()
})
</script>

<template>
  <RouterView />
</template>

<style>
#app {
  height: 100vh;
  width: 100vw;
  overflow: hidden;
}
</style>
