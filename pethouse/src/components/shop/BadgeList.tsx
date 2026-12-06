import { Badge } from "@/components/ui/Badge";
import type { BadgeData } from "@/types";

interface BadgeListProps {
  badges: readonly BadgeData[];
}

export function BadgeList({ badges }: BadgeListProps) {
  return (
    <>
      {badges.map((badge) => (
        <Badge key={badge.label} tone={badge.tone} icon={badge.icon} className="shadow-sm">
          {badge.label}
        </Badge>
      ))}
    </>
  );
}
