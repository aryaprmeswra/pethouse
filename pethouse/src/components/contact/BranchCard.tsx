import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { ROUTES } from "@/constants/routes";
import type { Branch } from "@/types";

export function BranchCard({ branch }: { branch: Branch }) {
  return (
    <Card padding="lg" interactive className="flex flex-col justify-between gap-space-md">
      <div>
        <div className="mb-space-sm flex items-center justify-between gap-2">
          <span className="flex items-center gap-1.5 text-label-md font-bold uppercase tracking-wider text-secondary">
            <Icon name="location_on" className="text-sm" /> {branch.area}
          </span>
          {branch.isMain && (
            <Badge tone="primary" icon="emergency" className="px-2.5">
              Pusat 24 Jam
            </Badge>
          )}
        </div>
        <h3 className="mb-1 text-title-md text-on-surface">{branch.name}</h3>
        <p className="text-body-md text-on-surface-variant">
          {branch.address ?? "Hubungi kami untuk alamat lengkap dan jam layanan cabang ini."}
        </p>
      </div>
      <ButtonLink to={ROUTES.clinic} variant="tonal" size="sm" fullWidth icon="event" className="py-2.5">
        Reservasi di Cabang Ini
      </ButtonLink>
    </Card>
  );
}
