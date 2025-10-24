import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";

interface TaskItemProps {
  id: string;
  title: string;
  completed: boolean;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const TaskItem = ({ id, title, completed, onToggle, onDelete }: TaskItemProps) => {
  return (
    <div 
      className={cn(
        "flex items-center gap-3 p-4 bg-card rounded-lg border border-border",
        "transition-all duration-200 hover:shadow-[var(--task-shadow-hover)]",
        "animate-in fade-in slide-in-from-top-2 duration-300"
      )}
      style={{ boxShadow: "var(--task-shadow)" }}
    >
      <Checkbox
        id={id}
        checked={completed}
        onCheckedChange={() => onToggle(id)}
        className="h-5 w-5"
      />
      <label
        htmlFor={id}
        className={cn(
          "flex-1 cursor-pointer transition-all duration-200",
          completed && "line-through opacity-50"
        )}
      >
        {title}
      </label>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => onDelete(id)}
        className="h-8 w-8 text-muted-foreground hover:text-destructive transition-colors"
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );
};
