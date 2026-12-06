import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { IconBadge } from "@/components/ui/IconBadge";
import { ARTICLE_CATEGORY_OPTIONS } from "@/data/education";
import type { EducationArticle } from "@/types";

interface ArticleCardProps {
  article: EducationArticle;
  onRead: (article: EducationArticle) => void;
}

export function getArticleCategoryLabel(article: EducationArticle): string {
  return ARTICLE_CATEGORY_OPTIONS.find((option) => option.value === article.category)?.label ?? article.category;
}

export function ArticleCard({ article, onRead }: ArticleCardProps) {
  return (
    <Card as="article" radius="3xl" padding="lg" interactive className="flex flex-col justify-between gap-space-md">
      <div>
        <div className="mb-space-md flex items-center justify-between">
          <IconBadge icon={article.icon} tone="primaryFixed" />
          <Badge tone="secondaryContainer" className="px-3">
            {getArticleCategoryLabel(article)}
          </Badge>
        </div>
        <h3 className="mb-2 text-title-md text-on-surface">{article.title}</h3>
        <p className="text-body-md leading-relaxed text-on-surface-variant">{article.summary}</p>
      </div>
      <div className="flex items-center justify-between border-t border-outline-variant/30 pt-space-sm">
        <span className="flex items-center gap-1 text-label-md text-outline">
          <Icon name="schedule" className="text-sm" /> {article.readingMinutes} menit baca
        </span>
        <Button variant="tonal" size="sm" onClick={() => onRead(article)}>
          Baca Artikel
        </Button>
      </div>
    </Card>
  );
}
