<template>
  <header class="header">
    <div class="header__content">
      <div class="header__logo">
        <svg class="header__logo-icon" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M9 12l2 2 4-4"></path>
          <path d="M21 12c-1 0-2-1-2-2s1-2 2-2 2 1 2 2-1 2-2 2z"></path>
          <path d="M3 12c1 0 2-1 2-2s-1-2-2-2-2 1-2 2 1 2 2 2z"></path>
          <path d="M12 3c0 1-1 2-2 2s-2 1-2 2 1 2 2 2 2-1 2-2 1-2 2-2 2-1 2-2-1-2-2-2z"></path>
          <path d="M12 21c0-1 1-2 2-2s2-1 2-2-1-2-2-2-2 1-2 2-1 2-2 2-2-1-2-2 1-2 2-2z"></path>
        </svg>
        <h1 class="header__title">Task Manager</h1>
      </div>

      <div class="header__actions">
        <button 
          @click="toggleTheme"
          class="header__theme-btn"
          :title="theme.mode === 'light' ? 'Switch to dark mode' : 'Switch to light mode'"
        >
          <svg v-if="theme.mode === 'light'" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
          </svg>
          <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="5"></circle>
            <line x1="12" y1="1" x2="12" y2="3"></line>
            <line x1="12" y1="21" x2="12" y2="23"></line>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
            <line x1="1" y1="12" x2="3" y2="12"></line>
            <line x1="21" y1="12" x2="23" y2="12"></line>
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
          </svg>
        </button>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { useTheme } from '@/composables/useTheme'

const { theme, toggleTheme } = useTheme()
</script>

<style scoped>
.header {
  background: var(--header-bg);
  border-bottom: 1px solid var(--header-border);
  padding: 16px 0;
  position: sticky;
  top: 0;
  z-index: 100;
  backdrop-filter: blur(10px);
}

.header__content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.header__logo {
  display: flex;
  align-items: center;
  gap: 12px;
}

.header__logo-icon {
  color: var(--primary-color);
}

.header__title {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-primary);
}

.header__actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.header__theme-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: none;
  border-radius: 8px;
  background: var(--theme-btn-bg);
  color: var(--text-primary);
  cursor: pointer;
  transition: all 0.2s ease;
}

.header__theme-btn:hover {
  background: var(--theme-btn-hover-bg);
  transform: translateY(-1px);
}

/* Responsive design */
@media (max-width: 640px) {
  .header__content {
    padding: 0 16px;
  }
  
  .header__title {
    font-size: 1.25rem;
  }
  
  .header__logo-icon {
    width: 28px;
    height: 28px;
  }
}
</style>
