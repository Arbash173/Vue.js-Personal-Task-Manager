<template>
  <div class="task-form">
    <h2 class="task-form__title">{{ isEditing ? 'Edit Task' : 'Add New Task' }}</h2>
    
    <form @submit.prevent="handleSubmit" class="task-form__form">
      <div class="task-form__field">
        <label for="title" class="task-form__label">
          Title <span class="task-form__required">*</span>
        </label>
        <input
          id="title"
          v-model="formData.title"
          type="text"
          class="task-form__input"
          :class="{ 'task-form__input--error': errors.title }"
          placeholder="Enter task title"
          required
        />
        <span v-if="errors.title" class="task-form__error">{{ errors.title }}</span>
      </div>

      <div class="task-form__field">
        <label for="description" class="task-form__label">Description</label>
        <textarea
          id="description"
          v-model="formData.description"
          class="task-form__textarea"
          placeholder="Enter task description (optional)"
          rows="3"
        ></textarea>
      </div>

      <div class="task-form__row">
        <div class="task-form__field task-form__field--half">
          <label for="priority" class="task-form__label">Priority</label>
          <select
            id="priority"
            v-model="formData.priority"
            class="task-form__select"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div class="task-form__field task-form__field--half">
          <label for="dueDate" class="task-form__label">Due Date</label>
          <input
            id="dueDate"
            v-model="formData.dueDate"
            type="date"
            class="task-form__input"
            :min="today"
          />
        </div>
      </div>

      <div class="task-form__field">
        <label for="category" class="task-form__label">Category</label>
        <div class="task-form__category-input">
          <input
            id="category"
            v-model="formData.category"
            type="text"
            class="task-form__input"
            placeholder="Enter category (optional)"
            list="categories"
          />
          <datalist id="categories">
            <option v-for="category in availableCategories" :key="category" :value="category" />
          </datalist>
        </div>
      </div>

      <div class="task-form__actions">
        <button
          type="button"
          @click="handleCancel"
          class="task-form__btn task-form__btn--secondary"
        >
          Cancel
        </button>
        <button
          type="submit"
          class="task-form__btn task-form__btn--primary"
          :disabled="isSubmitting"
        >
          <span v-if="isSubmitting" class="task-form__loading">
            <svg class="task-form__spinner" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none" stroke-dasharray="31.416" stroke-dashoffset="31.416">
                <animate attributeName="stroke-dasharray" dur="2s" values="0 31.416;15.708 15.708;0 31.416" repeatCount="indefinite"/>
                <animate attributeName="stroke-dashoffset" dur="2s" values="0;-15.708;-31.416" repeatCount="indefinite"/>
              </circle>
            </svg>
            Saving...
          </span>
          <span v-else>{{ isEditing ? 'Update Task' : 'Add Task' }}</span>
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, watch } from 'vue'
import type { Task, TaskFormData } from '@/types'

// Props
interface Props {
  task?: Task | null
  availableCategories?: string[]
}

const props = withDefaults(defineProps<Props>(), {
  task: null,
  availableCategories: () => []
})

// Emits
const emit = defineEmits<{
  submit: [taskData: TaskFormData]
  cancel: []
}>()

// Reactive state
const isSubmitting = ref(false)
const isEditing = computed(() => !!props.task)

const formData = reactive<TaskFormData>({
  title: '',
  description: '',
  priority: 'medium',
  dueDate: null,
  category: ''
})

const errors = reactive<Partial<Record<keyof TaskFormData, string>>>({})

// Computed properties
const today = computed(() => {
  const date = new Date()
  return date.toISOString().split('T')[0]
})

// Watch for task changes to populate form
watch(() => props.task, (task) => {
  if (task) {
    formData.title = task.title
    formData.description = task.description
    formData.priority = task.priority
    formData.dueDate = task.dueDate
    formData.category = task.category
  } else {
    // Reset form
    formData.title = ''
    formData.description = ''
    formData.priority = 'medium'
    formData.dueDate = null
    formData.category = ''
  }
  // Clear errors
  Object.keys(errors).forEach(key => {
    delete errors[key as keyof TaskFormData]
  })
}, { immediate: true })

