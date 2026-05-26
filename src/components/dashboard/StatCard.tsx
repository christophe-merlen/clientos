"use client";

import { motion } from "framer-motion";
import {
  CalendarClock,
  CircleDollarSign,
  FolderKanban,
  Users,
  type LucideIcon,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type StatIcon = "clients" | "projects" | "meetings" | "payments";

const icons: Record<StatIcon, LucideIcon> = {
  clients: Users,
  projects: FolderKanban,
  meetings: CalendarClock,
  payments: CircleDollarSign,
};

const accentClasses: Record<StatIcon, string> = {
  clients: "text-cyan-200 bg-cyan-300/12 ring-cyan-300/25",
  projects: "text-blue-200 bg-blue-400/12 ring-blue-300/25",
  meetings: "text-emerald-200 bg-emerald-300/12 ring-emerald-300/25",
  payments: "text-amber-200 bg-amber-300/12 ring-amber-300/25",
};

type StatCardProps = {
  title: string;
  value: string;
  detail: string;
  icon: StatIcon;
};

export function StatCard({ title, value, detail, icon }: StatCardProps) {
  const Icon = icons[icon];

  return (
    <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
      <Card className="rounded-md border border-white/10 bg-white/[0.055] shadow-2xl shadow-black/20 backdrop-blur-xl transition-colors hover:bg-white/[0.075]">
        <CardContent className="flex items-start justify-between gap-4 p-4">
          <div className="min-w-0">
            <p className="text-xs uppercase text-zinc-500">{title}</p>
            <p className="mt-3 text-3xl font-semibold text-white">{value}</p>
            <p className="mt-2 text-xs text-zinc-400">{detail}</p>
          </div>
          <div className={cn("rounded-md p-2 ring-1", accentClasses[icon])}>
            <Icon className="size-5" />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
