import { useState, useEffect } from 'react';
import { Task, TaskStatus } from '@/types/task';
import { mockTasks } from '@/data/mockTasks';
import { loadTasks, saveTasks } from '@/lib/storage';
import TaskFormModal from '@/components/TaskFormModal';
import { 
  DndContext, 
  DragEndEvent,
  DragOverEvent,
  DragStartEvent,
  DragOverlay, 
  closestCorners,
  PointerSensor,
  useSensor,
  useSensors,
  useDroppable,
} from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, Filter, Plus, Trash2, Calendar } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';

const COLUMNS: TaskStatus[] = ['To Do', 'In Progress', 'Review', 'Done'];

const columnStyles: Record<TaskStatus, string> = {
  'To Do': 'bg-slate-50 border-slate-200',
  'In Progress': 'bg-blue-50 border-blue-200',
  'Review': 'bg-purple-50 border-purple-200',
  'Done': 'bg-green-50 border-green-200',
};

const priorityColors: Record<string, string> = {
  High: 'bg-red-500 hover:bg-red-600',
  Medium: 'bg-yellow-500 hover:bg-yellow-600',
  Low: 'bg-green-500 hover:bg-green-600',
};

// Sortable Task Card Component
function SortableTaskCard({ task, onDelete, onClick }: { task: Task; onDelete: (id: string) => void; onClick: (task: Task) => void }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="bg-white rounded-lg border-2 border-slate-200 p-4 mb-3 shadow-sm hover:shadow-md transition-all cursor-grab active:cursor-grabbing"
      onDoubleClick={() => onClick(task)}
    >
      <div className="flex items-start justify-between mb-2">
        <h3 className="font-semibold text-sm line-clamp-1 flex-1">{task.title}</h3>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(task.id);
          }}
          className="text-muted-foreground hover:text-destructive transition-colors ml-2 pointer-events-auto"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
      
      <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{task.description}</p>
      
      <div className="flex items-center justify-between">
        <Badge className={`${priorityColors[task.priority]} text-white text-xs`}>
          {task.priority}
        </Badge>
        {task.dueDate && (
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Calendar className="h-3 w-3" />
            <span>{new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
          </div>
        )}
      </div>
    </div>
  );
}

