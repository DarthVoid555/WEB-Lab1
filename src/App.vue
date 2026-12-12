<script setup lang="ts">
import { RouterView, RouterLink } from 'vue-router'
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()
</script>
<template>
    <div class="app">
      <RouterView />
    </div>
  </template>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
.app-header {
  padding: 12px 16px;
  border-bottom: 1px solid currentColor;
}
.nav {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}
.logout {
  background: none;
  border: 1px solid currentColor;
  cursor: pointer;
  padding: 4px 10px;
  color: inherit;
}
</style>