import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import type { UserProfile } from "@/types";

interface ProfileHeaderProps {
  profile: UserProfile;
  stats: readonly { label: string; value: number }[];
  onLogout?: () => void;
}

export function ProfileHeader({ profile, stats, onLogout }: ProfileHeaderProps) {
  return (
    <Card radius="3xl" padding="lg" className="shadow-md lg:p-space-xl">
      <div className="flex flex-col gap-space-lg lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-space-md">
          <Avatar
            image={profile.avatar}
            name={profile.fullName}
            size="lg"
            fallbackIcon
            className="h-16 w-16 shrink-0 ring-4 ring-primary/20 sm:h-20 sm:w-20"
          />
          {/* min-w-0 wajib: tanpa ini anak flex tidak bisa menyusut dan teks panjang
              (email) akan mendorong keluar dari Card. */}
          <div className="min-w-0 flex-1">
            <Badge tone="secondaryContainer" icon="workspace_premium" className="mb-1 px-3">
              {profile.membershipLabel}
            </Badge>
            <h1 className="truncate text-headline-lg-mobile text-on-surface md:text-headline-lg">{profile.fullName}</h1>
            <div className="mt-1 flex flex-wrap items-center gap-x-space-md gap-y-1 text-body-md text-on-surface-variant">
              <span className="flex min-w-0 items-center gap-1">
                <Icon name="mail" className="shrink-0 text-sm text-primary" />
                <span className="break-all">{profile.email}</span>
              </span>
              <span className="flex items-center gap-1">
                <Icon name="call" className="shrink-0 text-sm text-secondary" />
                <span className="whitespace-nowrap">{profile.phone}</span>
              </span>
              <span className="flex items-center gap-1">
                <Icon name="calendar_month" className="shrink-0 text-sm text-outline" />
                <span className="whitespace-nowrap">Member sejak {profile.memberSince}</span>
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-space-md">
          <div className="grid grid-cols-3 gap-space-sm lg:w-96">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-xl bg-surface-container-low p-space-sm text-center">
                <span className="block text-headline-md font-bold text-primary">{stat.value}</span>
                <span className="text-label-md text-on-surface-variant">{stat.label}</span>
              </div>
            ))}
          </div>
          {onLogout && (
            <button
              onClick={onLogout}
              className="flex items-center justify-center gap-2 rounded-xl bg-error-container px-4 py-3 text-label-lg font-semibold text-error transition-colors hover:bg-error hover:text-on-error"
            >
              <Icon name="logout" />
              Keluar dari Akun
            </button>
          )}
        </div>
      </div>
    </Card>
  );
}
