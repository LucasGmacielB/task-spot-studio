import { CheckCircle2 } from "lucide-react";

interface EmptyStateProps {
  filter: string;
}

export const EmptyState = ({ filter }: EmptyStateProps) => {
  const getMessage = () => {
    switch (filter) {
      case "pending":
        return "Nenhuma tarefa pendente";
      case "completed":
        return "Nenhuma tarefa concluída";
      default:
        return "Nenhuma tarefa adicionada";
    }
  };

  return (
    <div className="flex flex-col items-center justify-center py-16 text-center animate-in fade-in duration-500">
      <div className="rounded-full bg-primary/10 p-6 mb-4">
        <CheckCircle2 className="h-12 w-12 text-primary" />
      </div>
      <p className="text-lg font-medium text-foreground mb-2">{getMessage()}</p>
      <p className="text-sm text-muted-foreground max-w-xs">
        {filter === "all" 
          ? "Comece adicionando sua primeira tarefa acima"
          : "Adicione ou complete tarefas para vê-las aqui"}
      </p>
    </div>
  );
};
