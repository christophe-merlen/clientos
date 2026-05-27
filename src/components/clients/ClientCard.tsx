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
import { formatCurrency } from "@/lib/currency";
import {
  clientStatusLabels,
  type AppCurrency,
  type Client,
  type ClientStatus,
} from "@/lib/types";
import { cn } from "@/lib/utils";

const statusStyles: Record<ClientStatus, string> = {
  lead: "border-amber-300/25 bg-amber-300/10 text-amber-100",
  contacted: "border-sky-300/25 bg-sky-300/10 text-sky-100",
  "discovery-call": "border-blue-300/25 bg-blue-300/10 text-blue-100",
  "proposal-sent": "border-violet-300/25 bg-violet-300/10 text-violet-100",
  won: "border-emerald-300/25 bg-emerald-300/10 text-emerald-100",
  lost: "border-rose-300/25 bg-rose-300/10 text-rose-100",
  "active-project": "accent-badge",
  completed: "border-zinc-500/25 bg-zinc-500/10 text-zinc-300",
};

type ClientCardProps = {
  client: Client;
  currency?: AppCurrency;
  href?: string;
  onClick?: () => void;
  showRevenue?: boolean;
};

export function ClientCard({
  client,
  currency = "USD",
  href,
  onClick,
  showRevenue = true,
}: ClientCardProps) {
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
          <div className="accent-icon mb-3 flex size-10 items-center justify-center rounded-md">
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
              {clientStatusLabels[client.status]}
            </Badge>
            <Badge className="border-white/10 bg-white/[0.04] text-zinc-300" variant="outline">
              {client.package}
            </Badge>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-md border border-white/10 bg-black/20 p-3">
              <p className="text-xs text-zinc-500">Project</p>
              <p className="mt-1 text-sm font-semibold text-white">
                {showRevenue ? formatCurrency(client.projectPrice, currency) : "Hidden"}
              </p>
            </div>
            <div className="rounded-md border border-white/10 bg-black/20 p-3">
              <p className="text-xs text-zinc-500">Monthly</p>
              <p className="mt-1 text-sm font-semibold text-white">
                {showRevenue
                  ? client.monthlyFee > 0
                    ? formatCurrency(client.monthlyFee, currency)
                    : "None"
                  : "Hidden"}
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
