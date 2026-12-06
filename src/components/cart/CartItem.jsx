
import { Link } from "react-router-dom";
import { AlertTriangle, ImageOff, Trash2 } from "lucide-react";

import Button from "../ui/Button";
import QuantityStepper from "../ui/QuantityStepper";
import { formatPrice, variantLabel } from "../../utils/format";

export default function CartItem({ item, busy, onQuantityChange, onRemove }) {

    return (
        <li className="flex gap-4 py-5 first:pt-0 last:pb-0">

            {/* Thumbnail */}
            <Link
                to={`/products/${item.productId}`}
                className="
                    flex size-24 shrink-0 items-center justify-center
                    overflow-hidden rounded-2xl bg-linear-to-br
                    from-green-50 to-emerald-100 text-emerald-600/50
                "
            >
                {item.thumbnail ? (
                    <img src={item.thumbnail} alt="" className="size-full object-cover" />
                ) : (
                    <ImageOff size={24} aria-hidden="true" />
                )}
            </Link>

            {/* Details */}
            <div className="flex min-w-0 flex-1 flex-col gap-2">
                <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                        {item.shop?.name && (
                            <p className="truncate text-xs font-semibold uppercase tracking-wider text-emerald-600">
                                {item.shop.name}
                            </p>
                        )}

                        <Link
                            to={`/products/${item.productId}`}
                            className="line-clamp-2 font-semibold hover:text-emerald-700"
                        >
                            {item.productName}
                        </Link>

                        {item.variant && (
                            <p className="text-xs text-slate-500">{variantLabel(item.variant)}</p>
                        )}
                    </div>

                    <strong className="shrink-0 tabular-nums text-emerald-800">
                        {formatPrice(item.subtotal)}
                    </strong>
                </div>

                {!item.inStock && (
                    <p className="flex items-center gap-1.5 text-xs font-medium text-amber-700">
                        <AlertTriangle size={14} aria-hidden="true" />
                        Not enough stock for this quantity. Lower it or remove the item.
                    </p>
                )}

                <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                        <QuantityStepper
                            value={item.quantity}
                            disabled={busy}
                            onChange={onQuantityChange}
                        />
                        <span className="text-xs text-slate-500">{formatPrice(item.unitPrice)} each</span>
                    </div>

                    <Button
                        variant="ghost"
                        size="sm"
                        icon={Trash2}
                        disabled={busy}
                        onClick={onRemove}
                        className="text-red-600 hover:bg-red-50"
                    >
                        Remove
                    </Button>
                </div>
            </div>
        </li>
    );
}
