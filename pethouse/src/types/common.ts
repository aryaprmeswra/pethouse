export interface ImageAsset {
  readonly src: string;
  readonly alt: string;
}

/** Warna aksen brand yang dipakai ulang oleh Badge, IconBadge, dsb. */
export type AccentTone = "primary" | "secondary";

export type Weekday = "Sen" | "Sel" | "Rab" | "Kam" | "Jum" | "Sab" | "Min";

export type BadgeTone =
  | "primary"
  | "primaryFixed"
  | "secondary"
  | "secondaryContainer"
  | "error"
  | "neutral"
  | "surface";

export interface BadgeData {
  readonly label: string;
  readonly tone: BadgeTone;
  readonly icon?: string;
}

export interface IconTextItem {
  readonly icon: string;
  readonly title: string;
  readonly description: string;
}

export interface SelectOption<T extends string = string> {
  readonly value: T;
  readonly label: string;
}
