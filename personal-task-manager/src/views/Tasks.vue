<template>
  <div class="tasks">
    <div class="tasks__header">
      <h1 class="tasks__title">Task Management</h1>
      <p class="tasks__subtitle">Organize and track your tasks efficiently</p>
    </div>

    <div class="tasks__content">
      <!-- Task Form Modal -->
      <div v-if="showTaskForm" class="tasks__modal-overlay" @click="closeTaskForm">
        <div class="tasks__modal" @click.stop>
          <TaskForm
            :task="editingTask"
            :available-categories="categories"
            @submit="handleTaskSubmit"
            @cancel="closeTaskForm"
          />
        </div>
      </div>

      <!-- Task List -->
      <TaskList
        :tasks="tasks"
        :filtered-tasks="filteredTasks"
        :task-stats="taskStats"
        :filters="filters"
        :categories="categories"
        @add-task="showAddTaskForm"
        @toggle-complete="handleToggleComplete"
        @edit="handleEditTask"
        @delete="handleDeleteTask"
        @update:search="(value) => filters.search = value"
        @update:status="(value) => filters.status = value as 'all' | 'completed' | 'pending'"
        @update:priority="(value) => filters.priority = value as 'low' | 'medium' | 'high' | 'all'"
        @update:category="(value) => filters.category = value"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import TaskList from '@/components/TaskList.vue'
import TaskForm from '@/components/TaskForm.vue'
import { useTasks } from '@/composables/useTasks'
import type { Task, TaskFormData } from '@/types'

// Component name for linting
defineOptions({
  name: 'TasksView'
})

// Task management
const {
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
} = useTasks()

// Modal state
const showTaskForm = ref(false)
const editingTask = ref<Task | null>(null)

// Load tasks on mount
onMounted(() => {
  loadTasks()
})

// Event handlers
const showAddTaskForm = () => {
  editingTask.value = null
  showTaskForm.value = true
}

const handleEditTask = (task: Task) => {
  editingTask.value = task
  showTaskForm.value = true
}

const closeTaskForm = () => {
  showTaskForm.value = false
  editingTask.value = null
}

const handleTaskSubmit = (taskData: TaskFormData) => {
  if (editingTask.value) {
    // Update existing task
    updateTask(editingTask.value.id, taskData)
  } else {
    // Add new task
    addTask(taskData)
  }
  closeTaskForm()
}

const handleToggleComplete = (id: string) => {
  toggleTaskCompletion(id)
}

const handleDeleteTask = (id: string) => {
  if (confirm('Are you sure you want to delete this task?')) {
    deleteTask(id)
  }
}
</script>

<style scoped>
.tasks {
  padding: 32px;
  max-width: 1200px;
  margin: 0 auto;
}

.tasks__header {
  text-align: center;
  margin-bottom: 48px;
}

.tasks__title {
  margin: 0 0 12px 0;
  font-size: 2.5rem;
  font-weight: 700;
  color: var(--text-primary);
}

.tasks__subtitle {
  margin: 0;
  font-size: 1.1rem;
  color: var(--text-secondary);
}

.tasks__content {
  position: relative;
}

.tasks__modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 24px;
}

.tasks__modal {
  background: var(--modal-bg);
  border-radius: 12px;
  max-width: 600px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
}

/* Responsive design */
@media (max-width: 768px) {
  .tasks {
    padding: 24px 16px;
  }
  
  .tasks__title {
    font-size: 2rem;
  }
  
  .tasks__modal-overlay {
    padding: 16px;
  }
}

@media (max-width: 480px) {
  .tasks__modal {
    max-height: 95vh;
  }
}
</style>