// Validation
const validateForm = (): boolean => {
  const newErrors: Partial<Record<keyof TaskFormData, string>> = {}

  if (!formData.title.trim()) {
    newErrors.title = 'Title is required'
  } else if (formData.title.trim().length < 3) {
    newErrors.title = 'Title must be at least 3 characters'
  }

  if (formData.dueDate && new Date(formData.dueDate) < new Date(today.value)) {
    newErrors.dueDate = 'Due date cannot be in the past'
  }

  // Update errors
  Object.keys(errors).forEach(key => {
    delete errors[key as keyof TaskFormData]
  })
  Object.assign(errors, newErrors)

  return Object.keys(newErrors).length === 0
}

// Event handlers
const handleSubmit = async () => {
  if (!validateForm()) return

  isSubmitting.value = true

  try {
    // Simulate async operation
    await new Promise(resolve => setTimeout(resolve, 500))
    
    emit('submit', { ...formData })
    
    // Reset form if not editing
    if (!isEditing.value) {
      formData.title = ''
      formData.description = ''
      formData.priority = 'medium'
      formData.dueDate = null
      formData.category = ''
    }
  } catch (error) {
    console.error('Error submitting form:', error)
  } finally {
    isSubmitting.value = false
  }
}

const handleCancel = () => {
  emit('cancel')
}
</script>

<style scoped>
.task-form {
  background: var(--form-bg);
  border: 1px solid var(--form-border);
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.task-form__title {
  margin: 0 0 24px 0;
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--text-primary);
}

.task-form__form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.task-form__field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.task-form__field--half {
  flex: 1;
}

.task-form__row {
  display: flex;
  gap: 16px;
}

.task-form__label {
  font-weight: 500;
  color: var(--text-primary);
  font-size: 0.9rem;
}

.task-form__required {
  color: var(--error-color);
}

.task-form__input,
.task-form__textarea,
.task-form__select {
  padding: 12px 16px;
  border: 2px solid var(--input-border);
  border-radius: 8px;
  background: var(--input-bg);
  color: var(--text-primary);
  font-size: 1rem;
  transition: all 0.2s ease;
}

.task-form__input:focus,
.task-form__textarea:focus,
.task-form__select:focus {
  outline: none;
  border-color: var(--primary-color);
  box-shadow: 0 0 0 3px var(--primary-color-alpha);
}

.task-form__input--error {
  border-color: var(--error-color);
}

.task-form__textarea {
  resize: vertical;
  min-height: 80px;
  font-family: inherit;
}

.task-form__select {
  cursor: pointer;
}

.task-form__category-input {
  position: relative;
}

.task-form__error {
  color: var(--error-color);
  font-size: 0.8rem;
  font-weight: 500;
}

.task-form__actions {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  margin-top: 8px;
}

.task-form__btn {
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  gap: 8px;
}

.task-form__btn--primary {
  background: var(--primary-color);
  color: white;
}

.task-form__btn--primary:hover:not(:disabled) {
  background: var(--primary-color-dark);
  transform: translateY(-1px);
}

.task-form__btn--primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

.task-form__btn--secondary {
  background: var(--secondary-bg);
  color: var(--text-primary);
  border: 1px solid var(--border-color);
}

.task-form__btn--secondary:hover {
  background: var(--secondary-hover-bg);
}

.task-form__loading {
  display: flex;
  align-items: center;
  gap: 8px;
}

.task-form__spinner {
  width: 16px;
  height: 16px;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* Dark mode adjustments */
.dark .task-form {
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.3);
}

/* Responsive design */
@media (max-width: 640px) {
  .task-form {
    padding: 16px;
  }
  
  .task-form__row {
    flex-direction: column;
    gap: 20px;
  }
  
  .task-form__actions {
    flex-direction: column-reverse;
  }
  
  .task-form__btn {
    width: 100%;
    justify-content: center;
  }
}
</style>
