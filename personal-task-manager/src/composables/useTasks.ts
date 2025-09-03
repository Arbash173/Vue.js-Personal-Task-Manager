import { ref, computed, watch } from 'vue'
import type { Task, TaskFormData, TaskFilters, TaskStats } from '@/types'

const STORAGE_KEY = 'personal-task-manager-tasks'

export function useTasks() {
  const tasks = ref<Task[]>([])
  const filters = ref<TaskFilters>({
    status: 'all',
    priority: 'all',
    category: '',
    search: ''
  })

  // Load tasks from localStorage on mount
  const loadTasks = () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        tasks.value = JSON.parse(stored)
      }
    } catch (error) {
      console.error('Error loading tasks from localStorage:', error)
    }
  }

  // Save tasks to localStorage whenever tasks change
  watch(tasks, (newTasks) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newTasks))
    } catch (error) {
      console.error('Error saving tasks to localStorage:', error)
    }
  }, { deep: true })

  // Add a new task
  const addTask = (taskData: TaskFormData) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      ...taskData,
      completed: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    tasks.value.push(newTask)
  }

  // Update an existing task
  const updateTask = (id: string, updates: Partial<Task>) => {
    const index = tasks.value.findIndex(task => task.id === id)
    if (index !== -1) {
      tasks.value[index] = {
        ...tasks.value[index],
        ...updates,
        updatedAt: new Date().toISOString()
      }
    }
  }

  // Delete a task
  const deleteTask = (id: string) => {
    const index = tasks.value.findIndex(task => task.id === id)
    if (index !== -1) {
      tasks.value.splice(index, 1)
    }
  }

  // Toggle task completion
  const toggleTaskCompletion = (id: string) => {
    const task = tasks.value.find(task => task.id === id)
    if (task) {
      updateTask(id, { completed: !task.completed })
    }
  }

  // Get unique categories
  const categories = computed(() => {
    const categorySet = new Set(tasks.value.map(task => task.category).filter(Boolean))
    return Array.from(categorySet).sort()
  })

  // Filtered and sorted tasks
  const filteredTasks = computed(() => {
    let filtered = tasks.value

    // Filter by status
    if (filters.value.status !== 'all') {
      filtered = filtered.filter(task => 
        filters.value.status === 'completed' ? task.completed : !task.completed
      )
    }

    // Filter by priority
    if (filters.value.priority !== 'all') {
      filtered = filtered.filter(task => task.priority === filters.value.priority)
    }

    // Filter by category
    if (filters.value.category) {
      filtered = filtered.filter(task => task.category === filters.value.category)
    }

    // Filter by search term
    if (filters.value.search) {
      const searchTerm = filters.value.search.toLowerCase()
      filtered = filtered.filter(task =>
        task.title.toLowerCase().includes(searchTerm) ||
        task.description.toLowerCase().includes(searchTerm)
      )
    }

    // Sort by priority (high first) and then by due date
    return filtered.sort((a, b) => {
      const priorityOrder = { high: 3, medium: 2, low: 1 }
      const priorityDiff = priorityOrder[b.priority] - priorityOrder[a.priority]
      
      if (priorityDiff !== 0) return priorityDiff
      
      if (a.dueDate && b.dueDate) {
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
      }
      
      return 0
    })
  })

  // Task statistics
  const taskStats = computed((): TaskStats => {
    const total = tasks.value.length
    const completed = tasks.value.filter(task => task.completed).length
    const pending = total - completed
    const overdue = tasks.value.filter(task => 
      !task.completed && 
      task.dueDate && 
      new Date(task.dueDate) < new Date()
    ).length

    const byPriority = {
      low: tasks.value.filter(task => task.priority === 'low').length,
      medium: tasks.value.filter(task => task.priority === 'medium').length,
      high: tasks.value.filter(task => task.priority === 'high').length
    }

    const byCategory: Record<string, number> = {}
    tasks.value.forEach(task => {
      if (task.category) {
        byCategory[task.category] = (byCategory[task.category] || 0) + 1
      }
    })

    return {
      total,
      completed,
      pending,
      overdue,
      byPriority,
      byCategory
    }
  })

  return {
    tasks,
    filters,
    categories,
    filteredTasks,
    taskStats,
    loadTasks,
    addTask,
    updateTask,
    deleteTask,
    toggleTaskCompletion
  }
}
