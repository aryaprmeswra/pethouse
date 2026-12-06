import type { ReactNode } from "react";
import { Card } from "./Card";
import { Icon } from "./Icon";

interface EmptyStateProps {
  icon: string;
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <Card radius="3xl" padding="lg" className="mx-auto flex max-w-xl flex-col items-center gap-space-sm py-space-xl text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-surface-container text-outline">
        <Icon name={icon} className="text-4xl" />
      </div>
      <h2 className="text-headline-sm text-on-surface">{title}</h2>
      <p className="max-w-md text-body-md text-on-surface-variant">{description}</p>
      {action && <div className="pt-space-sm">{action}</div>}
    </Card>
  );
}
