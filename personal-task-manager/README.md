# Vue.js Personal Task Manager

A modern, feature-rich task management application built with Vue.js 3, TypeScript, and the Composition API. This project demonstrates core Vue.js concepts while providing a fully functional task management solution.

## 🚀 Features

### Core Functionality
- **Task Management**: Create, edit, delete, and mark tasks as complete
- **Priority Levels**: Set tasks as low, medium, or high priority
- **Categories**: Organize tasks with custom categories
- **Due Dates**: Set and track task deadlines
- **Search & Filtering**: Find tasks by title, description, status, priority, or category
- **Local Storage**: Persistent data storage between sessions

### User Interface
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Dark/Light Mode**: Toggle between themes with system preference detection
- **Modern UI**: Clean, intuitive interface with smooth animations
- **Real-time Statistics**: View task completion rates and productivity metrics

### Vue.js Concepts Demonstrated
- **Composition API**: Modern Vue 3 reactivity system
- **Component Architecture**: Reusable, well-structured components
- **Props & Events**: Parent-child component communication
- **Computed Properties**: Reactive data transformations
- **Watchers**: Side effects and localStorage persistence
- **Lifecycle Hooks**: Component mounting and cleanup
- **Vue Router**: Client-side navigation and routing
- **TypeScript Integration**: Type safety and better development experience

## 🛠️ Technology Stack

- **Vue.js 3** - Progressive JavaScript framework
- **TypeScript** - Type-safe JavaScript
- **Vite** - Fast build tool and development server
- **Vue Router** - Official router for Vue.js
- **CSS Custom Properties** - Dynamic theming system
- **Local Storage API** - Client-side data persistence

## 📁 Project Structure

```
src/
├── components/          # Reusable Vue components
│   ├── TaskItem.vue     # Individual task display
│   ├── TaskForm.vue     # Add/edit task form
│   ├── TaskList.vue     # Task list with filtering
│   ├── TheHeader.vue    # Application header
│   └── TheNavigation.vue # Navigation sidebar
├── views/               # Page components
│   ├── Home.vue         # Dashboard overview
│   ├── Tasks.vue        # Task management page
│   └── Stats.vue        # Statistics and analytics
├── composables/         # Reusable composition functions
│   ├── useTasks.ts      # Task state management
│   └── useTheme.ts      # Theme management
├── types/               # TypeScript type definitions
│   └── index.ts         # Application interfaces
├── router/              # Vue Router configuration
│   └── index.ts         # Route definitions
├── App.vue              # Root component
└── main.ts             # Application entry point
```

## 🎯 Vue.js Concepts Implemented

### 1. Composition API
- **`ref()` and `reactive()`**: Used for reactive state management
- **`computed()`**: Derived state for filtered tasks and statistics
- **`watch()` and `watchEffect()`**: Side effects for localStorage persistence
- **`onMounted()`**: Lifecycle hook for data loading

### 2. Component Communication
- **Props**: Data passed from parent to child components
- **Custom Events**: Child-to-parent communication via `emit()`
- **Provide/Inject**: App-level data sharing (theme, tasks)

### 3. Template Features
- **`v-if`/`v-else`**: Conditional rendering
- **`v-for`**: List rendering with proper keys
- **`v-model`**: Two-way data binding for forms
- **`@click`**: Event handling
- **Dynamic classes**: Conditional styling

### 4. Reactivity System
- **Reactive State**: Tasks, filters, and UI state
- **Computed Properties**: Filtered tasks, statistics, and derived data
- **Watchers**: Automatic localStorage synchronization

## 🚀 Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd personal-task-manager
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the application

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## 🌐 Deployment Options

This application is ready for deployment on multiple platforms. Choose your preferred option:

### Option 1: Netlify (Recommended - Free & Easy)

