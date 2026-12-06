
import { Link } from "react-router-dom";
import { ImageOff } from "lucide-react";

import { formatPrice, variantLabel } from "../../utils/format";

// Line items of an order (customer, admin or seller view).
export default function OrderItems({ items = [] }) {

    return (
        <ul className="divide-y divide-green-100">
            {items.map((item) => {
                const unitPrice = item.unitPrice ?? item.price;
                const thumbnail = item.variant?.thumbnail || item.product?.thumbnail;

                return (
                    <li key={item.id} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
                        <span className="
                            flex size-16 shrink-0 items-center justify-center
                            overflow-hidden rounded-xl bg-green-50 text-emerald-600/50
                        ">
                            {thumbnail ? (
                                <img src={thumbnail} alt="" className="size-full object-cover" />
                            ) : (
                                <ImageOff size={20} aria-hidden="true" />
                            )}
                        </span>

                        <div className="min-w-0 flex-1">
                            {item.product?.id ? (
                                <Link
                                    to={`/products/${item.product.id}`}
                                    className="line-clamp-2 text-sm font-semibold hover:text-emerald-700 hover:underline"
                                >
                                    {item.product.name}
                                </Link>
                            ) : (
                                <p className="text-sm font-semibold">{item.product?.name || "Removed product"}</p>
                            )}

                            <p className="mt-1 text-xs text-slate-500">
                                {item.variant && `${variantLabel(item.variant)} · `}
                                {item.quantity} × {formatPrice(unitPrice)}
                            </p>

                            {item.product?.shop?.name && (
                                <p className="mt-0.5 text-xs text-emerald-600">Sold by {item.product.shop.name}</p>
                            )}
                        </div>

                        <strong className="shrink-0 text-sm tabular-nums text-emerald-800">
                            {formatPrice(item.subtotal ?? unitPrice * item.quantity)}
                        </strong>
                    </li>
                );
            })}
        </ul>
    );
}
