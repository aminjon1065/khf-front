"use client";

import { useEffect } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";

/**
 * Граница ошибок раздела. Срабатывает, в т.ч. при недоступности API.
 * Контент намеренно нейтрально-двуязычный (locale здесь недоступен).
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // здесь можно отправлять ошибку в мониторинг (Sentry и т.п.)
    console.error(error);
  }, [error]);

  return (
    <div className="container flex min-h-[50vh] flex-col items-center justify-center py-16 text-center">
      <span className="grid size-14 place-items-center rounded-2xl bg-alert-50 text-alert">
        <AlertTriangle className="size-7" />
      </span>
      <h1 className="mt-5 font-display text-2xl font-extrabold text-ink">
        Хатогӣ рух дод · Произошла ошибка
      </h1>
      <p className="mt-2 max-w-md text-[15px] text-ink2">
        Не удалось загрузить данные. Попробуйте обновить страницу или повторите попытку позже.
      </p>
      <Button onClick={reset} className="mt-6">
        <RotateCcw className="size-4" />
        Повторить
      </Button>
    </div>
  );
}
