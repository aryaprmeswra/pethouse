export type ArticleCategory =
  | "health"
  | "nutrition"
  | "grooming"
  | "emergency"
  | "boarding"
  | "breeding";

export interface EducationArticle {
  readonly id: string;
  readonly category: ArticleCategory;
  readonly icon: string;
  readonly title: string;
  readonly summary: string;
  readonly readingMinutes: number;
  readonly paragraphs: readonly string[];
  readonly keyPoints: readonly string[];
}

export interface LegalSection {
  readonly id: string;
  readonly heading: string;
  readonly paragraphs: readonly string[];
  readonly bullets?: readonly string[];
}

export interface LegalDocument {
  readonly eyebrow: string;
  readonly icon: string;
  readonly title: string;
  readonly lastUpdated: string;
  readonly intro: string;
  readonly sections: readonly LegalSection[];
}

export interface Branch {
  readonly id: string;
  readonly name: string;
  readonly area: string;
  /** Label yang dipakai di dropdown pilihan cabang. */
  readonly optionLabel: string;
  readonly address?: string;
  readonly isMain?: boolean;
}
