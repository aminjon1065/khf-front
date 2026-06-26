import { cn } from "@/lib/utils";

/** Государственный флаг РТ (упрощённый — заменить на официальный SVG). */
export function StateFlag({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex h-[30px] w-[42px] flex-none flex-col overflow-hidden rounded border border-line",
        className
      )}
      aria-label="Парчами Ҷумҳурии Тоҷикистон"
      role="img"
    >
      <div className="h-[7px] bg-[#CE1126]" />
      <div className="flex flex-1 items-center justify-center bg-white">
        <div className="h-[6px] w-[13px] rounded-t-[6px] border border-b-0 border-[#D4A017]" />
      </div>
      <div className="h-[7px] bg-[#006847]" />
    </div>
  );
}

/** Государственный герб РТ (плейсхолдер — заменить на официальный SVG). */
export function CoatOfArms({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex size-[34px] flex-none items-center justify-center rounded-full border border-line bg-surface text-center text-[7.5px] font-bold leading-none text-ink2",
        className
      )}
      aria-label="Нишони давлатии Ҷумҳурии Тоҷикистон"
      role="img"
    >
      ГЕРБ
      <br />
      РТ
    </div>
  );
}
