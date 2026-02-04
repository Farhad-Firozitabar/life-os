"use client";

import { ListIcon, CircleIcon, LoaderCircleIcon, CheckCircle2Icon, FlagIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import type { TaskStatus, TaskPriority } from "@/lib/use-tasks";

const STATUS_FILTERS: {
  value: TaskStatus | "all";
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
}[] = [
  { value: "all", label: "All", icon: ListIcon },
  { value: "todo", label: "To Do", icon: CircleIcon },
  { value: "in-progress", label: "In Progress", icon: LoaderCircleIcon },
  { value: "done", label: "Done", icon: CheckCircle2Icon },
];

const PRIORITY_FILTERS: { value: TaskPriority | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
];

interface TaskFiltersProps {
  statusFilter: TaskStatus | "all";
  priorityFilter: TaskPriority | "all";
  onStatusChange: (status: TaskStatus | "all") => void;
  onPriorityChange: (priority: TaskPriority | "all") => void;
}

export function TaskFilters({
  statusFilter,
  priorityFilter,
  onStatusChange,
  onPriorityChange,
}: TaskFiltersProps) {
  return (
    <div className="flex flex-col gap-3">
      {/* Status – segmented pill group */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Status
        </span>
        <div
          className="inline-flex w-fit flex-wrap gap-1 rounded-xl bg-muted/60 p-1"
          role="group"
          aria-label="Filter by status"
        >
          {STATUS_FILTERS.map((opt) => {
            const Icon = opt.icon;
            const isActive = statusFilter === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => onStatusChange(opt.value)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-background/50 hover:text-foreground"
                )}
                aria-pressed={isActive}
              >
                {Icon && <Icon className="size-4 shrink-0" />}
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Priority – chip group */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Priority
        </span>
        <div
          className="inline-flex w-fit flex-wrap gap-2"
          role="group"
          aria-label="Filter by priority"
        >
          {PRIORITY_FILTERS.map((opt) => {
            const isActive = priorityFilter === opt.value;
            const activeStyle =
              opt.value === "high"
                ? "bg-destructive/10 text-destructive ring-destructive/30"
                : opt.value === "medium"
                  ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 ring-amber-500/30"
                  : opt.value === "low"
                    ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 ring-emerald-500/30"
                    : "bg-muted text-foreground ring-border";
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => onPriorityChange(opt.value)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium ring-1 transition-all duration-200",
                  isActive ? activeStyle : "ring-border/60 bg-transparent text-muted-foreground hover:bg-muted/50 hover:text-foreground hover:ring-border"
                )}
                aria-pressed={isActive}
              >
                {opt.value !== "all" && (
                  <FlagIcon
                    className={cn(
                      "size-3.5 shrink-0",
                      isActive &&
                        (opt.value === "high"
                          ? "text-destructive"
                          : opt.value === "medium"
                            ? "text-amber-600 dark:text-amber-400"
                            : "text-emerald-600 dark:text-emerald-400")
                    )}
                  />
                )}
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
