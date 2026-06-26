import Link from "next/link";
import { Compass } from "lucide-react";

import { Button } from "@/components/ui/button";

/** 404 внутри раздела. Ссылка на «/» — middleware добавит локаль. */
export default function NotFound() {
  return (
    <div className="container flex min-h-[50vh] flex-col items-center justify-center py-16 text-center">
      <span className="grid size-14 place-items-center rounded-2xl bg-brand-50 text-brand">
        <Compass className="size-7" />
      </span>
      <div className="mt-5 font-display text-5xl font-extrabold text-ink">404</div>
      <p className="mt-2 max-w-md text-[15px] text-ink2">
        Саҳифа ёфт нашуд · Страница не найдена · Page not found
      </p>
      <Button asChild className="mt-6">
        <Link href="/">Ба саҳифаи асосӣ · На главную</Link>
      </Button>
    </div>
  );
}
