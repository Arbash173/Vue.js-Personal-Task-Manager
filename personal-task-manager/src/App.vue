<script setup lang="ts">
import { onMounted } from 'vue'
import { RouterView } from 'vue-router'
import TheHeader from '@/components/TheHeader.vue'
import TheNavigation from '@/components/TheNavigation.vue'
import { useTasks } from '@/composables/useTasks'
import { useTheme } from '@/composables/useTheme'
import type { Task } from '@/types'

// Initialize composables
const { theme, loadTheme } = useTheme()
const {
  tasks,
  taskStats,
  loadTasks,
  toggleTaskCompletion,
  deleteTask
} = useTasks()

// Load data on mount
onMounted(() => {
  loadTheme()
  loadTasks()
})

// Event handlers
const handleToggleComplete = (id: string) => {
  toggleTaskCompletion(id)
}

const handleEditTask = (task: Task) => {
  // This will be handled by the Tasks view
  console.log('Edit task:', task)
}

const handleDeleteTask = (id: string) => {
  deleteTask(id)
}
</script>

<template>
  <div id="app" :class="{ 'dark': theme.mode === 'dark' }">
    <TheHeader />
    <div class="app__layout">
      <TheNavigation />
      <main class="app__main">
        <RouterView 
          :tasks="tasks"
          :task-stats="taskStats"
          @toggle-complete="handleToggleComplete"
          @edit="handleEditTask"
          @delete="handleDeleteTask"
        />
      </main>
    </div>
  </div>
</template>

<style>
/* CSS Variables for theming */
:root {
  /* Light theme colors */
  --primary-color: #3B82F6;
  --primary-color-dark: #2563EB;
  --primary-color-bg: #EFF6FF;
  --primary-color-alpha: rgba(59, 130, 246, 0.1);
  
  --success-color: #10B981;
  --success-color-bg: #ECFDF5;
  
  --warning-color: #F59E0B;
  --warning-color-bg: #FFFBEB;
  
  --error-color: #EF4444;
  --error-color-bg: #FEF2F2;
  
  --priority-high: #EF4444;
  --priority-medium: #F59E0B;
  --priority-low: #10B981;
  
  --priority-high-bg: #FEF2F2;
  --priority-medium-bg: #FFFBEB;
  --priority-low-bg: #ECFDF5;
  
  /* Background colors */
  --bg-primary: #FFFFFF;
  --bg-secondary: #F8FAFC;
  --header-bg: rgba(255, 255, 255, 0.95);
  --nav-bg: #F8FAFC;
  --card-bg: #FFFFFF;
  --form-bg: #FFFFFF;
  --modal-bg: #FFFFFF;
  --stats-bg: #F8FAFC;
  --activity-bg: #F8FAFC;
  --activity-hover-bg: #F1F5F9;
  --activity-icon-bg: #E2E8F0;
  
  /* Text colors */
  --text-primary: #1E293B;
  --text-secondary: #64748B;
  --text-muted: #94A3B8;
  
  /* Border colors */
  --border-color: #E2E8F0;
  --header-border: #E2E8F0;
  --nav-border: #E2E8F0;
  --card-border: #E2E8F0;
  --form-border: #E2E8F0;
  --stats-border: #E2E8F0;
  --divider-color: #E2E8F0;
  
  /* Input colors */
  --input-bg: #FFFFFF;
  --input-border: #D1D5DB;
  --checkbox-bg: #FFFFFF;
  --checkbox-border: #D1D5DB;
  
  /* Task colors */
  --task-bg: #FFFFFF;
  --task-border: #E2E8F0;
  --task-completed-bg: #F8FAFC;
  --task-overdue-bg: #FEF2F2;
  
  /* Action colors */
  --action-hover-bg: #F1F5F9;
  --theme-btn-bg: #F1F5F9;
  --theme-btn-hover-bg: #E2E8F0;
  --secondary-bg: #F1F5F9;
  --secondary-hover-bg: #E2E8F0;
  
  /* Navigation colors */
  --nav-hover-bg: #F1F5F9;
  --nav-active-bg: #EFF6FF;
  
  /* Chart colors */
  --chart-bg: #F1F5F9;
  
  /* Category colors */
  --category-bg: #F1F5F9;
  --category-text: #64748B;
}

/* Dark theme colors */
.dark {
  --primary-color: #60A5FA;
  --primary-color-dark: #3B82F6;
  --primary-color-bg: #1E3A8A;
  --primary-color-alpha: rgba(96, 165, 250, 0.1);
  
  --success-color: #34D399;
  --success-color-bg: #064E3B;
  
  --warning-color: #FBBF24;
  --warning-color-bg: #78350F;
  
  --error-color: #F87171;
  --error-color-bg: #7F1D1D;
  
  --priority-high: #F87171;
  --priority-medium: #FBBF24;
  --priority-low: #34D399;
  
  --priority-high-bg: #7F1D1D;
  --priority-medium-bg: #78350F;
  --priority-low-bg: #064E3B;
  
  /* Background colors */
  --bg-primary: #0F172A;
  --bg-secondary: #1E293B;
  --header-bg: rgba(15, 23, 42, 0.95);
  --nav-bg: #1E293B;
  --card-bg: #1E293B;
  --form-bg: #1E293B;
  --modal-bg: #1E293B;
  --stats-bg: #0F172A;
  --activity-bg: #0F172A;
  --activity-hover-bg: #1E293B;
  --activity-icon-bg: #334155;
  
  /* Text colors */
  --text-primary: #F8FAFC;
  --text-secondary: #CBD5E1;
  --text-muted: #64748B;
  
  /* Border colors */
  --border-color: #334155;
  --header-border: #334155;
  --nav-border: #334155;
  --card-border: #334155;
  --form-border: #334155;
  --stats-border: #334155;
  --divider-color: #334155;
  
  /* Input colors */
  --input-bg: #1E293B;
  --input-border: #475569;
  --checkbox-bg: #1E293B;
  --checkbox-border: #475569;
  
  /* Task colors */
  --task-bg: #1E293B;
  --task-border: #334155;
  --task-completed-bg: #0F172A;
  --task-overdue-bg: #7F1D1D;
  
  /* Action colors */
  --action-hover-bg: #334155;
  --theme-btn-bg: #334155;
  --theme-btn-hover-bg: #475569;
  --secondary-bg: #334155;
  --secondary-hover-bg: #475569;
  
  /* Navigation colors */
  --nav-hover-bg: #334155;
  --nav-active-bg: #1E3A8A;
  
  /* Chart colors */
  --chart-bg: #334155;
  
  /* Category colors */
  --category-bg: #334155;
  --category-text: #CBD5E1;
}

/* Global styles */
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  background-color: var(--bg-primary);
  color: var(--text-primary);
  transition: background-color 0.3s ease, color 0.3s ease;
}

#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.app__layout {
  display: flex;
  flex: 1;
}

.app__main {
  flex: 1;
  margin-left: 240px;
  background-color: var(--bg-secondary);
  min-height: calc(100vh - 80px);
}

/* Responsive design */
@media (max-width: 768px) {
  .app__main {
    margin-left: 0;
    margin-top: 0;
  }
}

/* Utility classes */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* Smooth transitions */
* {
  transition: background-color 0.3s ease, border-color 0.3s ease, color 0.3s ease;
}
</style>
