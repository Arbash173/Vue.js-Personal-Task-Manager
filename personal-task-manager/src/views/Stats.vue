<template>
  <div class="stats">
    <div class="stats__header">
      <h1 class="stats__title">Task Statistics</h1>
      <p class="stats__subtitle">Track your productivity and progress</p>
    </div>

    <!-- Overview Cards -->
    <div class="stats__overview">
      <div class="stats__card">
        <div class="stats__card-icon stats__card-icon--total">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M9 12l2 2 4-4"></path>
            <path d="M21 12c-1 0-2-1-2-2s1-2 2-2 2 1 2 2-1 2-2 2z"></path>
            <path d="M3 12c1 0 2-1 2-2s-1-2-2-2-2 1-2 2 1 2 2 2z"></path>
            <path d="M12 3c0 1-1 2-2 2s-2 1-2 2 1 2 2 2 2-1 2-2 1-2 2-2 2-1 2-2-1-2-2-2z"></path>
            <path d="M12 21c0-1 1-2 2-2s2-1 2-2-1-2-2-2-2 1-2 2-1 2-2 2-2-1-2-2 1-2 2-2z"></path>
          </svg>
        </div>
        <div class="stats__card-content">
          <h3 class="stats__card-number">{{ taskStats.total }}</h3>
          <p class="stats__card-label">Total Tasks</p>
        </div>
      </div>

      <div class="stats__card">
        <div class="stats__card-icon stats__card-icon--completed">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22,4 12,14.01 9,11.01"></polyline>
          </svg>
        </div>
        <div class="stats__card-content">
          <h3 class="stats__card-number">{{ taskStats.completed }}</h3>
          <p class="stats__card-label">Completed</p>
          <p class="stats__card-percentage">{{ completionRate }}%</p>
        </div>
      </div>

      <div class="stats__card">
        <div class="stats__card-icon stats__card-icon--pending">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"></circle>
            <polyline points="12,6 12,12 16,14"></polyline>
          </svg>
        </div>
        <div class="stats__card-content">
          <h3 class="stats__card-number">{{ taskStats.pending }}</h3>
          <p class="stats__card-label">Pending</p>
          <p class="stats__card-percentage">{{ pendingRate }}%</p>
        </div>
      </div>

      <div v-if="taskStats.overdue > 0" class="stats__card">
        <div class="stats__card-icon stats__card-icon--overdue">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="6" x2="12" y2="12"></line>
            <line x1="12" y1="12" x2="16" y2="12"></line>
          </svg>
        </div>
        <div class="stats__card-content">
          <h3 class="stats__card-number">{{ taskStats.overdue }}</h3>
          <p class="stats__card-label">Overdue</p>
          <p class="stats__card-percentage">{{ overdueRate }}%</p>
        </div>
      </div>
    </div>

    <!-- Charts Section -->
    <div class="stats__charts">
      <!-- Priority Distribution -->
      <div class="stats__chart-section">
        <h2 class="stats__chart-title">Priority Distribution</h2>
        <div class="stats__priority-chart">
          <div class="stats__priority-item">
            <div class="stats__priority-bar">
              <div 
                class="stats__priority-fill stats__priority-fill--high"
                :style="{ width: `${priorityPercentages.high}%` }"
              ></div>
            </div>
            <div class="stats__priority-info">
              <span class="stats__priority-label">High Priority</span>
              <span class="stats__priority-count">{{ taskStats.byPriority.high }}</span>
            </div>
          </div>
          
          <div class="stats__priority-item">
            <div class="stats__priority-bar">
              <div 
                class="stats__priority-fill stats__priority-fill--medium"
                :style="{ width: `${priorityPercentages.medium}%` }"
              ></div>
            </div>
            <div class="stats__priority-info">
              <span class="stats__priority-label">Medium Priority</span>
              <span class="stats__priority-count">{{ taskStats.byPriority.medium }}</span>
            </div>
          </div>
          
          <div class="stats__priority-item">
            <div class="stats__priority-bar">
              <div 
                class="stats__priority-fill stats__priority-fill--low"
                :style="{ width: `${priorityPercentages.low}%` }"
              ></div>
            </div>
            <div class="stats__priority-info">
              <span class="stats__priority-label">Low Priority</span>
              <span class="stats__priority-count">{{ taskStats.byPriority.low }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Category Distribution -->
      <div v-if="Object.keys(taskStats.byCategory).length > 0" class="stats__chart-section">
        <h2 class="stats__chart-title">Category Distribution</h2>
        <div class="stats__category-chart">
          <div 
            v-for="(count, category) in taskStats.byCategory" 
            :key="category"
            class="stats__category-item"
          >
            <div class="stats__category-bar">
              <div 
                class="stats__category-fill"
                :style="{ 
                  width: `${(count / taskStats.total) * 100}%`,
                  backgroundColor: getCategoryColor(category)
                }"
              ></div>
            </div>
            <div class="stats__category-info">
              <span class="stats__category-label">{{ category }}</span>
              <span class="stats__category-count">{{ count }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Recent Activity -->
    <div class="stats__activity">
      <h2 class="stats__activity-title">Recent Activity</h2>
      <div v-if="recentTasks.length === 0" class="stats__empty">
        <p>No recent activity to display.</p>
      </div>
      <div v-else class="stats__activity-list">
        <div 
          v-for="task in recentTasks" 
          :key="task.id"
          class="stats__activity-item"
        >
          <div class="stats__activity-icon">
            <svg v-if="task.completed" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
              <polyline points="22,4 12,14.01 9,11.01"></polyline>
            </svg>
            <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12,6 12,12 16,14"></polyline>
            </svg>
          </div>
          <div class="stats__activity-content">
            <h4 class="stats__activity-title">{{ task.title }}</h4>
            <p class="stats__activity-time">{{ formatTime(task.updatedAt) }}</p>
          </div>
          <div class="stats__activity-status">
            <span 
              class="stats__activity-badge"
              :class="task.completed ? 'stats__activity-badge--completed' : 'stats__activity-badge--pending'"
            >
              {{ task.completed ? 'Completed' : 'Pending' }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { TaskStats, Task } from '@/types'

// Component name for linting
defineOptions({
  name: 'StatsView'
})

// Props
interface Props {
  taskStats: TaskStats
  tasks: Task[]
}

const props = defineProps<Props>()

// Computed properties
const completionRate = computed(() => {
  if (props.taskStats.total === 0) return 0
  return Math.round((props.taskStats.completed / props.taskStats.total) * 100)
})

const pendingRate = computed(() => {
  if (props.taskStats.total === 0) return 0
  return Math.round((props.taskStats.pending / props.taskStats.total) * 100)
})

const overdueRate = computed(() => {
  if (props.taskStats.total === 0) return 0
  return Math.round((props.taskStats.overdue / props.taskStats.total) * 100)
})

const priorityPercentages = computed(() => {
  const total = props.taskStats.total
  if (total === 0) return { high: 0, medium: 0, low: 0 }
  
  return {
    high: Math.round((props.taskStats.byPriority.high / total) * 100),
    medium: Math.round((props.taskStats.byPriority.medium / total) * 100),
    low: Math.round((props.taskStats.byPriority.low / total) * 100)
  }
})

const recentTasks = computed(() => {
  return [...props.tasks]
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, 10)
})

// Helper functions
const getCategoryColor = (category: string): string => {
  const colors = [
    '#3B82F6', '#EF4444', '#10B981', '#F59E0B', '#8B5CF6',
    '#06B6D4', '#84CC16', '#F97316', '#EC4899', '#6366F1'
  ]
  const index = category.charCodeAt(0) % colors.length
  return colors[index]
}

const formatTime = (dateString: string): string => {
  const date = new Date(dateString)
  const now = new Date()
  const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60)
  
  if (diffInHours < 1) {
    return 'Just now'
  } else if (diffInHours < 24) {
    return `${Math.floor(diffInHours)} hours ago`
  } else {
    return date.toLocaleDateString()
  }
}
</script>

