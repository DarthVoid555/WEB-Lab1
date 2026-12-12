import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { useUserStore } from './user'
import type { Todo } from '@/types/todo'

const STORAGE_KEY = 'todo-items'

function loadTodos(): Todo[] {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return []
  try {
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (t): t is Todo =>
        typeof t === 'object' &&
        t !== null &&
        typeof t.id === 'string' &&
        typeof t.userId === 'string' &&
        typeof t.title === 'string'
    )
  } catch {
    return []
  }
}

function saveTodos(todos: Todo[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
}

export const useTodoStore = defineStore('todo', () => {
  const todos = ref<Todo[]>(loadTodos())
  const search = ref('')
  const showCompleted = ref(true)

  const userStore = useUserStore()

  const userTodos = computed<Todo[]>(() => {
    const id = userStore.currentUserId
    if (!id) return []
    const q = search.value.trim().toLowerCase()
    return todos.value
        .filter((t: Todo) => t.userId === id)
        .filter((t: Todo) => (showCompleted.value ? true : !t.completed))
        .filter((t: Todo) => (q ? t.title.toLowerCase().includes(q) : true))
  })

  function add(title: string) {
    const userId = userStore.currentUserId
    if (!userId) return
    const trimmed = title.trim()
    if (!trimmed) return
    const todo: Todo = {
      id: crypto.randomUUID(),
      userId,
      title: trimmed,
      completed: false,
      createdAt: Date.now()
    }
    todos.value = [...todos.value, todo]
    saveTodos(todos.value)
  }

  function toggle(id: string) {
    const t = todos.value.find((x: Todo) => x.id === id)
    if (!t) return
    t.completed = !t.completed
    todos.value = [...todos.value]
    saveTodos(todos.value)
  }

  function update(id: string, title: string) {
    const t = todos.value.find((x: Todo) => x.id === id)
    if (!t) return
    const trimmed = title.trim()
    if (!trimmed) return
    t.title = trimmed
    todos.value = [...todos.value]
    saveTodos(todos.value)
  }

  function remove(id: string) {
    todos.value = todos.value.filter((x: Todo) => x.id !== id)
    saveTodos(todos.value)
  }

  return { todos, search, showCompleted, userTodos, add, toggle, update, remove }
})