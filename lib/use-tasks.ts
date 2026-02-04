"use client";

import { useLiveQuery } from "dexie-react-hooks";
import db, {
  type Task,
  type TaskStatus,
  type TaskPriority,
  addTask as dbAddTask,
  updateTask as dbUpdateTask,
  deleteTask as dbDeleteTask,
} from "./db";

export type { Task, TaskStatus, TaskPriority };

export function useTasks(
  statusFilter?: TaskStatus | "all",
  priorityFilter?: TaskPriority | "all"
) {
  return useLiveQuery(
    async () => {
      let collection = db.tasks.orderBy("createdAt").reverse();
      if (statusFilter && statusFilter !== "all") {
        collection = collection.filter((t) => t.status === statusFilter);
      }
      if (priorityFilter && priorityFilter !== "all") {
        collection = collection.filter((t) => t.priority === priorityFilter);
      }
      return collection.toArray();
    },
    [statusFilter, priorityFilter]
  );
}

export async function createTask(data: {
  title: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  dueDate?: number;
}) {
  return dbAddTask({
    title: data.title,
    status: data.status ?? "todo",
    priority: data.priority ?? "medium",
    dueDate: data.dueDate,
  });
}

export async function updateTask(
  id: number,
  updates: Partial<Pick<Task, "title" | "status" | "priority" | "dueDate">>
) {
  return dbUpdateTask(id, updates);
}

export async function removeTask(id: number) {
  return dbDeleteTask(id);
}

export async function toggleTaskStatus(id: number, currentStatus: TaskStatus) {
  const nextStatus: TaskStatus =
    currentStatus === "todo"
      ? "in-progress"
      : currentStatus === "in-progress"
        ? "done"
        : "todo";
  return dbUpdateTask(id, { status: nextStatus });
}
