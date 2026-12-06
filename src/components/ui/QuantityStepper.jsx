
import { Minus, Plus } from "lucide-react";

// − 2 + control, same look as the one on the product page.
export default function QuantityStepper({ value, max, disabled, onChange }) {

    const buttonClass = `
        flex size-8 cursor-pointer items-center justify-center
        rounded-lg bg-green-50 text-emerald-700
        hover:bg-green-200/70
        disabled:cursor-not-allowed disabled:opacity-40
    `;

    return (
        <div className="
            inline-flex items-center gap-3
            rounded-xl border border-green-200/70
            bg-white/80 p-1
        ">
            <button
                type="button"
                aria-label="Decrease quantity"
                disabled={disabled || value <= 1}
                onClick={() => onChange(value - 1)}
                className={buttonClass}
            >
                <Minus size={16} />
            </button>

            <span className="min-w-5 text-center text-sm font-bold tabular-nums">
                {value}
            </span>

            <button
                type="button"
                aria-label="Increase quantity"
                disabled={disabled || (max !== undefined && value >= max)}
                onClick={() => onChange(value + 1)}
                className={buttonClass}
            >
                <Plus size={16} />
            </button>
        </div>
    );
}
