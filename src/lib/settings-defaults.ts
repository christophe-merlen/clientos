import type { AppSettings } from "@/lib/types";

export const GLOBAL_APP_SETTINGS_ID = "global";

export const defaultAppSettings: Omit<AppSettings, "createdAt" | "id" | "updatedAt"> = {
  workspaceName: "ClientOS",
  ownerName: "Freelance Studio",
  defaultHourlyRate: 75,
  defaultCurrency: "USD",
  accentColor: "cyan",
  dashboardDensity: "comfortable",
  showRevenue: true,
  defaultProjectPrice: 4800,
  defaultMonthlyMaintenanceFee: 450,
  defaultPackageName: "Website Growth Package",
};
