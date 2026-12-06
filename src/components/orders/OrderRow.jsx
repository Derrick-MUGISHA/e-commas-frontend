
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

import { StatusBadge } from "../ui/Badge";
import { formatDate, formatPrice, shortId } from "../../utils/format";

// One order in a list; opens the order page.
export default function OrderRow({ order, showCustomer = false }) {

    const itemCount = order.items?.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <li>
            <Link
                to={`/orders/${order.id}`}
                className="
                    flex flex-wrap items-center gap-x-6 gap-y-2
                    rounded-2xl border border-green-200/60
                    bg-white/80 p-4 shadow-sm backdrop-blur-xl
                    transition-all hover:border-green-400/50 hover:shadow-md
                    sm:p-5
                "
            >
                <div className="min-w-0 flex-1">
                    <p className="font-bold">Order {shortId(order.id)}</p>
                    <p className="text-xs text-slate-500">
                        {formatDate(order.createdAt)}
                        {itemCount !== undefined && ` · ${itemCount} ${itemCount === 1 ? "item" : "items"}`}
                        {showCustomer && order.user?.email && ` · ${order.user.email}`}
                    </p>
                </div>

                <StatusBadge status={order.status} />

                <strong className="w-32 text-right tabular-nums text-emerald-800">
                    {formatPrice(order.total)}
                </strong>

                <ChevronRight size={18} className="text-emerald-600" aria-hidden="true" />
            </Link>
        </li>
    );
}
