import Image from "next/image";
import { ArrowRight } from "lucide-react";

import presidentPhoto from "@/assets/images/president.webp";
import type { President } from "@/lib/data";

/**
 * Блок Президента справа от слайдера.
 * По клику ведёт на официальный сайт Президента (president.tj).
 * Содержит цитату — выполняет требование п.31а Единых правил №344.
 */
export function PresidentCard({ president }: { president: President }) {
  return (
    <a
      href={president.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-card shadow-card transition hover:shadow-float"
    >
      <div className="relative h-[252px] w-full overflow-hidden">
        <Image
          src={presidentPhoto}
          alt={president.name}
          fill
          sizes="(max-width: 1024px) 100vw, 33vw"
          className="object-cover object-top"
          priority
        />
      </div>
      <div className="p-[18px]">
        <div className="font-display text-[17px] font-extrabold">
          {president.name}
        </div>
        <div className="mt-0.5 text-xs text-ink2">{president.role}</div>
        <p className="mt-3 text-[13px] italic leading-relaxed text-[#42526B]">
          {president.quote}
        </p>
        <div className="mt-3 flex items-center gap-1.5 text-[13px] font-bold text-brand">
          president.tj
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </div>
      </div>
    </a>
  );
}
