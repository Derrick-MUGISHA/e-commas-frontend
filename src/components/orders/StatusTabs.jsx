
import { orderStatuses } from "../../data/orders";

// "All / Awaiting payment / Paid / ..." filter, styled like the product page tabs.
export default function StatusTabs({ value, onChange }) {

    const tabs = [{ value: "", label: "All" }, ...orderStatuses];

    return (
        <div
            role="group"
            aria-label="Filter by status"
            className="mb-6 flex flex-wrap gap-2"
        >
            {tabs.map((tab) => (
                <button
                    key={tab.value}
                    type="button"
                    aria-pressed={value === tab.value}
                    onClick={() => onChange(tab.value)}
                    className={`
                        cursor-pointer rounded-xl border px-4 py-2.5
                        text-sm font-semibold transition-all duration-200
                        ${value === tab.value
                            ? "border-green-200 bg-green-100/80 text-emerald-800"
                            : "border-transparent text-slate-600 hover:bg-green-50"
                        }
                    `}
                >
                    {tab.label}
                </button>
            ))}
        </div>
    );
}
