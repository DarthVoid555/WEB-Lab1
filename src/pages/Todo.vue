<script setup lang="ts">
import { ref } from 'vue'
import { useTodoStore } from '@/stores/todo'
import TodoItem from '@/components/TodoItem.vue'
import TodoModal from '@/components/TodoModal.vue'

const todoStore = useTodoStore()

const newTitle = ref('')
const editingId = ref<string | null>(null)

function submit() {
  todoStore.add(newTitle.value)
  newTitle.value = ''
}

function openEdit(id: string) {
  editingId.value = id
}

function closeEdit() {
  editingId.value = null
}
</script>

<template>
  <main class="todo-page">
    <h1>Мои задачи</h1>

    <form class="add-form" @submit.prevent="submit">
      <label for="new-todo" class="sr-only">Новая задача</label>
      <input
        id="new-todo"
        v-model="newTitle"
        type="text"
        placeholder="Что нужно сделать?"
        aria-label="Новая задача"
      />
      <button type="submit" :disabled="!newTitle.trim()">Добавить</button>
    </form>

    <div class="filters">
      <input
        v-model="todoStore.search"
        type="search"
        placeholder="Поиск"
        aria-label="Поиск задач"
      />
      <label>
        <input
          v-model="todoStore.showCompleted"
          type="checkbox"
        />
        Показывать выполненные
      </label>
    </div>

    <ul class="todo-list">
      <TodoItem
        v-for="t in todoStore.userTodos"
        :key="t.id"
        :todo="t"
        @toggle="todoStore.toggle(t.id)"
        @edit="openEdit(t.id)"
        @remove="todoStore.remove(t.id)"
      />
    </ul>

    <TodoModal
      v-if="editingId"
      :todo-id="editingId"
      @close="closeEdit"
    />
  </main>
</template>