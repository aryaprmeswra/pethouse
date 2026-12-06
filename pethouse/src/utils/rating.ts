export type StarType = "full" | "half" | "empty";

const MAX_STARS = 5;

/** Mengubah nilai rating (mis. 4.7) menjadi 5 jenis bintang, dibulatkan ke 0.5 terdekat. */
export function getStarTypes(rating: number): StarType[] {
  const roundedToHalf = Math.round(rating * 2) / 2;

  return Array.from({ length: MAX_STARS }, (_, index) => {
    if (roundedToHalf >= index + 1) return "full";
    if (roundedToHalf >= index + 0.5) return "half";
    return "empty";
  });
}
