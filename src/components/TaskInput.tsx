import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface TaskInputProps {
  onAddTask: (title: string) => void;
  disabled?: boolean;
}

export const TaskInput = ({ onAddTask, disabled }: TaskInputProps) => {
  const [title, setTitle] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onAddTask(title.trim());
      setTitle("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <Input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Adicionar nova tarefa..."
        disabled={disabled}
        className="flex-1 bg-card border-input focus:border-primary transition-colors"
      />
      <Button 
        type="submit" 
        disabled={disabled || !title.trim()}
        className="px-6"
      >
        <Plus className="h-4 w-4 mr-2" />
        Adicionar
      </Button>
    </form>
  );
};
