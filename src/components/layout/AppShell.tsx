import { Bell, Search } from "lucide-react";
import type { ReactNode } from "react";

import { AppSidebar } from "@/components/layout/AppSidebar";
import { Button } from "@/components/ui/button";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#05070d] text-zinc-50">
      <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(135deg,rgba(8,13,24,0.96),rgba(7,20,35,0.9),rgba(12,12,18,0.98))]" />
      <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:48px_48px] opacity-30" />
      <AppSidebar />
      <div className="relative flex min-h-screen w-full min-w-0 flex-col overflow-x-hidden pb-24 md:pb-0 md:pl-72">
        <header className="sticky top-0 z-20 border-b border-white/10 bg-[#05070d]/75 backdrop-blur-xl">
          <div className="flex min-h-16 min-w-0 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
            <div className="flex min-w-0 flex-1 items-center gap-3 rounded-md border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-zinc-400 sm:max-w-sm">
              <Search className="size-4 shrink-0 text-cyan-300" />
              <span className="truncate">Search clients, tasks, notes</span>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <Button
                aria-label="Notifications"
                className="border-white/10 bg-white/[0.04] text-zinc-200 hover:bg-white/[0.08]"
                size="icon"
                variant="outline"
              >
                <Bell className="size-4" />
              </Button>
              <div className="hidden items-center gap-2 rounded-md border border-cyan-400/20 bg-cyan-400/10 px-3 py-2 text-xs text-cyan-100 sm:flex">
                <span className="size-1.5 rounded-full bg-emerald-300" />
                Private workspace
              </div>
            </div>
          </div>
        </header>
        <main className="relative min-w-0 flex-1 overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto w-full min-w-0 max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