1. **Push your code to GitHub**
2. **Visit [Netlify](https://netlify.com)**
3. **Click "New site from Git"**
4. **Connect your GitHub repository**
5. **Deploy settings:**
   - Build command: `npm run build`
   - Publish directory: `dist`
6. **Click "Deploy site"**

The `netlify.toml` file is already configured for optimal performance.

### Option 2: Vercel (Free & Fast)

1. **Push your code to GitHub**
2. **Visit [Vercel](https://vercel.com)**
3. **Import your GitHub repository**
4. **Vercel will auto-detect Vue.js settings**
5. **Click "Deploy"**

The `vercel.json` file is already configured.

### Option 3: GitHub Pages (Free)

1. **Push your code to GitHub**
2. **Go to repository Settings > Pages**
3. **Source: Deploy from a branch**
4. **Branch: `gh-pages` (will be created automatically)**
5. **Save**

The GitHub Actions workflow (`.github/workflows/deploy.yml`) will handle the deployment automatically.

### Option 4: Firebase Hosting (Free)

1. **Install Firebase CLI:**
   ```bash
   npm install -g firebase-tools
   ```

2. **Login to Firebase:**
   ```bash
   firebase login
   ```

3. **Initialize Firebase:**
   ```bash
   firebase init hosting
   ```

4. **Deploy:**
   ```bash
   firebase deploy
   ```

The `firebase.json` file is already configured.

### Option 5: Any Static Host

Simply upload the contents of the `dist/` folder to any static hosting service like:
- **Surge.sh**
- **Render**
- **Cloudflare Pages**
- **AWS S3 + CloudFront**
- **DigitalOcean App Platform**

## 📱 Usage

### Adding Tasks
1. Navigate to the Tasks page
2. Click "Add Task" button
3. Fill in the task details (title is required)
4. Set priority, due date, and category (optional)
5. Click "Add Task" to save

### Managing Tasks
- **Complete**: Check the checkbox to mark as done
- **Edit**: Click the edit icon to modify task details
- **Delete**: Click the delete icon to remove tasks
- **Filter**: Use the search bar and filters to find specific tasks

### Viewing Statistics
- Visit the Statistics page to see:
  - Task completion rates
  - Priority distribution
  - Category breakdown
  - Recent activity timeline

### Theme Switching
- Click the theme toggle button in the header
- The app remembers your preference
- Automatically detects system theme preference

## 🎨 Design Features

### Responsive Design
- **Desktop**: Full sidebar navigation with spacious layout
- **Tablet**: Adaptive grid layouts and touch-friendly controls
- **Mobile**: Stacked layout with optimized touch targets

### Accessibility
- **Keyboard Navigation**: Full keyboard support
- **Screen Reader Support**: Proper ARIA labels and semantic HTML
- **High Contrast**: Theme-aware color schemes
- **Focus Management**: Clear focus indicators

### Performance
- **Lazy Loading**: Components loaded on demand
- **Efficient Rendering**: Optimized list rendering with keys
- **Minimal Re-renders**: Computed properties for derived state

## 🔧 Development

### Code Style
- **ESLint**: Code linting and style enforcement
- **Prettier**: Automatic code formatting
- **TypeScript**: Type safety and better IntelliSense

### File Naming Conventions
- **Components**: PascalCase (e.g., `TaskItem.vue`)
- **Composables**: camelCase with `use` prefix (e.g., `useTasks.ts`)
- **Types**: camelCase (e.g., `taskStats`)

### Best Practices Implemented
- **Single Responsibility**: Each component has a clear purpose
- **Composition over Inheritance**: Using composables for shared logic
- **Type Safety**: Full TypeScript integration
- **Performance**: Efficient reactivity and minimal re-renders

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Vue.js Team**: For the amazing framework
- **Vite Team**: For the fast build tool
- **Feather Icons**: For the beautiful SVG icons
- **Inter Font**: For the modern typography

---

**Built with ❤️ using Vue.js 3 and TypeScript**

## 🚀 Live Demo

Once deployed, your application will be available at:
- **Netlify**: `https://your-app-name.netlify.app`
- **Vercel**: `https://your-app-name.vercel.app`
- **GitHub Pages**: `https://your-username.github.io/your-repo-name`
- **Firebase**: `https://your-project-id.web.app`
