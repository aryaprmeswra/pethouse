import { cn } from "@/utils/classNames";
import { getStarTypes } from "@/utils/rating";
import { Icon } from "./Icon";

interface StarRatingProps {
  rating: number;
  className?: string;
  starClassName?: string;
}

export function StarRating({ rating, className, starClassName = "text-sm" }: StarRatingProps) {
  return (
    <div
      className={cn("flex text-primary", className)}
      role="img"
      aria-label={`Rating ${rating} dari 5`}
    >
      {getStarTypes(rating).map((type, index) => (
        <Icon
          key={index}
          name={type === "half" ? "star_half" : "star"}
          filled
          className={cn(starClassName, type === "empty" && "text-outline-variant")}
        />
      ))}
    </div>
  );
}