<style scoped>
.stats {
  padding: 32px;
  max-width: 1200px;
  margin: 0 auto;
}

.stats__header {
  text-align: center;
  margin-bottom: 48px;
}

.stats__title {
  margin: 0 0 12px 0;
  font-size: 2.5rem;
  font-weight: 700;
  color: var(--text-primary);
}

.stats__subtitle {
  margin: 0;
  font-size: 1.1rem;
  color: var(--text-secondary);
}

.stats__overview {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 24px;
  margin-bottom: 48px;
}

.stats__card {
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

.stats__card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.stats__card-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 12px;
  flex-shrink: 0;
}

.stats__card-icon--total {
  background: var(--primary-color-bg);
  color: var(--primary-color);
}

.stats__card-icon--completed {
  background: var(--success-color-bg);
  color: var(--success-color);
}

.stats__card-icon--pending {
  background: var(--warning-color-bg);
  color: var(--warning-color);
}

.stats__card-icon--overdue {
  background: var(--error-color-bg);
  color: var(--error-color);
}

.stats__card-content {
  flex: 1;
}

.stats__card-number {
  margin: 0 0 4px 0;
  font-size: 2rem;
  font-weight: 700;
  color: var(--text-primary);
}

.stats__card-label {
  margin: 0 0 4px 0;
  font-size: 0.9rem;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.stats__card-percentage {
  margin: 0;
  font-size: 0.8rem;
  color: var(--text-secondary);
  font-weight: 500;
}

.stats__charts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 32px;
  margin-bottom: 48px;
}

