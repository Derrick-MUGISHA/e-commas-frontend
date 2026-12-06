
import { Star } from "lucide-react";

const stars = [1, 2, 3, 4, 5];

// Read-only stars for showing a rating.
export function Stars({ value = 0, size = 15 }) {

    return (
        <span
            className="inline-flex items-center gap-0.5"
            aria-label={`${value} out of 5 stars`}
            role="img"
        >
            {stars.map((star) => (
                <Star
                    key={star}
                    size={size}
                    aria-hidden="true"
                    className={star <= Math.round(value) ? "fill-amber-400 text-amber-400" : "text-slate-300"}
                />
            ))}
        </span>
    );
}

// Clickable stars for choosing a rating (click the same star again to clear it).
export function StarInput({ value, onChange }) {

    return (
        <div role="group" aria-label="Your rating" className="flex items-center gap-1">
            {stars.map((star) => (
                <button
                    key={star}
                    type="button"
                    aria-label={`${star} ${star === 1 ? "star" : "stars"}`}
                    aria-pressed={value === star}
                    onClick={() => onChange(value === star ? 0 : star)}
                    className="cursor-pointer rounded-md p-0.5 transition-transform hover:scale-110"
                >
                    <Star
                        size={24}
                        aria-hidden="true"
                        className={star <= value ? "fill-amber-400 text-amber-400" : "text-slate-300"}
                    />
                </button>
            ))}
        </div>
    );
}
