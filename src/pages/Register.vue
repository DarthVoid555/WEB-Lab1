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
  const result = userStore.register(username.value, password.value)
  if (result.ok) {
    router.push({ name: 'login' })
  } else {
    error.value = result.error || 'Ошибка регистрации'
  }
}
</script>

<template>
  <main class="auth-page">
    <h1>Регистрация</h1>
    <form class="auth-form" @submit.prevent="submit" aria-label="Форма регистрации">
      <label for="reg-username">Имя пользователя</label>
      <input
        id="reg-username"
        v-model="username"
        type="text"
        autocomplete="username"
        required
        aria-required="true"
      />

      <label for="reg-password">Пароль</label>
      <input
        id="reg-password"
        v-model="password"
        type="password"
        autocomplete="new-password"
        required
        aria-required="true"
      />

      <p v-if="error" class="error" role="alert">{{ error }}</p>

      <button type="submit" :disabled="!username.trim() || !password">Создать аккаунт</button>

      <p class="hint">
        Уже есть аккаунт? <RouterLink to="/login">Войти</RouterLink>
      </p>
    </form>
  </main>
</template>