// Droppable Column Component
function DroppableColumn({ 
  status, 
  tasks, 
  onAddTask, 
  onDeleteTask, 
  onTaskClick 
}: { 
  status: TaskStatus; 
  tasks: Task[]; 
  onAddTask: (status: TaskStatus) => void;
  onDeleteTask: (id: string) => void;
  onTaskClick: (task: Task) => void;
}) {
  const { setNodeRef } = useDroppable({ id: status });

  return (
    <div className={`flex flex-col rounded-lg border-2 ${columnStyles[status]} p-4 min-h-[600px]`}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-bold text-lg">{status}</h2>
          <p className="text-sm text-muted-foreground">{tasks.length} tasks</p>
        </div>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => onAddTask(status)}
          className="h-8 w-8 p-0"
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      <div ref={setNodeRef} className="flex-1 min-h-[400px]">
        <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
          {tasks.length === 0 ? (
            <div className="flex items-center justify-center h-32 text-muted-foreground text-sm border-2 border-dashed rounded-lg">
              Drop tasks here
            </div>
          ) : (
            tasks.map((task) => (
              <SortableTaskCard
                key={task.id}
                task={task}
                onDelete={onDeleteTask}
                onClick={onTaskClick}
              />
            ))
          )}
        </SortableContext>
      </div>
    </div>
  );
}

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | undefined>();
  const [defaultStatus, setDefaultStatus] = useState<TaskStatus>('To Do');
  const [activeId, setActiveId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  useEffect(() => {
    const stored = loadTasks();
    if (stored.length > 0) {
      setTasks(stored);
    } else {
      setTasks(mockTasks);
      saveTasks(mockTasks);
    }
  }, []);

  useEffect(() => {
    if (tasks.length > 0) {
      saveTasks(tasks);
    }
  }, [tasks]);

  const handleAddTask = (status: TaskStatus) => {
    setSelectedTask(undefined);
    setDefaultStatus(status);
    setIsModalOpen(true);
  };

  const handleTaskClick = (task: Task) => {
    setSelectedTask(task);
    setIsModalOpen(true);
  };

  const handleSaveTask = (taskData: Partial<Task>) => {
    if (taskData.id) {
      setTasks(tasks.map(t => t.id === taskData.id ? { ...t, ...taskData } as Task : t));
    } else {
      const newTask: Task = {
        id: Date.now().toString(),
        title: taskData.title!,
        description: taskData.description || '',
        priority: taskData.priority!,
        dueDate: taskData.dueDate,
        status: taskData.status!,
        createdAt: taskData.createdAt!,
      };
      setTasks([...tasks, newTask]);
    }
  };

  const handleDeleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    const activeTask = tasks.find(t => t.id === activeId);
    if (!activeTask) return;

    // Check if dropped over a column
    if (COLUMNS.includes(overId as TaskStatus)) {
      const newStatus = overId as TaskStatus;
      if (activeTask.status !== newStatus) {
        setTasks(prevTasks =>
          prevTasks.map(t =>
            t.id === activeId ? { ...t, status: newStatus } : t
          )
        );
      }
      return;
    }

    // Check if dropped over another task
    const overTask = tasks.find(t => t.id === overId);
    if (overTask && activeTask.status !== overTask.status) {
      setTasks(prevTasks =>
        prevTasks.map(t =>
          t.id === activeId ? { ...t, status: overTask.status } : t
        )
      );
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveId(null);
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    if (activeId === overId) return;

    const activeTask = tasks.find(t => t.id === activeId);
    const overTask = tasks.find(t => t.id === overId);

    if (!activeTask) return;

    // Reorder within same column
    if (overTask && activeTask.status === overTask.status) {
      setTasks(prevTasks => {
        const sameStatusTasks = prevTasks.filter(t => t.status === activeTask.status);
        const otherTasks = prevTasks.filter(t => t.status !== activeTask.status);
        
        const oldIndex = sameStatusTasks.findIndex(t => t.id === activeId);
        const newIndex = sameStatusTasks.findIndex(t => t.id === overId);
        
        const reordered = [...sameStatusTasks];
        const [removed] = reordered.splice(oldIndex, 1);
        reordered.splice(newIndex, 0, removed);
        
        return [...otherTasks, ...reordered];
      });
    }
  };

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPriority = priorityFilter === 'all' || task.priority === priorityFilter;
    return matchesSearch && matchesPriority;
  });

  const getTasksByStatus = (status: TaskStatus) => {
    return filteredTasks.filter(task => task.status === status);
  };

  const activeTask = activeId ? tasks.find(t => t.id === activeId) : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <header className="bg-white border-b shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <h1 className="text-3xl font-bold text-slate-800">Task Board</h1>
          <p className="text-sm text-slate-600 mt-1">Organize your tasks efficiently</p>
        </div>
      </header>

      <div className="container mx-auto px-6 py-6">
        <div className="flex gap-4 items-center bg-white p-4 rounded-lg shadow-sm">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search tasks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
              <SelectTrigger className="w-[150px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Priorities</SelectItem>
                <SelectItem value="High">High</SelectItem>
                <SelectItem value="Medium">Medium</SelectItem>
                <SelectItem value="Low">Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-6 pb-8">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {COLUMNS.map((status) => (
              <DroppableColumn
                key={status}
                status={status}
                tasks={getTasksByStatus(status)}
                onAddTask={handleAddTask}
                onDeleteTask={handleDeleteTask}
                onTaskClick={handleTaskClick}
              />
            ))}
          </div>

          <DragOverlay>
            {activeTask ? (
              <div className="opacity-90 rotate-2 scale-105">
                <div className="bg-white rounded-lg border-2 border-slate-300 p-4 shadow-xl">
                  <h3 className="font-semibold text-sm mb-2">{activeTask.title}</h3>
                  <Badge className={`${priorityColors[activeTask.priority]} text-white text-xs`}>
                    {activeTask.priority}
                  </Badge>
                </div>
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      </main>

      <TaskFormModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveTask}
        task={selectedTask}
        defaultStatus={defaultStatus}
      />
    </div>
  );
}
