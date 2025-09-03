<template>
  <nav class="navigation">
    <ul class="navigation__list">
      <li v-for="item in navigationItems" :key="item.path" class="navigation__item">
        <RouterLink 
          :to="item.path" 
          class="navigation__link"
          :class="{ 'navigation__link--active': $route.path === item.path }"
        >
          <component :is="item.icon" class="navigation__icon" />
          <span class="navigation__text">{{ item.label }}</span>
        </RouterLink>
      </li>
    </ul>
  </nav>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'

// Icon components
const DashboardIcon = {
  template: `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <rect x="3" y="3" width="7" height="7"></rect>
      <rect x="14" y="3" width="7" height="7"></rect>
      <rect x="14" y="14" width="7" height="7"></rect>
      <rect x="3" y="14" width="7" height="7"></rect>
    </svg>
  `
}

const TasksIcon = {
  template: `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M9 12l2 2 4-4"></path>
      <path d="M21 12c-1 0-2-1-2-2s1-2 2-2 2 1 2 2-1 2-2 2z"></path>
      <path d="M3 12c1 0 2-1 2-2s-1-2-2-2-2 1-2 2 1 2 2 2z"></path>
      <path d="M12 3c0 1-1 2-2 2s-2 1-2 2 1 2 2 2 2-1 2-2 1-2 2-2 2-1 2-2-1-2-2-2z"></path>
      <path d="M12 21c0-1 1-2 2-2s2-1 2-2-1-2-2-2-2 1-2 2-1 2-2 2-2-1-2-2 1-2 2-2z"></path>
    </svg>
  `
}

const StatsIcon = {
  template: `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <line x1="18" y1="20" x2="18" y2="10"></line>
      <line x1="12" y1="20" x2="12" y2="4"></line>
      <line x1="6" y1="20" x2="6" y2="14"></line>
    </svg>
  `
}

const navigationItems = [
  {
    path: '/',
    label: 'Dashboard',
    icon: DashboardIcon
  },
  {
    path: '/tasks',
    label: 'Tasks',
    icon: TasksIcon
  },
  {
    path: '/stats',
    label: 'Statistics',
    icon: StatsIcon
  }
]
</script>

<style scoped>
.navigation {
  background: var(--nav-bg);
  border-right: 1px solid var(--nav-border);
  width: 240px;
  height: 100vh;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 50;
  padding-top: 80px;
}

.navigation__list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.navigation__item {
  margin: 0;
}

.navigation__link {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 24px;
  color: var(--text-secondary);
  text-decoration: none;
  font-weight: 500;
  transition: all 0.2s ease;
  border-left: 3px solid transparent;
}

.navigation__link:hover {
  background: var(--nav-hover-bg);
  color: var(--text-primary);
}

.navigation__link--active {
  background: var(--nav-active-bg);
  color: var(--primary-color);
  border-left-color: var(--primary-color);
}

.navigation__icon {
  flex-shrink: 0;
}

.navigation__text {
  font-size: 0.95rem;
}

/* Responsive design */
@media (max-width: 768px) {
  .navigation {
    width: 100%;
    height: auto;
    position: static;
    padding-top: 0;
    border-right: none;
    border-bottom: 1px solid var(--nav-border);
  }
  
  .navigation__list {
    display: flex;
    overflow-x: auto;
    padding: 0 16px;
  }
  
  .navigation__item {
    flex-shrink: 0;
  }
  
  .navigation__link {
    padding: 12px 16px;
    border-left: none;
    border-bottom: 3px solid transparent;
    white-space: nowrap;
  }
  
  .navigation__link--active {
    border-left-color: transparent;
    border-bottom-color: var(--primary-color);
  }
}
</style>
