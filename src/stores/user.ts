import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { User, UserPublic } from '@/types/user'

const STORAGE_KEY = 'todo-users'

function loadUsers(): User[] {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return []
  try {
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (u): u is User =>
        typeof u === 'object' &&
        u !== null &&
        typeof u.id === 'string' &&
        typeof u.username === 'string'
    )
  } catch {
    return []
  }
}

function saveUsers(users: User[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users))
}

export const useUserStore = defineStore('user', () => {
  const users = ref<User[]>(loadUsers())
  const currentUserId = ref<string | null>(localStorage.getItem('todo-current-user'))

  const currentUser = computed<UserPublic | null>(() => {
    if (!currentUserId.value) return null
    const u = users.value.find((x: User) => x.id === currentUserId.value)
    if (!u) return null
    return {
      id: u.id,
      username: u.username,
      createdAt: u.createdAt
    }
  })

  function register(username: string, password: string): { ok: boolean; error?: string } {
    const trimmed = username.trim()
    if (!trimmed || !password) return { ok: false, error: 'Заполните поля' }
    if (users.value.some((u: User) => u.username.toLowerCase() === trimmed.toLowerCase())) {
      return { ok: false, error: 'Пользователь уже существует' }
    }
    const user: User = {
      id: crypto.randomUUID(),
      username: trimmed,
      password,
      createdAt: Date.now()
    }
    users.value = [...users.value, user]
    saveUsers(users.value)
    return { ok: true }
  }

  function login(username: string, password: string): { ok: boolean; error?: string } {
    const u = users.value.find(
        (x: User) => x.username.toLowerCase() === username.trim().toLowerCase()
    )
    if (!u || u.password !== password) return { ok: false, error: 'Неверные данные' }
    currentUserId.value = u.id
    localStorage.setItem('todo-current-user', u.id)
    return { ok: true }
  }

  function logout() {
    currentUserId.value = null
    localStorage.removeItem('todo-current-user')
  }

  return { users, currentUserId, currentUser, register, login, logout }
})