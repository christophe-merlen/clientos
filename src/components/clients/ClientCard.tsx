"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Building2 } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Client, ClientStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const statusStyles: Record<ClientStatus, string> = {
  active: "border-cyan-300/25 bg-cyan-300/10 text-cyan-100",
  launching: "border-emerald-300/25 bg-emerald-300/10 text-emerald-100",
  lead: "border-amber-300/25 bg-amber-300/10 text-amber-100",
  paused: "border-zinc-500/25 bg-zinc-500/10 text-zinc-300",
};

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    currency: "USD",
    maximumFractionDigits: 0,
    style: "currency",
  }).format(value);
}

type ClientCardProps = {
  client: Client;
  href?: string;
  onClick?: () => void;
};

export function ClientCard({ client, href, onClick }: ClientCardProps) {
  const content = (
    <motion.div
      className="h-full"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="h-full rounded-md border border-white/10 bg-white/[0.055] shadow-xl shadow-black/20 backdrop-blur-xl transition-colors hover:bg-white/[0.075]">
        <CardHeader>
          <div className="mb-3 flex size-10 items-center justify-center rounded-md bg-cyan-300/10 text-cyan-200 ring-1 ring-cyan-300/20">
            <Building2 className="size-5" />
          </div>
          <CardTitle className="text-base text-white">{client.businessName}</CardTitle>
          <CardDescription>{client.contactName} / {client.industry}</CardDescription>
          <CardAction>
            <ArrowUpRight className="size-4 text-zinc-500" />
          </CardAction>
        </CardHeader>
        <CardContent className="flex flex-1 flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className={cn("border", statusStyles[client.status])} variant="outline">
              {client.status}
            </Badge>
            <Badge className="border-white/10 bg-white/[0.04] text-zinc-300" variant="outline">
              {client.package}
            </Badge>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-md border border-white/10 bg-black/20 p-3">
              <p className="text-xs text-zinc-500">Project</p>
              <p className="mt-1 text-sm font-semibold text-white">
                {formatCurrency(client.projectPrice)}
              </p>
            </div>
            <div className="rounded-md border border-white/10 bg-black/20 p-3">
              <p className="text-xs text-zinc-500">Monthly</p>
              <p className="mt-1 text-sm font-semibold text-white">
                {client.monthlyFee > 0 ? formatCurrency(client.monthlyFee) : "Paused"}
              </p>
            </div>
          </div>

          <p className="line-clamp-3 text-sm leading-6 text-zinc-300">{client.notes}</p>
          <div className="mt-auto rounded-md border border-white/10 bg-white/[0.035] p-3">
            <p className="text-xs text-zinc-500">Next milestone</p>
            <p className="mt-1 text-sm text-zinc-200">{client.nextMilestone}</p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );

  if (href) {
    return (
      <Link className="block h-full" href={href}>
        {content}
      </Link>
    );
  }

  if (onClick) {
    return (
      <button className="block h-full w-full text-left" type="button" onClick={onClick}>
        {content}
      </button>
    );
  }

  return content;
}
