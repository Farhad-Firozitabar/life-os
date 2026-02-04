import Dexie, { type EntityTable } from "dexie";

export type TaskStatus = "todo" | "in-progress" | "done";
export type TaskPriority = "low" | "medium" | "high";

export interface Task {
  id?: number;
  title: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate?: number; // timestamp
  createdAt: number;
  updatedAt: number;
}

const db = new Dexie("life-os") as Dexie & {
  tasks: EntityTable<Task, "id">;
};

db.version(1).stores({
  tasks: "++id, title, status, priority, dueDate, createdAt, updatedAt",
});

export const tasksTable = db.tasks;

export async function addTask(task: Omit<Task, "id" | "createdAt" | "updatedAt">) {
  const now = Date.now();
  return db.tasks.add({
    ...task,
    createdAt: now,
    updatedAt: now,
  });
}

export async function updateTask(
  id: number,
  updates: Partial<Omit<Task, "id" | "createdAt">>
) {
  const now = Date.now();
  return db.tasks.update(id, { ...updates, updatedAt: now });
}

export async function deleteTask(id: number) {
  return db.tasks.delete(id);
}

export async function getTasks(filters?: {
  status?: TaskStatus;
  priority?: TaskPriority;
}) {
  let collection = db.tasks.orderBy("createdAt").reverse();
  if (filters?.status) {
    collection = collection.filter((t) => t.status === filters.status);
  }
  if (filters?.priority) {
    collection = collection.filter((t) => t.priority === filters.priority);
  }
  return collection.toArray();
}

export default db;
