<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const userStore = useUserStore()

const username = ref('')
const password = ref('')
const error = ref('')

function submit() {
  error.value = ''
  const result = userStore.login(username.value, password.value)
  if (result.ok) {
    router.push({ name: 'todo' })
  } else {
    error.value = result.error || 'Ошибка входа'
  }
}
</script>

<template>
  <main class="auth-page">
    <h1>Вход</h1>
    <form class="auth-form" @submit.prevent="submit" aria-label="Форма входа">
      <label for="login-username">Имя пользователя</label>
      <input
        id="login-username"
        v-model="username"
        type="text"
        autocomplete="username"
        required
        aria-required="true"
      />

      <label for="login-password">Пароль</label>
      <input
        id="login-password"
        v-model="password"
        type="password"
        autocomplete="current-password"
        required
        aria-required="true"
      />

      <p v-if="error" class="error" role="alert">{{ error }}</p>

      <button type="submit" :disabled="!username.trim() || !password">Войти</button>

      <p class="hint">
        Нет аккаунта? <RouterLink to="/register">Зарегистрироваться</RouterLink>
      </p>
    </form>
  </main>
</template>