.stats__chart-section {
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.stats__chart-title {
  margin: 0 0 24px 0;
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--text-primary);
}

.stats__priority-chart,
.stats__category-chart {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.stats__priority-item,
.stats__category-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.stats__priority-bar,
.stats__category-bar {
  flex: 1;
  height: 8px;
  background: var(--chart-bg);
  border-radius: 4px;
  overflow: hidden;
}

.stats__priority-fill,
.stats__category-fill {
  height: 100%;
  border-radius: 4px;
  transition: width 0.3s ease;
}

.stats__priority-fill--high {
  background: var(--priority-high);
}

.stats__priority-fill--medium {
  background: var(--priority-medium);
}

.stats__priority-fill--low {
  background: var(--priority-low);
}

.stats__priority-info,
.stats__category-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 120px;
}

.stats__priority-label,
.stats__category-label {
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--text-primary);
}

.stats__priority-count,
.stats__category-count {
  font-size: 0.8rem;
  color: var(--text-secondary);
}

.stats__activity {
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.stats__activity-title {
  margin: 0 0 24px 0;
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--text-primary);
}

.stats__empty {
  text-align: center;
  color: var(--text-secondary);
  padding: 32px;
}

.stats__activity-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.stats__activity-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border-radius: 8px;
  background: var(--activity-bg);
  transition: background-color 0.2s ease;
}

.stats__activity-item:hover {
  background: var(--activity-hover-bg);
}

.stats__activity-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 6px;
  background: var(--activity-icon-bg);
  color: var(--text-secondary);
  flex-shrink: 0;
}

.stats__activity-content {
  flex: 1;
}

.stats__activity-title {
  margin: 0 0 4px 0;
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--text-primary);
}

.stats__activity-time {
  margin: 0;
  font-size: 0.8rem;
  color: var(--text-secondary);
}

.stats__activity-status {
  flex-shrink: 0;
}

.stats__activity-badge {
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.stats__activity-badge--completed {
  background: var(--success-color-bg);
  color: var(--success-color);
}

.stats__activity-badge--pending {
  background: var(--warning-color-bg);
  color: var(--warning-color);
}

/* Dark mode adjustments */
.dark .stats__card,
.dark .stats__chart-section,
.dark .stats__activity {
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
}

.dark .stats__card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
}

/* Responsive design */
@media (max-width: 768px) {
  .stats {
    padding: 24px 16px;
  }
  
  .stats__title {
    font-size: 2rem;
  }
  
  .stats__overview {
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 16px;
  }
  
  .stats__card {
    padding: 20px;
  }
  
  .stats__card-number {
    font-size: 1.75rem;
  }
  
  .stats__charts {
    grid-template-columns: 1fr;
    gap: 24px;
  }
  
  .stats__priority-info,
  .stats__category-info {
    min-width: 100px;
  }
}

@media (max-width: 480px) {
  .stats__overview {
    grid-template-columns: 1fr;
  }
  
  .stats__card {
    flex-direction: column;
    text-align: center;
    gap: 12px;
  }
  
  .stats__activity-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
  
  .stats__activity-status {
    align-self: flex-end;
  }
}
</style>
