import { Bell, Search } from "lucide-react";
import type { ReactNode } from "react";

import { AppSidebar } from "@/components/layout/AppSidebar";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/currency";
import { getAppSettings, getClients } from "@/lib/data";

export async function AppShell({ children }: { children: ReactNode }) {
  const [settings, clients] = await Promise.all([getAppSettings(), getClients()]);
  const pipelineValue = clients
    .filter((client) => client.status !== "lost")
    .reduce((total, client) => total + client.projectPrice, 0);

  return (
    <div
      className="clientos-shell min-h-screen w-full overflow-x-hidden text-zinc-50"
      data-accent={settings.accentColor}
      data-density={settings.dashboardDensity}
    >
      <div className="clientos-aurora" />
      <div className="clientos-grid" />
      <AppSidebar
        ownerName={settings.ownerName}
        pipelineValue={
          settings.showRevenue ? formatCurrency(pipelineValue, settings.defaultCurrency) : null
        }
        workspaceName={settings.workspaceName}
      />
      <div className="relative flex min-h-screen w-full min-w-0 flex-col overflow-x-hidden pb-24 md:pb-0 md:pl-72">
        <header className="sticky top-0 z-20 border-b border-white/10 bg-[#030712]/62 shadow-[0_10px_42px_rgba(0,0,0,0.22)] backdrop-blur-2xl">
          <div className="flex min-h-16 min-w-0 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
            <div className="glass-button flex min-w-0 flex-1 items-center gap-3 rounded-md px-3 py-2 text-xs text-zinc-400 sm:max-w-sm">
              <Search className="accent-text size-4 shrink-0" />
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
              <div className="accent-badge hidden items-center gap-2 rounded-md px-3 py-2 text-xs sm:flex">
                <span className="size-1.5 rounded-full bg-emerald-300" />
                {settings.workspaceName}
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
