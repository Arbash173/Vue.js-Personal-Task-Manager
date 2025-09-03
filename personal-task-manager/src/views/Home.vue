<template>
  <div class="home">
    <div class="home__header">
      <h1 class="home__title">Welcome to Your Task Manager</h1>
      <p class="home__subtitle">Stay organized and boost your productivity</p>
    </div>

    <!-- Quick Stats Cards -->
    <div class="home__stats-grid">
      <div class="home__stat-card">
        <div class="home__stat-icon home__stat-icon--total">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M9 12l2 2 4-4"></path>
            <path d="M21 12c-1 0-2-1-2-2s1-2 2-2 2 1 2 2-1 2-2 2z"></path>
            <path d="M3 12c1 0 2-1 2-2s-1-2-2-2-2 1-2 2 1 2 2 2z"></path>
            <path d="M12 3c0 1-1 2-2 2s-2 1-2 2 1 2 2 2 2-1 2-2 1-2 2-2 2-1 2-2-1-2-2-2z"></path>
            <path d="M12 21c0-1 1-2 2-2s2-1 2-2-1-2-2-2-2 1-2 2-1 2-2 2-2-1-2-2 1-2 2-2z"></path>
          </svg>
        </div>
        <div class="home__stat-content">
          <h3 class="home__stat-number">{{ taskStats.total }}</h3>
          <p class="home__stat-label">Total Tasks</p>
        </div>
      </div>

      <div class="home__stat-card">
        <div class="home__stat-icon home__stat-icon--pending">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"></circle>
            <polyline points="12,6 12,12 16,14"></polyline>
          </svg>
        </div>
        <div class="home__stat-content">
          <h3 class="home__stat-number">{{ taskStats.pending }}</h3>
          <p class="home__stat-label">Pending</p>
        </div>
      </div>

      <div class="home__stat-card">
        <div class="home__stat-icon home__stat-icon--completed">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22,4 12,14.01 9,11.01"></polyline>
          </svg>
        </div>
        <div class="home__stat-content">
          <h3 class="home__stat-number">{{ taskStats.completed }}</h3>
          <p class="home__stat-label">Completed</p>
        </div>
      </div>

      <div v-if="taskStats.overdue > 0" class="home__stat-card">
        <div class="home__stat-icon home__stat-icon--overdue">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="6" x2="12" y2="12"></line>
            <line x1="12" y1="12" x2="16" y2="12"></line>
          </svg>
        </div>
        <div class="home__stat-content">
          <h3 class="home__stat-number">{{ taskStats.overdue }}</h3>
          <p class="home__stat-label">Overdue</p>
        </div>
      </div>
    </div>

    <!-- Recent Tasks -->
    <div class="home__section">
      <div class="home__section-header">
        <h2 class="home__section-title">Recent Tasks</h2>
        <RouterLink to="/tasks" class="home__section-link">View All</RouterLink>
      </div>
      
      <div v-if="recentTasks.length === 0" class="home__empty">
        <div class="home__empty-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M9 12l2 2 4-4"></path>
            <path d="M21 12c-1 0-2-1-2-2s1-2 2-2 2 1 2 2-1 2-2 2z"></path>
            <path d="M3 12c1 0 2-1 2-2s-1-2-2-2-2 1-2 2 1 2 2 2z"></path>
            <path d="M12 3c0 1-1 2-2 2s-2 1-2 2 1 2 2 2 2-1 2-2 1-2 2-2 2-1 2-2-1-2-2-2z"></path>
            <path d="M12 21c0-1 1-2 2-2s2-1 2-2-1-2-2-2-2 1-2 2-1 2-2 2-2-1-2-2 1-2 2-2z"></path>
          </svg>
        </div>
        <h3 class="home__empty-title">No tasks yet</h3>
        <p class="home__empty-message">Create your first task to get started!</p>
        <RouterLink to="/tasks" class="home__empty-btn">Add Your First Task</RouterLink>
      </div>

      <div v-else class="home__tasks">
        <TaskItem
          v-for="task in recentTasks"
          :key="task.id"
          :task="task"
          @toggle-complete="handleToggleComplete"
          @edit="handleEdit"
          @delete="handleDelete"
        />
      </div>
    </div>

    <!-- Quick Actions -->
    <div class="home__section">
      <h2 class="home__section-title">Quick Actions</h2>
      <div class="home__actions">
        <RouterLink to="/tasks" class="home__action-btn">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          Add New Task
        </RouterLink>
        <RouterLink to="/stats" class="home__action-btn">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="20" x2="18" y2="10"></line>
            <line x1="12" y1="20" x2="12" y2="4"></line>
            <line x1="6" y1="20" x2="6" y2="14"></line>
          </svg>
          View Statistics
        </RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import TaskItem from '@/components/TaskItem.vue'
