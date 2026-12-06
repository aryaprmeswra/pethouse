import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { IconBadge, type IconBadgeTone } from "@/components/ui/IconBadge";

interface ContactChannelCardProps {
  icon: string;
  tone: IconBadgeTone;
  title: string;
  value: string;
  caption: string;
  href: string;
  external?: boolean;
}

export function ContactChannelCard({ icon, tone, title, value, caption, href, external }: ContactChannelCardProps) {
  return (
    <a
      href={href}
      className="group block"
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <Card padding="lg" interactive className="flex h-full items-start gap-space-md group-hover:-translate-y-1">
        <IconBadge icon={icon} tone={tone} />
        <div className="min-w-0 flex-1">
          <span className="block text-label-sm font-bold uppercase tracking-wider text-outline">{title}</span>
          <span className="block break-words text-headline-sm text-on-surface transition-colors group-hover:text-primary">
            {value}
          </span>
          <span className="text-body-md text-on-surface-variant">{caption}</span>
        </div>
        <Icon name="arrow_outward" className="text-outline transition-colors group-hover:text-primary" />
      </Card>
    </a>
  );
}
