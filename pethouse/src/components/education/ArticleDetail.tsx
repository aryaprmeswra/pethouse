import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { IconBadge } from "@/components/ui/IconBadge";
import { ROUTES } from "@/constants/routes";
import type { EducationArticle } from "@/types";
import { getArticleCategoryLabel } from "./ArticleCard";

interface ArticleDetailProps {
  article: EducationArticle;
  onClose: () => void;
}

export function ArticleDetail({ article, onClose }: ArticleDetailProps) {
  return (
    <div className="p-space-lg lg:p-space-xl">
      <div className="mb-space-md flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <IconBadge icon={article.icon} tone="primaryFixed" />
          <div>
            <Badge tone="secondaryContainer" className="mb-1 px-3">
              {getArticleCategoryLabel(article)}
            </Badge>
            <p className="flex items-center gap-1 text-label-md text-outline">
              <Icon name="schedule" className="text-sm" /> {article.readingMinutes} menit baca
            </p>
          </div>
        </div>
        <button type="button" onClick={onClose} aria-label="Tutup artikel" className="text-outline hover:text-on-surface">
          <Icon name="close" />
        </button>
      </div>

      <h2 className="mb-space-md text-headline-md text-on-surface">{article.title}</h2>
      <div className="space-y-space-sm text-body-lg leading-relaxed text-on-surface-variant">
        {article.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <div className="mt-space-lg rounded-2xl bg-surface-container-low p-space-md">
        <h3 className="mb-space-sm text-title-md text-on-surface">Poin Penting</h3>
        <ul className="space-y-2">
          {article.keyPoints.map((point) => (
            <li key={point} className="flex items-start gap-2 text-body-md text-on-surface-variant">
              <Icon name="check_circle" filled className="mt-0.5 text-lg text-secondary" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-space-md text-label-md text-outline">
        Informasi ini bersifat umum dan tidak menggantikan pemeriksaan dokter hewan.
      </p>

      <div className="mt-space-lg flex flex-col gap-space-sm sm:flex-row">
        <ButtonLink to={ROUTES.clinic} icon="event" className="flex-1">
          Konsultasi ke Dokter
        </ButtonLink>
        <Button variant="tonal" className="flex-1" onClick={onClose}>
          Tutup
        </Button>
      </div>
    </div>
  );
}
