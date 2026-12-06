import type { ImageAsset } from "@/types";
import { cn } from "@/utils/classNames";
import { Icon } from "./Icon";

const SIZE_CLASSES = { sm: "h-8 w-8", md: "h-12 w-12", lg: "h-14 w-14" } as const;

interface AvatarProps {
  image?: ImageAsset;
  /** Dipakai untuk inisial bila `image` tidak tersedia. */
  name: string;
  size?: keyof typeof SIZE_CLASSES;
  /** Tampilkan ikon profil generik (bukan inisial) saat foto belum diatur. */
  fallbackIcon?: boolean;
  className?: string;
}

function getInitials(name: string): string {
  return name
    .replace(/^drh\.\s*/i, "")
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");
}

export function Avatar({ image, name, size = "md", fallbackIcon = false, className }: AvatarProps) {
  const sizeClass = SIZE_CLASSES[size];

  if (!image) {
    return (
      <div
        aria-hidden="true"
        className={cn(
          "flex shrink-0 items-center justify-center rounded-full bg-primary-fixed text-body-bold text-on-primary-fixed-variant",
          sizeClass,
          className,
        )}
      >
        {fallbackIcon ? <Icon name="person" className="text-[1.4em] leading-none" /> : getInitials(name)}
      </div>
    );
  }

  return (
    <img
      src={image.src}
      alt={image.alt}
      className={cn("shrink-0 rounded-full object-cover", sizeClass, className)}
    />
  );
}
