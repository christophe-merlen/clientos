"use client";

import { useCallback, useState } from "react";

import { cn } from "@/lib/utils";

type ToastTone = "success" | "danger" | "info";

export type LocalToast = {
  id: string;
  message: string;
  tone: ToastTone;
};

const toneClasses: Record<ToastTone, string> = {
  success: "border-emerald-300/25 bg-emerald-300/10 text-emerald-100",
  danger: "border-rose-300/25 bg-rose-300/10 text-rose-100",
  info: "border-cyan-300/25 bg-cyan-300/10 text-cyan-100",
};

export function useLocalToasts() {
  const [toasts, setToasts] = useState<LocalToast[]>([]);

  const pushToast = useCallback((message: string, tone: ToastTone = "info") => {
    const id = crypto.randomUUID();
    setToasts((current) => [...current, { id, message, tone }]);
    window.setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id));
    }, 2600);
  }, []);

  return { pushToast, toasts };
}

export function LocalToastViewport({ toasts }: { toasts: LocalToast[] }) {
  return (
    <div className="pointer-events-none fixed right-4 top-20 z-[70] flex w-[min(22rem,calc(100vw-2rem))] flex-col gap-2">
      {toasts.map((toast) => (
        <div
          className={cn(
            "rounded-md border px-4 py-3 text-sm shadow-2xl shadow-black/30 backdrop-blur-xl",
            toneClasses[toast.tone]
          )}
          key={toast.id}
        >
          {toast.message}
        </div>
      ))}
    </div>
  );
}
