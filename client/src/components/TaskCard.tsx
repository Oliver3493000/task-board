import { Task } from '@/types/task';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Trash2, Calendar } from 'lucide-react';
import { format } from 'date-fns';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface TaskCardProps {
  task: Task;
  onDelete: (id: string) => void;
  onClick: (task: Task) => void;
}

const priorityColors = {
  High: 'bg-red-500 hover:bg-red-600',
  Medium: 'bg-yellow-500 hover:bg-yellow-600',
  Low: 'bg-green-500 hover:bg-green-600',
};

export default function TaskCard({ task, onDelete, onClick }: TaskCardProps) {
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
      className="touch-none mb-3"
    >
      <Card className="p-4 hover:shadow-lg transition-shadow duration-200 group relative">
        {/* Drag handle - covers the whole card except buttons */}
        <div
          {...listeners}
          className="cursor-grab active:cursor-grabbing"
          onDoubleClick={() => onClick(task)}
        >
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-semibold text-sm line-clamp-1 flex-1 pr-2">
              {task.title}
            </h3>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
              onClick={(e) => {
                e.stopPropagation();
                onDelete(task.id);
              }}
              onPointerDown={(e) => e.stopPropagation()}
            >
              <Trash2 className="h-3 w-3 text-destructive" />
            </Button>
          </div>
          
          <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
            {task.description}
          </p>

          <div className="flex items-center justify-between">
            <Badge className={`${priorityColors[task.priority]} text-white text-xs`}>
              {task.priority}
            </Badge>
            
            {task.dueDate && (
              <div className="flex items-center text-xs text-muted-foreground">
                <Calendar className="h-3 w-3 mr-1" />
                {format(new Date(task.dueDate), 'MMM dd')}
              </div>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}
