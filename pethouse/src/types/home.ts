import type { AccentTone, ImageAsset, Weekday } from "./common";

export interface ServicePillar {
  readonly id: string;
  readonly icon: string;
  readonly tone: AccentTone;
  readonly statusLabel: string;
  readonly statusTone: AccentTone;
  readonly title: string;
  readonly description: string;
  readonly footerLabel: string;
  readonly to: string;
}

export interface Veterinarian {
  readonly id: string;
  readonly name: string;
  readonly firstName: string;
  readonly specialty: string;
  readonly specialtyTone: "primaryFixed" | "secondaryContainer";
  readonly bio: string;
  readonly image: ImageAsset;
  readonly ratingLabel: string;
  readonly sipNumber: string;
  readonly practiceDays: readonly Weekday[];
  readonly practiceHours: string;
}

export interface Testimonial {
  readonly id: string;
  readonly quote: string;
  readonly authorName: string;
  readonly petLabel: string;
  readonly avatar: ImageAsset;
}

export interface StatHighlight {
  readonly value: string;
  readonly label: string;
  readonly caption: string;
  readonly tone: AccentTone;
}

export interface TrustHighlight {
  readonly icon: string;
  readonly tone: AccentTone;
  readonly title: string;
  readonly caption: string;
}
