"use client";

import { MoreHorizontalIcon, Trash2Icon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { Task, TaskStatus, TaskPriority } from "@/lib/use-tasks";
import { toggleTaskStatus, removeTask } from "@/lib/use-tasks";

const STATUS_LABELS: Record<TaskStatus, string> = {
  todo: "To Do",
  "in-progress": "In Progress",
  done: "Done",
};

const PRIORITY_STYLES: Record<
  TaskPriority,
  "default" | "secondary" | "destructive" | "outline"
> = {
  low: "secondary",
  medium: "outline",
  high: "destructive",
};

interface TaskItemProps {
  task: Task;
  onEdit: (task: Task) => void;
}

export function TaskItem({ task, onEdit }: TaskItemProps) {
  const isDone = task.status === "done";

  return (
    <Card
      className={cn(
        "transition-colors",
        isDone && "opacity-70 bg-muted/50"
      )}
      role="article"
      aria-label={`Task: ${task.title}, ${task.status}, ${task.priority} priority`}
    >
      <CardHeader className="flex flex-row items-start gap-3 space-y-0 py-3 px-4">
        <Checkbox
          checked={isDone}
          onCheckedChange={() =>
            toggleTaskStatus(task.id!, task.status)
          }
          aria-label={isDone ? "Mark as incomplete" : "Mark as complete"}
          className="mt-0.5"
        />
        <div className="flex-1 min-w-0">
          <p
            className={cn(
              "font-medium text-sm",
              isDone && "line-through text-muted-foreground"
            )}
          >
            {task.title}
          </p>
          <div className="flex flex-wrap gap-1.5 mt-1.5">
            <Badge variant="outline" className="text-xs">
              {STATUS_LABELS[task.status]}
            </Badge>
            <Badge variant={PRIORITY_STYLES[task.priority]}>
              {task.priority}
            </Badge>
          </div>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon-sm"
              className="shrink-0"
              aria-label="Task actions"
            >
              <MoreHorizontalIcon className="size-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem
              onClick={() => onEdit(task)}
            >
              Edit
            </DropdownMenuItem>
            <DropdownMenuItem
              variant="destructive"
              onClick={() => removeTask(task.id!)}
            >
              <Trash2Icon className="size-4 mr-2" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>
    </Card>
  );
}
