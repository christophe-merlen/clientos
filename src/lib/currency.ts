import type { AppCurrency } from "@/lib/types";

export function formatCurrency(value: number, currency: AppCurrency = "USD") {
  return new Intl.NumberFormat("en-US", {
    currency,
    maximumFractionDigits: 0,
    style: "currency",
  }).format(value);
}
