import { useMemo, useState } from "react";
import { ArticleCard } from "@/components/education/ArticleCard";
import { ArticleDetail } from "@/components/education/ArticleDetail";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { Modal } from "@/components/ui/Modal";
import { PageHero } from "@/components/ui/PageHero";
import { SearchField } from "@/components/ui/SearchField";
import { Section } from "@/components/ui/Section";
import { ToggleGroup } from "@/components/ui/ToggleGroup";
import { ARTICLE_CATEGORY_OPTIONS, EDUCATION_ARTICLES } from "@/data/education";
import type { ArticleCategory, EducationArticle } from "@/types";

type CategoryFilter = ArticleCategory | "all";

export function EducationPage() {
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [selectedArticle, setSelectedArticle] = useState<EducationArticle | null>(null);

  const visibleArticles = useMemo(() => {
    const normalizedKeyword = keyword.trim().toLowerCase();

    return EDUCATION_ARTICLES.filter((article) => {
      const matchesCategory = category === "all" || article.category === category;
      const matchesKeyword =
        !normalizedKeyword ||
        article.title.toLowerCase().includes(normalizedKeyword) ||
        article.summary.toLowerCase().includes(normalizedKeyword);
      return matchesCategory && matchesKeyword;
    });
  }, [keyword, category]);

  const handleReset = () => {
    setKeyword("");
    setCategory("all");
  };

  return (
    <div className="flex w-full flex-col">
      <PageHero
        eyebrow="Pusat Edukasi Pemilik"
        eyebrowIcon="menu_book"
        title={
          <>
            Panduan Merawat <span className="text-primary">Anabul</span>
          </>
        }
        description="Artikel ringkas dari tim medis PetHouse seputar kesehatan, nutrisi, perawatan, dan kesejahteraan hewan peliharaan."
      />

      <Section tone="background">
        <Card padding="md" className="mb-space-lg flex flex-col gap-space-md lg:flex-row lg:items-center lg:justify-between">
          <SearchField
            aria-label="Cari artikel edukasi"
            placeholder="Cari topik, mis. vaksinasi atau pakan..."
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
            wrapperClassName="w-full lg:max-w-sm"
          />
          <div className="no-scrollbar overflow-x-auto">
            <ToggleGroup
              ariaLabel="Filter topik artikel"
              options={ARTICLE_CATEGORY_OPTIONS}
              value={category}
              onChange={setCategory}
              className="flex items-center gap-space-xs"
            />
          </div>
        </Card>

        {visibleArticles.length === 0 ? (
          <EmptyState
            icon="search_off"
            title="Artikel tidak ditemukan"
            description="Coba kata kunci lain atau tampilkan semua topik."
            action={
              <Button variant="tonal" size="sm" onClick={handleReset}>
                Reset Filter
              </Button>
            }
          />
        ) : (
          <div className="grid grid-cols-1 gap-gutter md:grid-cols-2 lg:grid-cols-3">
            {visibleArticles.map((article) => (
              <ArticleCard key={article.id} article={article} onRead={setSelectedArticle} />
            ))}
          </div>
        )}
      </Section>

      <Modal
        isOpen={selectedArticle !== null}
        onClose={() => setSelectedArticle(null)}
        ariaLabel={selectedArticle?.title ?? "Artikel edukasi"}
        panelClassName="max-h-[90vh] max-w-2xl overflow-y-auto rounded-3xl"
      >
        {selectedArticle && <ArticleDetail article={selectedArticle} onClose={() => setSelectedArticle(null)} />}
      </Modal>
    </div>
  );
}
