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

type StatIcon = "clients" | "projects" | "meetings" | "payments";

const icons: Record<StatIcon, LucideIcon> = {
  clients: Users,
  projects: FolderKanban,
  meetings: CalendarClock,
  payments: CircleDollarSign,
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
      <Card className="transition-all hover:border-white/15 hover:shadow-[0_24px_90px_rgba(0,0,0,0.36)]">
        <CardContent className="flex items-start justify-between gap-4 p-4">
          <div className="min-w-0">
            <p className="text-xs uppercase text-zinc-500">{title}</p>
            <p className="mt-3 text-3xl font-semibold text-white">{value}</p>
            <p className="mt-2 text-xs text-zinc-400">{detail}</p>
          </div>
          <div className="accent-icon rounded-md p-2">
            <Icon className="size-5" />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
