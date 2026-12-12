<script setup lang="ts">
import type { Todo } from '@/types/todo'

defineProps<{
  todo: Todo
}>()

defineEmits<{
  toggle: []
  edit: []
  remove: []
}>()
</script>

<template>
  <li class="todo-item" :class="{ completed: todo.completed }">
    <span class="title" @click="$emit('toggle')">
      <input
        type="checkbox"
        :checked="todo.completed"
        :aria-label="`Отметить задачу «${todo.title}» как ${todo.completed ? 'не выполненную' : 'выполненную'}`"
        @change="$emit('toggle')"
      />
      {{ todo.title }}
    </span>
    <div class="actions">
      <button type="button" @click="$emit('edit')" aria-label="Редактировать задачу">
        ✎
      </button>
      <button type="button" @click="$emit('remove')" aria-label="Удалить задачу">
        ✕
      </button>
    </div>
  </li>
</template>

<style scoped>
.todo-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  margin-bottom: 8px;
}

.todo-item.completed .title {
  text-decoration: line-through;
  opacity: 0.6;
}

.title {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.actions button {
  background: none;
  color: #1976d2;
  border: none;
  cursor: pointer;
  font-size: 18px;
  margin-left: 8px;
}

@media (max-width: 600px) {
  .todo-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
  
  .actions {
    align-self: flex-end;
  }
}
</style>