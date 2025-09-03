<template>
  <div class="task-list">
    <!-- Search and Filters -->
    <div class="task-list__controls">
      <div class="task-list__search">
        <div class="task-list__search-input">
          <svg class="task-list__search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.35-4.35"></path>
          </svg>
          <input
            :value="filters.search"
            @input="(e) => emit('update:search', (e.target as HTMLInputElement).value)"
            type="text"
            placeholder="Search tasks..."
            class="task-list__search-field"
          />
        </div>
      </div>

      <div class="task-list__filters">
        <select :value="filters.status" @change="(e) => emit('update:status', (e.target as HTMLSelectElement).value)" class="task-list__filter">
          <option value="all">All Tasks</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>

        <select :value="filters.priority" @change="(e) => emit('update:priority', (e.target as HTMLSelectElement).value)" class="task-list__filter">
          <option value="all">All Priorities</option>
          <option value="high">High Priority</option>
          <option value="medium">Medium Priority</option>
          <option value="low">Low Priority</option>
        </select>

        <select :value="filters.category" @change="(e) => emit('update:category', (e.target as HTMLSelectElement).value)" class="task-list__filter">
          <option value="">All Categories</option>
          <option v-for="category in categories" :key="category" :value="category">
            {{ category }}
          </option>
        </select>
      </div>
    </div>

    <!-- Task Statistics -->
    <div class="task-list__stats">
      <div class="task-list__stat">
        <span class="task-list__stat-number">{{ taskStats.total }}</span>
        <span class="task-list__stat-label">Total</span>
      </div>
      <div class="task-list__stat">
        <span class="task-list__stat-number task-list__stat-number--pending">{{ taskStats.pending }}</span>
        <span class="task-list__stat-label">Pending</span>
      </div>
      <div class="task-list__stat">
        <span class="task-list__stat-number task-list__stat-number--completed">{{ taskStats.completed }}</span>
        <span class="task-list__stat-label">Completed</span>
      </div>
      <div v-if="taskStats.overdue > 0" class="task-list__stat">
        <span class="task-list__stat-number task-list__stat-number--overdue">{{ taskStats.overdue }}</span>
        <span class="task-list__stat-label">Overdue</span>
      </div>
    </div>

    <!-- Task Items -->
    <div class="task-list__content">
      <div v-if="filteredTasks.length === 0" class="task-list__empty">
        <div class="task-list__empty-icon">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M9 12l2 2 4-4"></path>
            <path d="M21 12c-1 0-2-1-2-2s1-2 2-2 2 1 2 2-1 2-2 2z"></path>
            <path d="M3 12c1 0 2-1 2-2s-1-2-2-2-2 1-2 2 1 2 2 2z"></path>
            <path d="M12 3c0 1-1 2-2 2s-2 1-2 2 1 2 2 2 2-1 2-2 1-2 2-2 2-1 2-2-1-2-2-2z"></path>
            <path d="M12 21c0-1 1-2 2-2s2-1 2-2-1-2-2-2-2 1-2 2-1 2-2 2-2-1-2-2 1-2 2-2z"></path>
          </svg>
        </div>
        <h3 class="task-list__empty-title">No tasks found</h3>
        <p class="task-list__empty-message">
          {{ filters.search || filters.status !== 'all' || filters.priority !== 'all' || filters.category
            ? 'Try adjusting your filters or search terms.'
            : 'Create your first task to get started!' }}
        </p>
        <button 
          v-if="!filters.search && filters.status === 'all' && filters.priority === 'all' && !filters.category"
          @click="$emit('addTask')"
          class="task-list__empty-btn"
        >
          Add Your First Task
        </button>
      </div>

      <TransitionGroup 
        v-else
        name="task-list"
        tag="div"
        class="task-list__items"
      >
        <TaskItem
          v-for="task in filteredTasks"
          :key="task.id"
          :task="task"
          @toggle-complete="handleToggleComplete"
          @edit="handleEdit"
          @delete="handleDelete"
        />
      </TransitionGroup>
    </div>

    <!-- Add Task Button -->
    <div class="task-list__add">
      <button 
        @click="$emit('addTask')"
        class="task-list__add-btn"
        title="Add new task"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
        Add Task
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import TaskItem from './TaskItem.vue'
import type { Task } from '@/types'

