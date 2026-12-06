
import { orderStatuses } from "../../data/orders";

const tones = {
    green: "border-green-200/70 bg-green-100/70 text-emerald-700",
    amber: "border-amber-200 bg-amber-50 text-amber-700",
    blue: "border-sky-200 bg-sky-50 text-sky-700",
    gray: "border-slate-200 bg-slate-100 text-slate-600",
    red: "border-red-200 bg-red-50 text-red-700"
};

const statusTones = {
    PENDING: "amber",
    PAID: "green",
    SHIPPED: "blue",
    DELIVERED: "green",
    CANCELLED: "gray",
    ACTIVE: "green",
    SUSPENDED: "red",
    SUCCEEDED: "green",
    FAILED: "red",
    REFUNDED: "gray"
};

// Small pill, styled like the category label on the product page.
export default function Badge({ tone = "green", children }) {

    return (
        <span className={`
            inline-flex items-center rounded-full
            border px-2.5 py-1
            text-[10px] font-bold uppercase tracking-widest
            ${tones[tone]}
        `}>
            {children}
        </span>
    );
}

// Order, shop and payment statuses, each with a fixed colour.
export function StatusBadge({ status }) {

    const label = orderStatuses.find((item) => item.value === status)?.label
        || status.charAt(0) + status.slice(1).toLowerCase();

    return (
        <Badge tone={statusTones[status] || "gray"}>
            {label}
        </Badge>
    );
}