import type { Task } from '@/types'

// Component name for linting
defineOptions({
  name: 'HomeView'
})

// Props
interface Props {
  tasks: Task[]
  taskStats: {
    total: number
    completed: number
    pending: number
    overdue: number
  }
}

const props = defineProps<Props>()

// Emits
const emit = defineEmits<{
  toggleComplete: [id: string]
  edit: [task: Task]
  delete: [id: string]
}>()

// Computed properties
const recentTasks = computed(() => {
  return props.tasks
    .filter(task => !task.completed)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5)
})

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
.home {
  padding: 32px;
  max-width: 1200px;
  margin: 0 auto;
}

.home__header {
  text-align: center;
  margin-bottom: 48px;
}

.home__title {
  margin: 0 0 12px 0;
  font-size: 2.5rem;
  font-weight: 700;
  color: var(--text-primary);
}

.home__subtitle {
  margin: 0;
  font-size: 1.1rem;
  color: var(--text-secondary);
}

.home__stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 24px;
  margin-bottom: 48px;
}

.home__stat-card {
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: 12px;
  padding: 24px;
  display: flex;
  align-items: center;
  gap: 16px;
  transition: all 0.3s ease;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.home__stat-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.home__stat-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 12px;
  flex-shrink: 0;
}

.home__stat-icon--total {
  background: var(--primary-color-bg);
  color: var(--primary-color);
}

.home__stat-icon--pending {
  background: var(--warning-color-bg);
  color: var(--warning-color);
}

.home__stat-icon--completed {
  background: var(--success-color-bg);
  color: var(--success-color);
}

.home__stat-icon--overdue {
  background: var(--error-color-bg);
  color: var(--error-color);
}

.home__stat-content {
  flex: 1;
}

.home__stat-number {
  margin: 0 0 4px 0;
  font-size: 2rem;
  font-weight: 700;
  color: var(--text-primary);
}

.home__stat-label {
  margin: 0;
  font-size: 0.9rem;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.home__section {
  margin-bottom: 48px;
}

.home__section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}

.home__section-title {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--text-primary);
}

.home__section-link {
  color: var(--primary-color);
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s ease;
}

.home__section-link:hover {
  color: var(--primary-color-dark);
}

.home__empty {
  text-align: center;
  padding: 48px 24px;
  color: var(--text-secondary);
}

.home__empty-icon {
  margin-bottom: 16px;
  opacity: 0.5;
}

.home__empty-title {
  margin: 0 0 8px 0;
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--text-primary);
}

.home__empty-message {
  margin: 0 0 24px 0;
  font-size: 1rem;
  line-height: 1.5;
}

.home__empty-btn {
  display: inline-block;
  padding: 12px 24px;
  background: var(--primary-color);
  color: white;
  text-decoration: none;
  border-radius: 8px;
  font-weight: 500;
  transition: all 0.2s ease;
}

.home__empty-btn:hover {
  background: var(--primary-color-dark);
  transform: translateY(-1px);
}

.home__tasks {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.home__actions {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.home__action-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 16px 24px;
  background: var(--primary-color);
  color: white;
  text-decoration: none;
  border-radius: 8px;
  font-weight: 500;
  transition: all 0.2s ease;
}

.home__action-btn:hover {
  background: var(--primary-color-dark);
  transform: translateY(-1px);
}

/* Dark mode adjustments */
.dark .home__stat-card {
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
}

.dark .home__stat-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
}

/* Responsive design */
@media (max-width: 768px) {
  .home {
    padding: 24px 16px;
  }
  
  .home__title {
    font-size: 2rem;
  }
  
  .home__stats-grid {
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 16px;
  }
  
  .home__stat-card {
    padding: 20px;
  }
  
  .home__stat-number {
    font-size: 1.75rem;
  }
  
  .home__actions {
    flex-direction: column;
  }
  
  .home__action-btn {
    width: 100%;
    justify-content: center;
  }
}

@media (max-width: 480px) {
  .home__stats-grid {
    grid-template-columns: 1fr;
  }
  
  .home__stat-card {
    flex-direction: column;
    text-align: center;
    gap: 12px;
  }
}
</style>
