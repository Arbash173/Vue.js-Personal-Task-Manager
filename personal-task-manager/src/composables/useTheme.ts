import { ref, watch } from 'vue'
import type { Theme } from '@/types'

const THEME_STORAGE_KEY = 'personal-task-manager-theme'

export function useTheme() {
  const theme = ref<Theme>({ mode: 'light' })

  // Load theme from localStorage
  const loadTheme = () => {
    try {
      const stored = localStorage.getItem(THEME_STORAGE_KEY)
      if (stored) {
        theme.value = JSON.parse(stored)
      } else {
        // Check system preference
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
        theme.value = { mode: prefersDark ? 'dark' : 'light' }
      }
    } catch (error) {
      console.error('Error loading theme from localStorage:', error)
    }
  }

  // Toggle theme
  const toggleTheme = () => {
    theme.value.mode = theme.value.mode === 'light' ? 'dark' : 'light'
  }

  // Set theme
  const setTheme = (mode: 'light' | 'dark') => {
    theme.value.mode = mode
  }

  // Watch for theme changes and apply to document
  watch(theme, (newTheme) => {
    // Apply theme class to document
    document.documentElement.classList.toggle('dark', newTheme.mode === 'dark')
    
    // Save to localStorage
    try {
      localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(newTheme))
    } catch (error) {
      console.error('Error saving theme to localStorage:', error)
    }
  }, { immediate: true })

  return {
    theme,
    loadTheme,
    toggleTheme,
    setTheme
  }
}
