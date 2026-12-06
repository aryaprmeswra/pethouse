import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/utils/classNames";
import { Icon } from "./Icon";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "tonal"
  | "outlineLight"
  | "danger"
  | "inverse"
  | "translucent";

export type ButtonSize = "sm" | "md" | "lg";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: "bg-primary text-on-primary shadow-md hover:bg-primary-container",
  secondary: "bg-secondary text-on-secondary hover:bg-secondary/90",
  tonal: "bg-surface-container text-primary hover:bg-primary hover:text-on-primary",
  outlineLight: "bg-surface-container-lowest text-secondary shadow-sm hover:bg-surface-container",
  danger: "bg-error text-on-error shadow-sm hover:bg-error-container hover:text-on-error-container",
  inverse: "bg-surface text-primary shadow-md hover:bg-surface-container-low",
  translucent: "bg-on-primary/10 text-on-primary hover:bg-on-primary/20",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-space-md py-2 text-body-bold",
  md: "px-space-lg py-3 text-body-bold",
  lg: "px-space-lg py-3.5 text-headline-sm",
};

interface StyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  icon?: string;
  className?: string;
  children: ReactNode;
}

type StyleOptions = Pick<StyleProps, "variant" | "size" | "fullWidth" | "className">;

function buttonClassName({ variant = "primary", size = "md", fullWidth, className }: StyleOptions) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-full transition-all active:scale-95",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    fullWidth && "w-full",
    className,
  );
}

function ButtonContent({ icon, children }: Pick<StyleProps, "icon" | "children">) {
  return (
    <>
      {icon && <Icon name={icon} className="text-lg" />}
      {children}
    </>
  );
}

type ButtonProps = StyleProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

export function Button({
  variant,
  size,
  fullWidth,
  icon,
  className,
  children,
  type = "button",
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClassName({ variant, size, fullWidth, className })}
      {...rest}
    >
      <ButtonContent icon={icon}>{children}</ButtonContent>
    </button>
  );
}

type ButtonLinkProps = StyleProps & {
  /** Rute internal (react-router). */
  to?: string;
  /** Tautan eksternal / anchor / tel:. */
  href?: string;
  external?: boolean;
};

export function ButtonLink({
  to,
  href,
  external,
  variant,
  size,
  fullWidth,
  icon,
  className,
  children,
}: ButtonLinkProps) {
  const classes = buttonClassName({ variant, size, fullWidth, className });

  if (to) {
    return (
      <Link to={to} className={classes}>
        <ButtonContent icon={icon}>{children}</ButtonContent>
      </Link>
    );
  }

  return (
    <a
      href={href}
      className={classes}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <ButtonContent icon={icon}>{children}</ButtonContent>
    </a>
  );
}
