<script setup lang="ts">
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()
</script>

<template>
  <main class="about-page">
    <h1>О проекте</h1>
    <p>
      Учебное приложение To-Do на Vue 3, Vite, Pinia, Vue Router и TypeScript.
      Задачи сохраняются в localStorage и изолированы по пользователям.
    </p>
    <p v-if="userStore.currentUser">
      Вы вошли как <strong>{{ userStore.currentUser.username }}</strong>.
    </p>
    <p v-else>
      Вы не авторизованы.
      <RouterLink to="/login">Войти</RouterLink> или
      <RouterLink to="/register">зарегистрироваться</RouterLink>.
    </p>
  </main>
</template>