<template>
  <div 
    class="task-item"
    :class="{
      'task-item--completed': task.completed,
      'task-item--overdue': isOverdue,
      'task-item--high-priority': task.priority === 'high',
      'task-item--medium-priority': task.priority === 'medium',
      'task-item--low-priority': task.priority === 'low'
    }"
  >
    <div class="task-item__header">
      <div class="task-item__checkbox">
        <input
          type="checkbox"
          :checked="task.completed"
          @change="handleToggleComplete"
          class="task-item__checkbox-input"
        />
        <span class="task-item__checkbox-custom"></span>
      </div>
      
      <div class="task-item__title-section">
        <h3 class="task-item__title" :class="{ 'task-item__title--completed': task.completed }">
          {{ task.title }}
        </h3>
        <div class="task-item__meta">
          <span class="task-item__priority" :class="`task-item__priority--${task.priority}`">
            {{ task.priority }}
          </span>
          <span v-if="task.category" class="task-item__category">
            {{ task.category }}
          </span>
          <span v-if="task.dueDate" class="task-item__due-date" :class="{ 'task-item__due-date--overdue': isOverdue }">
            {{ formatDueDate }}
          </span>
        </div>
      </div>
      
      <div class="task-item__actions">
        <button 
          @click="handleEdit"
          class="task-item__action-btn task-item__action-btn--edit"
          title="Edit task"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
            <path d="m18.5 2.5 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
          </svg>
        </button>
        <button 
          @click="handleDelete"
          class="task-item__action-btn task-item__action-btn--delete"
          title="Delete task"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="3,6 5,6 21,6"></polyline>
            <path d="m19,6v14a2,2 0 0,1 -2,2H7a2,2 0 0,1 -2,-2V6m3,0V4a2,2 0 0,1 2,-2h4a2,2 0 0,1 2,2v2"></path>
          </svg>
        </button>
      </div>
    </div>
    
    <div v-if="task.description" class="task-item__description">
      {{ task.description }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Task } from '@/types'

// Props
interface Props {
  task: Task
}

const props = defineProps<Props>()

// Emits
const emit = defineEmits<{
  toggleComplete: [id: string]
  edit: [task: Task]
  delete: [id: string]
}>()

// Computed properties
const isOverdue = computed(() => {
  if (!props.task.dueDate || props.task.completed) return false
  return new Date(props.task.dueDate) < new Date()
})

const formatDueDate = computed(() => {
  if (!props.task.dueDate) return ''
  
  const dueDate = new Date(props.task.dueDate)
  const today = new Date()
  const tomorrow = new Date(today)
  tomorrow.setDate(tomorrow.getDate() + 1)
  
  if (dueDate.toDateString() === today.toDateString()) {
    return 'Today'
  } else if (dueDate.toDateString() === tomorrow.toDateString()) {
    return 'Tomorrow'
  } else {
    return dueDate.toLocaleDateString()
  }
})

// Event handlers
const handleToggleComplete = () => {
  emit('toggleComplete', props.task.id)
}

const handleEdit = () => {
  emit('edit', props.task)
}

const handleDelete = () => {
  emit('delete', props.task.id)
}
</script>

<style scoped>
.task-item {
  background: var(--task-bg);
  border: 1px solid var(--task-border);
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 12px;
  transition: all 0.3s ease;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.task-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.task-item--completed {
  opacity: 0.7;
  background: var(--task-completed-bg);
}

.task-item--overdue {
  border-color: var(--error-color);
  background: var(--task-overdue-bg);
}

.task-item--high-priority {
  border-left: 4px solid var(--priority-high);
}

.task-item--medium-priority {
  border-left: 4px solid var(--priority-medium);
}

.task-item--low-priority {
  border-left: 4px solid var(--priority-low);
}

.task-item__header {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.task-item__checkbox {
  position: relative;
  flex-shrink: 0;
}

.task-item__checkbox-input {
  position: absolute;
  opacity: 0;
  cursor: pointer;
  height: 0;
  width: 0;
}

.task-item__checkbox-custom {
  position: relative;
  display: block;
  width: 20px;
  height: 20px;
  border: 2px solid var(--checkbox-border);
  border-radius: 4px;
  background: var(--checkbox-bg);
  transition: all 0.2s ease;
}

.task-item__checkbox-input:checked + .task-item__checkbox-custom {
  background: var(--primary-color);
  border-color: var(--primary-color);
}

.task-item__checkbox-input:checked + .task-item__checkbox-custom::after {
  content: '';
  position: absolute;
  left: 6px;
  top: 2px;
  width: 6px;
  height: 10px;
  border: solid white;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}

.task-item__title-section {
  flex: 1;
  min-width: 0;
}

.task-item__title {
  margin: 0 0 8px 0;
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--text-primary);
  line-height: 1.3;
}

.task-item__title--completed {
  text-decoration: line-through;
  color: var(--text-secondary);
}

.task-item__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.task-item__priority {
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.task-item__priority--high {
  background: var(--priority-high-bg);
  color: var(--priority-high);
}

.task-item__priority--medium {
  background: var(--priority-medium-bg);
  color: var(--priority-medium);
}

.task-item__priority--low {
  background: var(--priority-low-bg);
  color: var(--priority-low);
}

.task-item__category {
  padding: 2px 8px;
  background: var(--category-bg);
  color: var(--category-text);
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 500;
}

.task-item__due-date {
  font-size: 0.75rem;
  color: var(--text-secondary);
}

.task-item__due-date--overdue {
  color: var(--error-color);
  font-weight: 600;
}

.task-item__actions {
  display: flex;
  gap: 4px;
  flex-shrink: 0;
}

.task-item__action-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.2s ease;
}

.task-item__action-btn:hover {
  background: var(--action-hover-bg);
  color: var(--text-primary);
}

.task-item__action-btn--edit:hover {
  color: var(--primary-color);
}

.task-item__action-btn--delete:hover {
  color: var(--error-color);
}

.task-item__description {
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid var(--divider-color);
  color: var(--text-secondary);
  font-size: 0.9rem;
  line-height: 1.5;
}

/* Dark mode adjustments */
.dark .task-item {
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
}

.dark .task-item:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
}

/* Responsive design */
@media (max-width: 640px) {
  .task-item {
    padding: 12px;
  }
  
  .task-item__header {
    gap: 8px;
  }
  
  .task-item__meta {
    gap: 6px;
  }
  
  .task-item__actions {
    gap: 2px;
  }
  
  .task-item__action-btn {
    width: 28px;
    height: 28px;
  }
}
</style>
