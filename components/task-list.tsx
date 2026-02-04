"use client";

import { useState } from "react";
import { PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TaskForm } from "@/components/task-form";
import { TaskItem } from "@/components/task-item";
import { TaskFilters } from "@/components/task-filters";
import { useTasks, createTask, updateTask } from "@/lib/use-tasks";
import type { Task, TaskStatus, TaskPriority } from "@/lib/use-tasks";

export function TaskList() {
  const [statusFilter, setStatusFilter] = useState<TaskStatus | "all">("all");
  const [priorityFilter, setPriorityFilter] = useState<TaskPriority | "all">(
    "all"
  );
  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const tasks = useTasks(statusFilter, priorityFilter);

  async function handleSubmit(data: {
    title: string;
    status: TaskStatus;
    priority: TaskPriority;
  }) {
    if (editingTask?.id) {
      await updateTask(editingTask.id, data);
      setEditingTask(null);
    } else {
      await createTask(data);
    }
  }

  function openAddForm() {
    setEditingTask(null);
    setFormOpen(true);
  }

  function openEditForm(task: Task) {
    setEditingTask(task);
    setFormOpen(true);
  }

  function handleFormOpenChange(open: boolean) {
    setFormOpen(open);
    if (!open) setEditingTask(null);
  }

  if (tasks === undefined) {
    return <TaskListSkeleton />;
  }

  return (
    <div className="space-y-6" role="region" aria-label="Task management">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-semibold tracking-tight">Tasks</h1>
        <Button onClick={openAddForm}>
          <PlusIcon className="size-4" />
          Add task
        </Button>
      </div>

      <TaskFilters
        statusFilter={statusFilter}
        priorityFilter={priorityFilter}
        onStatusChange={setStatusFilter}
        onPriorityChange={setPriorityFilter}
      />

      {tasks.length === 0 ? (
        <EmptyState onAddTask={openAddForm} />
      ) : (
        <div className="space-y-2">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task as Task}
              onEdit={openEditForm}
            />
          ))}
        </div>
      )}

      <TaskForm
        open={formOpen}
        onOpenChange={handleFormOpenChange}
        onSubmit={handleSubmit}
        task={editingTask}
      />
    </div>
  );
}

function EmptyState({ onAddTask }: { onAddTask: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-16 px-6 text-center">
      <p className="text-muted-foreground mb-4">
        No tasks yet. Add your first task to get started.
      </p>
      <Button onClick={onAddTask}>
        <PlusIcon className="size-4" />
        Add task
      </Button>
    </div>
  );
}

function TaskListSkeleton() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="h-8 w-24 bg-muted animate-pulse rounded" />
        <div className="h-9 w-28 bg-muted animate-pulse rounded" />
      </div>
      <div className="flex gap-2 flex-wrap">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="h-8 w-16 bg-muted animate-pulse rounded"
          />
        ))}
      </div>
      <div className="space-y-2">
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className="h-20 bg-muted animate-pulse rounded-lg"
          />
        ))}
      </div>
    </div>
  );
}
