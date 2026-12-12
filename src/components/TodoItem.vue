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