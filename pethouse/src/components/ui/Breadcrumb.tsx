import { Fragment } from "react";
import { Link } from "react-router-dom";
import { Icon } from "./Icon";

export interface BreadcrumbItem {
  label: string;
  /** Kosongkan untuk halaman saat ini. */
  to?: string;
}

export function Breadcrumb({ items }: { items: readonly BreadcrumbItem[] }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="mb-space-md flex flex-wrap items-center gap-1.5 text-label-md text-on-surface-variant"
    >
      {items.map((item, index) => (
        <Fragment key={`${item.label}-${index}`}>
          {index > 0 && <Icon name="chevron_right" className="text-sm text-outline" />}
          {item.to ? (
            <Link to={item.to} className="transition-colors hover:text-primary">
              {item.label}
            </Link>
          ) : (
            <span aria-current="page" className="line-clamp-1 text-on-surface">
              {item.label}
            </span>
          )}
        </Fragment>
      ))}
    </nav>
  );
}
