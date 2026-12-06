import { Link } from "react-router-dom";
import { IMAGES } from "@/constants/images";
import { ROUTES } from "@/constants/routes";
import { SITE } from "@/constants/site";
import { cn } from "@/utils/classNames";

interface BrandLogoProps {
  size?: "md" | "sm";
  /** Jika true, logo dibungkus link ke beranda. */
  asLink?: boolean;
  className?: string;
}

export function BrandLogo({ size = "md", asLink = false, className }: BrandLogoProps) {
  const content = (
    <>
      <img
        src={IMAGES.logo.src}
        alt={IMAGES.logo.alt}
        className={cn("w-auto object-contain", size === "md" ? "h-8" : "h-7")}
      />
      <span className="text-headline-sm tracking-tight text-primary">{SITE.name}</span>
    </>
  );

  const classes = cn("flex items-center gap-space-sm", className);

  return asLink ? (
    <Link to={ROUTES.home} className={classes}>
      {content}
    </Link>
  ) : (
    <div className={classes}>{content}</div>
  );
}
