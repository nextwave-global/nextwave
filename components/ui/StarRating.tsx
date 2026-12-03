import { Star } from "lucide-react";

export function StarRating({
  rating,
  size = 14,
}: {
  rating: number;
  size?: number;
}) {
  return (
    <div
      className="flex gap-0.5"
      role="img"
      aria-label={`${rating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          size={size}
          className={
            n <= rating ? "fill-[#c9a84c] text-[#c9a84c]" : "text-[#333333]"
          }
        />
      ))}
    </div>
  );
}
