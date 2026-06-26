import { cn } from "@/lib/utils";

/**
 * Полосатый плейсхолдер под реальные фото/изображения.
 * С приходом бэкенда заменяется на <Image> из next/image.
 */
export function Placeholder({
  label,
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div className={cn("ph relative", className)}>
      {label && (
        <span className="absolute bottom-2 left-2 rounded bg-white/85 px-1.5 py-0.5 font-mono text-[10px] text-[#7C8AA3]">
          {label}
        </span>
      )}
    </div>
  );
}
