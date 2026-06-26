import Image from "next/image";

import { Placeholder } from "@/components/shared/placeholder";
import { cn } from "@/lib/utils";

/**
 * Оптимизированное изображение из backend (next/image) с фолбэком
 * на полосатый плейсхолдер, когда src отсутствует (mock/нет обложки).
 */
export function MediaImage({
  src,
  alt = "",
  label,
  className,
  sizes = "100vw",
  priority = false,
}: {
  src?: string | null;
  alt?: string;
  label?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  if (!src) {
    return <Placeholder label={label} className={className} />;
  }

  return (
    <div className={cn("relative overflow-hidden", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    </div>
  );
}
