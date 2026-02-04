"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isTasksActive = pathname === "/tasks";

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <span className="text-lg">Life-OS</span>
          </Link>
          <nav className="flex items-center gap-2" aria-label="Main navigation">
            <Link
              href="/tasks"
              className={cn(
                "text-sm font-medium transition-colors",
                isTasksActive
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
              aria-current={isTasksActive ? "page" : undefined}
            >
              Tasks
            </Link>
            <ThemeToggle />
          </nav>
        </div>
      </header>
      <main className="flex-1 container py-6 px-4">{children}</main>
    </div>
  );
}
