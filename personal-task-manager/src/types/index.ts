export interface Task {
  id: string
  title: string
  description: string
  priority: 'low' | 'medium' | 'high'
  dueDate: string | null
  completed: boolean
  category: string
  createdAt: string
  updatedAt: string
}

export interface TaskFormData {
  title: string
  description: string
  priority: 'low' | 'medium' | 'high'
  dueDate: string | null
  category: string
}

export interface TaskFilters {
  status: 'all' | 'completed' | 'pending'
  priority: 'all' | 'low' | 'medium' | 'high'
  category: string
  search: string
}

export interface TaskStats {
  total: number
  completed: number
  pending: number
  overdue: number
  byPriority: {
    low: number
    medium: number
    high: number
  }
  byCategory: Record<string, number>
}

export interface Theme {
  mode: 'light' | 'dark'
}
