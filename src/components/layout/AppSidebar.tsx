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

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-white/10 bg-white/[0.045] p-4 backdrop-blur-2xl md:flex md:flex-col">
        <Link
          className="mb-8 flex items-center gap-3 rounded-md border border-white/10 bg-white/[0.05] p-3 transition-colors hover:bg-white/[0.08]"
          href="/dashboard"
        >
          <span className="flex size-10 items-center justify-center rounded-md bg-cyan-300 text-slate-950 shadow-[0_0_28px_rgba(103,232,249,0.28)]">
            <Command className="size-5" />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-semibold text-white">ClientOS</span>
            <span className="block truncate text-xs text-zinc-400">Freelance command center</span>
          </span>
        </Link>

        <nav className="flex flex-1 flex-col gap-1">
          {navItems.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                className={cn(
                  "group flex items-center gap-3 rounded-md px-3 py-2.5 text-sm text-zinc-400 transition-all hover:bg-white/[0.07] hover:text-white",
                  active &&
                    "bg-cyan-300/12 text-cyan-100 ring-1 ring-cyan-300/20 shadow-[0_0_24px_rgba(34,211,238,0.08)]"
                )}
                href={item.href}
                key={item.href}
              >
                <Icon
                  className={cn(
                    "size-4 transition-colors group-hover:text-cyan-200",
                    active ? "text-cyan-200" : "text-zinc-500"
                  )}
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="rounded-md border border-white/10 bg-[#07111f]/80 p-4">
          <p className="text-xs uppercase text-zinc-500">Pipeline</p>
          <p className="mt-2 text-2xl font-semibold text-white">$18.1k</p>
          <p className="mt-1 text-xs text-zinc-400">Open project value across active clients.</p>
        </div>
      </aside>

      <nav className="fixed bottom-3 left-3 right-3 z-40 grid grid-cols-6 gap-1 rounded-md border border-white/10 bg-[#07111f]/90 p-1.5 shadow-2xl backdrop-blur-2xl md:hidden">
        {navItems.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              aria-label={item.label}
              className={cn(
                "flex h-11 items-center justify-center rounded-md text-zinc-500 transition-colors hover:bg-white/[0.07] hover:text-white",
                active && "bg-cyan-300/15 text-cyan-100"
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
