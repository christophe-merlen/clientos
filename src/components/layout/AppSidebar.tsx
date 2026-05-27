"use client";

import {
  CalendarDays,
  Command,
  FileText,
  LayoutDashboard,
  Settings,
  SquareCheckBig,
  Users,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Calendar", href: "/calendar", icon: CalendarDays },
  { label: "Tasks", href: "/tasks", icon: SquareCheckBig },
  { label: "Clients", href: "/clients", icon: Users },
  { label: "Documents", href: "/documents", icon: FileText },
  { label: "Settings", href: "/settings", icon: Settings },
];

type AppSidebarProps = {
  ownerName: string;
  pipelineValue: string | null;
  workspaceName: string;
};

export function AppSidebar({ ownerName, pipelineValue, workspaceName }: AppSidebarProps) {
  const pathname = usePathname();

  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-white/10 bg-[#030712]/58 p-4 shadow-[18px_0_70px_rgba(0,0,0,0.28)] backdrop-blur-2xl md:flex md:flex-col">
        <Link
          className="premium-panel mb-8 flex items-center gap-3 p-3 transition-all hover:-translate-y-0.5 hover:border-white/15"
          href="/dashboard"
        >
          <span className="sidebar-logo-mark flex size-10 items-center justify-center rounded-md">
            <Command className="size-5" />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-semibold text-white">{workspaceName}</span>
            <span className="block truncate text-xs text-zinc-400">{ownerName}</span>
          </span>
        </Link>

        <nav className="flex flex-1 flex-col gap-1">
          {navItems.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                className={cn(
                  "group flex items-center gap-3 rounded-md border border-transparent px-3 py-2.5 text-sm text-zinc-400 transition-all hover:border-white/10 hover:bg-white/[0.07] hover:text-white",
                  active && "sidebar-link-active"
                )}
                href={item.href}
                key={item.href}
              >
                <Icon
                  className={cn(
                    "size-4 transition-colors group-hover:text-white",
                    active ? "accent-icon-color" : "text-zinc-500"
                  )}
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="premium-panel p-4">
          <p className="text-xs uppercase text-zinc-500">Pipeline</p>
          <p className="mt-2 text-2xl font-semibold text-white">
            {pipelineValue ?? "Hidden"}
          </p>
          <p className="mt-1 text-xs text-zinc-400">Open project value across active clients.</p>
        </div>
      </aside>

      <nav className="fixed bottom-3 left-3 right-3 z-40 grid grid-cols-6 gap-1 rounded-md border border-white/10 bg-[#07111f]/88 p-1.5 shadow-2xl backdrop-blur-2xl md:hidden">
        {navItems.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              aria-label={item.label}
              className={cn(
                "flex h-11 items-center justify-center rounded-md border border-transparent text-zinc-500 transition-all hover:bg-white/[0.07] hover:text-white",
                active && "sidebar-link-active"
              )}
              href={item.href}
              key={item.href}
            >
              <Icon className="size-4" />
            </Link>
          );
        })}
      </nav>
    </>
  );
}
