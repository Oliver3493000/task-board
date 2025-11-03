# Task Board

A Trello-like task management application built with React, TypeScript, and dnd-kit.

## Features

- **4-Column Kanban Board**: To Do, In Progress, Review, Done
- **Drag & Drop**: Move tasks between columns with smooth animations
- **Task Management**: Create, edit, and delete tasks
- **Priority Levels**: High (red), Medium (yellow), Low (green)
- **Search & Filter**: Search tasks by title and filter by priority
- **Data Persistence**: Tasks are saved to LocalStorage
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

- **Frontend**: React 19 + TypeScript
- **Styling**: Tailwind CSS 4 + shadcn/ui
- **Drag & Drop**: @dnd-kit
- **Date Handling**: date-fns
- **Build Tool**: Vite
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 22.x or higher
- pnpm

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm run dev

# Build for production
pnpm run build

# Preview production build
pnpm run preview
```

## Deployment to Vercel

### Option 1: Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Option 2: GitHub Integration

1. Push your code to GitHub
2. Go to [Vercel Dashboard](https://vercel.com/dashboard)
3. Click "Add New Project"
4. Import your GitHub repository
5. Vercel will auto-detect the configuration
6. Click "Deploy"

### Environment Variables

No environment variables are required for basic functionality. All data is stored in LocalStorage.

## Project Structure

```
task-board/
├── client/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/          # Page components
│   │   ├── types/          # TypeScript types
│   │   ├── data/           # Mock data
│   │   ├── lib/            # Utility functions
│   │   └── App.tsx         # Main app component
│   ├── public/             # Static assets
│   └── index.html          # HTML template
├── vercel.json             # Vercel configuration
└── package.json            # Dependencies
```

## Usage

1. **Add Task**: Click the "+" button in any column header
2. **Edit Task**: Click on a task card to open the edit modal
3. **Delete Task**: Hover over a task card and click the trash icon
4. **Move Task**: Drag and drop tasks between columns
5. **Search**: Use the search bar to filter tasks by title
6. **Filter**: Use the priority dropdown to filter by priority level

## Demo Data

The application comes with 10 pre-populated sample tasks to demonstrate functionality.

## License

MIT
