"use client";

import { Database, Lock, Palette, Save, SlidersHorizontal, WalletCards } from "lucide-react";
import { type FormEvent, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { LocalToastViewport, useLocalToasts } from "@/components/ui/local-toast";
import { updateAppSettings, type UpdateAppSettingsInput } from "@/lib/actions";
import {
  accentColorOptions,
  currencyOptions,
  dashboardDensityOptions,
  type AccentColor,
  type AppCurrency,
  type AppSettings,
  type DashboardDensity,
} from "@/lib/types";
import { cn } from "@/lib/utils";

const fieldClass = "space-y-1.5";
const labelClass = "text-xs font-medium text-zinc-400";
const selectClass =
  "h-9 w-full rounded-md border border-input bg-[#07111f] px-2.5 py-1 text-xs text-zinc-100 outline-none transition-colors focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring/50";

const accentStyles: Record<AccentColor, string> = {
  cyan: "bg-cyan-300",
  blue: "bg-blue-300",
  emerald: "bg-emerald-300",
  violet: "bg-violet-300",
  rose: "bg-rose-300",
};

function settingsToForm(settings: AppSettings): UpdateAppSettingsInput {
  return {
    workspaceName: settings.workspaceName,
    ownerName: settings.ownerName,
    defaultHourlyRate: settings.defaultHourlyRate,
    defaultCurrency: settings.defaultCurrency,
    accentColor: settings.accentColor,
    dashboardDensity: settings.dashboardDensity,
    showRevenue: settings.showRevenue,
    defaultProjectPrice: settings.defaultProjectPrice,
    defaultMonthlyMaintenanceFee: settings.defaultMonthlyMaintenanceFee,
    defaultPackageName: settings.defaultPackageName,
  };
}

export function SettingsClient({ settings }: { settings: AppSettings }) {
  const [form, setForm] = useState(() => settingsToForm(settings));
  const [saving, setSaving] = useState(false);
  const { pushToast, toasts } = useLocalToasts();

  function updateField<Key extends keyof UpdateAppSettingsInput>(
    field: Key,
    value: UpdateAppSettingsInput[Key]
  ) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);

    try {
      await updateAppSettings({
        ...form,
        workspaceName: form.workspaceName.trim() || "ClientOS",
        ownerName: form.ownerName.trim() || "Freelance Studio",
        defaultHourlyRate: Number(form.defaultHourlyRate) || 0,
        defaultProjectPrice: Number(form.defaultProjectPrice) || 0,
        defaultMonthlyMaintenanceFee: Number(form.defaultMonthlyMaintenanceFee) || 0,
        defaultPackageName: form.defaultPackageName.trim() || "Website Growth Package",
      });
      pushToast("Settings saved", "success");
    } catch {
      pushToast("Could not save settings", "danger");
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <form className="space-y-6" onSubmit={handleSubmit}>
        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="accent-text text-xs uppercase">Local Preferences</p>
            <h1 className="mt-2 text-3xl font-semibold text-white">Settings</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-400">
              Configure workspace defaults for this private SQLite-powered ClientOS install.
            </p>
          </div>
          <Button className="w-fit" disabled={saving} type="submit">
            <Save className="size-4" />
            {saving ? "Saving" : "Save Settings"}
          </Button>
        </header>

        <section className="grid gap-4 xl:grid-cols-2">
          <Card className="rounded-md border border-white/10 bg-white/[0.055] backdrop-blur-xl">
            <CardContent className="space-y-5 p-5">
              <div className="flex items-start gap-3">
                <div className="accent-icon flex size-10 shrink-0 items-center justify-center rounded-md">
                  <SlidersHorizontal className="size-5" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-white">Workspace</h2>
                  <p className="mt-1 text-sm leading-6 text-zinc-500">
                    Name the command center and set basic billing defaults.
                  </p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className={fieldClass}>
                  <span className={labelClass}>Workspace name</span>
                  <Input
                    required
                    value={form.workspaceName}
                    onChange={(event) => updateField("workspaceName", event.target.value)}
                  />
                </label>
                <label className={fieldClass}>
                  <span className={labelClass}>Owner name</span>
                  <Input
                    required
                    value={form.ownerName}
                    onChange={(event) => updateField("ownerName", event.target.value)}
                  />
                </label>
                <label className={fieldClass}>
                  <span className={labelClass}>Default hourly rate</span>
                  <Input
                    min="0"
                    type="number"
                    value={form.defaultHourlyRate}
                    onChange={(event) =>
                      updateField("defaultHourlyRate", Number(event.target.value))
                    }
                  />
                </label>
                <label className={fieldClass}>
                  <span className={labelClass}>Default currency</span>
                  <select
                    className={selectClass}
                    value={form.defaultCurrency}
                    onChange={(event) =>
                      updateField("defaultCurrency", event.target.value as AppCurrency)
                    }
                  >
                    {currencyOptions.map((currency) => (
                      <option key={currency} value={currency}>
                        {currency}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-md border border-white/10 bg-white/[0.055] backdrop-blur-xl">
            <CardContent className="space-y-5 p-5">
              <div className="flex items-start gap-3">
                <div className="accent-icon flex size-10 shrink-0 items-center justify-center rounded-md">
                  <Palette className="size-5" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-white">Appearance</h2>
                  <p className="mt-1 text-sm leading-6 text-zinc-500">
                    Tune the interface density and sensitive revenue visibility.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className={fieldClass}>
                  <span className={labelClass}>Accent color</span>
                  <div className="grid gap-2 sm:grid-cols-5">
                    {accentColorOptions.map((accent) => (
                      <button
                        className={cn(
                          "flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-zinc-300 transition-colors hover:bg-white/[0.08]",
                          form.accentColor === accent.value && "active-filter"
                        )}
                        key={accent.value}
                        type="button"
                        onClick={() => updateField("accentColor", accent.value)}
                      >
                        <span className={cn("size-3 rounded-full", accentStyles[accent.value])} />
                        {accent.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className={fieldClass}>
                  <span className={labelClass}>Dashboard density</span>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {dashboardDensityOptions.map((density) => (
                      <button
                        className={cn(
                          "rounded-md border border-white/10 bg-white/[0.04] px-3 py-2 text-left text-xs text-zinc-300 transition-colors hover:bg-white/[0.08]",
                          form.dashboardDensity === density.value && "active-filter"
                        )}
                        key={density.value}
                        type="button"
                        onClick={() =>
                          updateField("dashboardDensity", density.value as DashboardDensity)
                        }
                      >
                        {density.label}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="flex items-center justify-between gap-4 rounded-md border border-white/10 bg-black/20 p-3">
                  <span>
                    <span className="block text-sm font-medium text-white">Show revenue</span>
                    <span className="mt-1 block text-xs leading-5 text-zinc-500">
                      Hide client and dashboard money totals when sharing the screen.
                    </span>
                  </span>
                  <input
                    checked={form.showRevenue}
                    className="size-4"
                    type="checkbox"
                    onChange={(event) => updateField("showRevenue", event.target.checked)}
                  />
                </label>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-md border border-white/10 bg-white/[0.055] backdrop-blur-xl">
            <CardContent className="space-y-5 p-5">
              <div className="flex items-start gap-3">
                <div className="accent-icon flex size-10 shrink-0 items-center justify-center rounded-md">
                  <WalletCards className="size-5" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-white">Business Defaults</h2>
                  <p className="mt-1 text-sm leading-6 text-zinc-500">
                    Pre-fill client intake pricing so new opportunities start faster.
                  </p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className={fieldClass}>
                  <span className={labelClass}>Default project price</span>
                  <Input
                    min="0"
                    type="number"
                    value={form.defaultProjectPrice}
                    onChange={(event) =>
                      updateField("defaultProjectPrice", Number(event.target.value))
                    }
                  />
                </label>
                <label className={fieldClass}>
                  <span className={labelClass}>Default monthly maintenance fee</span>
                  <Input
                    min="0"
                    type="number"
                    value={form.defaultMonthlyMaintenanceFee}
                    onChange={(event) =>
                      updateField("defaultMonthlyMaintenanceFee", Number(event.target.value))
                    }
                  />
                </label>
                <label className={cn(fieldClass, "sm:col-span-2")}>
                  <span className={labelClass}>Default package name</span>
                  <Input
                    required
                    value={form.defaultPackageName}
                    onChange={(event) => updateField("defaultPackageName", event.target.value)}
                  />
                </label>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-md border border-white/10 bg-white/[0.055] backdrop-blur-xl">
            <CardContent className="space-y-5 p-5">
              <div className="flex items-start gap-3">
                <div className="accent-icon flex size-10 shrink-0 items-center justify-center rounded-md">
                  <Database className="size-5" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-white">App Info</h2>
                  <p className="mt-1 text-sm leading-6 text-zinc-500">
                    Local-only app state for the current ClientOS build.
                  </p>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-md border border-white/10 bg-black/20 p-3">
                  <Badge className="accent-badge" variant="outline">
                    Local SQLite mode
                  </Badge>
                </div>
                <div className="rounded-md border border-white/10 bg-black/20 p-3">
                  <Badge className="border-emerald-300/20 bg-emerald-300/10 text-emerald-100" variant="outline">
                    Private app
                  </Badge>
                </div>
                <div className="rounded-md border border-white/10 bg-black/20 p-3">
                  <div className="flex items-center gap-2 text-sm text-zinc-300">
                    <Lock className="size-4 text-zinc-500" />
                    Auth not enabled yet
                  </div>
                </div>
                <div className="rounded-md border border-white/10 bg-black/20 p-3">
                  <p className="text-sm font-semibold text-white">ClientOS V2</p>
                  <p className="mt-1 text-xs text-zinc-500">Version</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </form>
      <LocalToastViewport toasts={toasts} />
    </>
  );
}