// Props
interface Props {
  tasks: Task[]
  filteredTasks: Task[]
  taskStats: {
    total: number
    completed: number
    pending: number
    overdue: number
  }
  filters: {
    status: string
    priority: string
    category: string
    search: string
  }
  categories: string[]
}

defineProps<Props>()

// Emits
const emit = defineEmits<{
  addTask: []
  toggleComplete: [id: string]
  edit: [task: Task]
  delete: [id: string]
  'update:search': [value: string]
  'update:status': [value: string]
  'update:priority': [value: string]
  'update:category': [value: string]
}>()

// Event handlers
const handleToggleComplete = (id: string) => {
  emit('toggleComplete', id)
}

const handleEdit = (task: Task) => {
  emit('edit', task)
}

const handleDelete = (id: string) => {
  emit('delete', id)
}
</script>

<style scoped>
.task-list {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.task-list__controls {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.task-list__search {
  flex: 1;
}

.task-list__search-input {
  position: relative;
  display: flex;
  align-items: center;
}

.task-list__search-icon {
  position: absolute;
  left: 16px;
  color: var(--text-secondary);
  pointer-events: none;
}

.task-list__search-field {
  width: 100%;
  padding: 12px 16px 12px 48px;
  border: 2px solid var(--input-border);
  border-radius: 8px;
  background: var(--input-bg);
  color: var(--text-primary);
  font-size: 1rem;
  transition: all 0.2s ease;
}

.task-list__search-field:focus {
  outline: none;
  border-color: var(--primary-color);
  box-shadow: 0 0 0 3px var(--primary-color-alpha);
}

.task-list__filters {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.task-list__filter {
  padding: 8px 12px;
  border: 1px solid var(--border-color);
  border-radius: 6px;
  background: var(--input-bg);
  color: var(--text-primary);
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.2s ease;
}

.task-list__filter:focus {
  outline: none;
  border-color: var(--primary-color);
  box-shadow: 0 0 0 2px var(--primary-color-alpha);
}

.task-list__stats {
  display: flex;
  gap: 16px;
  padding: 16px;
  background: var(--stats-bg);
  border-radius: 8px;
  border: 1px solid var(--stats-border);
}

.task-list__stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  flex: 1;
}

.task-list__stat-number {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-primary);
}

.task-list__stat-number--pending {
  color: var(--warning-color);
}

.task-list__stat-number--completed {
  color: var(--success-color);
}

.task-list__stat-number--overdue {
  color: var(--error-color);
}

.task-list__stat-label {
  font-size: 0.8rem;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.task-list__content {
  flex: 1;
}

.task-list__empty {
  text-align: center;
  padding: 48px 24px;
  color: var(--text-secondary);
}

.task-list__empty-icon {
  margin-bottom: 16px;
  opacity: 0.5;
}

.task-list__empty-title {
  margin: 0 0 8px 0;
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--text-primary);
}

.task-list__empty-message {
  margin: 0 0 24px 0;
  font-size: 1rem;
  line-height: 1.5;
}

.task-list__empty-btn {
  padding: 12px 24px;
  background: var(--primary-color);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.task-list__empty-btn:hover {
  background: var(--primary-color-dark);
  transform: translateY(-1px);
}

.task-list__items {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.task-list__add {
  display: flex;
  justify-content: center;
  padding-top: 16px;
  border-top: 1px solid var(--divider-color);
}

.task-list__add-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  background: var(--primary-color);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.task-list__add-btn:hover {
  background: var(--primary-color-dark);
  transform: translateY(-1px);
}

/* Transition animations */
.task-list-enter-active,
.task-list-leave-active {
  transition: all 0.3s ease;
}

.task-list-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

.task-list-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}

.task-list-move {
  transition: transform 0.3s ease;
}

/* Responsive design */
@media (max-width: 768px) {
  .task-list__controls {
    gap: 12px;
  }
  
  .task-list__filters {
    gap: 8px;
  }
  
  .task-list__filter {
    flex: 1;
    min-width: 120px;
  }
  
  .task-list__stats {
    padding: 12px;
    gap: 12px;
  }
  
  .task-list__stat-number {
    font-size: 1.25rem;
  }
  
  .task-list__empty {
    padding: 32px 16px;
  }
}

@media (max-width: 480px) {
  .task-list__filters {
    flex-direction: column;
  }
  
  .task-list__filter {
    width: 100%;
  }
  
  .task-list__stats {
    flex-wrap: wrap;
  }
  
  .task-list__stat {
    min-width: 80px;
  }
}
</style>
