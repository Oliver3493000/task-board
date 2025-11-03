import { Task, TaskStatus } from '@/types/task';
import TaskCard from './TaskCard';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';

interface BoardColumnProps {
  status: TaskStatus;
  tasks: Task[];
  onAddTask: (status: TaskStatus) => void;
  onDeleteTask: (id: string) => void;
  onTaskClick: (task: Task) => void;
}

const columnStyles: Record<TaskStatus, string> = {
  'To Do': 'bg-slate-50 border-slate-200',
  'In Progress': 'bg-blue-50 border-blue-200',
  'Review': 'bg-purple-50 border-purple-200',
  'Done': 'bg-green-50 border-green-200',
};

export default function BoardColumn({
  status,
  tasks,
  onAddTask,
  onDeleteTask,
  onTaskClick,
}: BoardColumnProps) {
  const { setNodeRef } = useDroppable({
    id: status,
  });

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

      <div ref={setNodeRef} className="flex-1 overflow-y-auto min-h-[400px]">
        <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
          {tasks.length === 0 ? (
            <div className="flex items-center justify-center h-full text-muted-foreground text-sm">
              Drop tasks here
            </div>
          ) : (
            tasks.map((task) => (
              <TaskCard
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
