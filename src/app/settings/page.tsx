import { Bell, Palette, Shield, SlidersHorizontal } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const settings = [
  {
    title: "Workspace",
    description: "Name, command center defaults, and account preferences.",
    icon: SlidersHorizontal,
  },
  {
    title: "Notifications",
    description: "Meeting reminders, task nudges, and client follow-up alerts.",
    icon: Bell,
  },
  {
    title: "Security",
    description: "Authentication and private data controls will arrive after V1.",
    icon: Shield,
  },
  {
    title: "Appearance",
    description: "Dark premium theme, accent color, and dashboard density.",
    icon: Palette,
  },
];

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase text-cyan-300">Controls</p>
        <h1 className="mt-2 text-3xl font-semibold text-white">Settings</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-400">
          Static settings cards for the private app shell. Auth and account controls can arrive later.
        </p>
      </header>

      <section className="grid gap-4 md:grid-cols-2">
        {settings.map((setting) => {
          const Icon = setting.icon;

          return (
            <Card
              className="rounded-md border border-white/10 bg-white/[0.055] backdrop-blur-xl transition-colors hover:bg-white/[0.075]"
              key={setting.title}
            >
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex gap-4">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-md bg-cyan-300/10 text-cyan-200 ring-1 ring-cyan-300/20">
                      <Icon className="size-5" />
                    </div>
                    <div>
                      <h2 className="text-base font-semibold text-white">{setting.title}</h2>
                      <p className="mt-2 text-sm leading-6 text-zinc-400">{setting.description}</p>
                    </div>
                  </div>
                  <Badge className="border-white/10 bg-white/[0.04] text-zinc-300" variant="outline">
                    Soon
                  </Badge>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </section>
    </div>
  );
}
