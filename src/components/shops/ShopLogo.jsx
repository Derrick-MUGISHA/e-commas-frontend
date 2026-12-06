
import { Store } from "lucide-react";

// Shop logo, or a store icon when the shop has none.
export default function ShopLogo({ shop, size = "size-14" }) {

    return (
        <span className={`
            flex ${size} shrink-0 items-center justify-center
            overflow-hidden rounded-2xl
            border border-green-200 bg-green-100/70
            text-emerald-700
        `}>
            {shop?.logo ? (
                <img src={shop.logo} alt="" className="size-full object-cover" />
            ) : (
                <Store size={24} aria-hidden="true" />
            )}
        </span>
    );
}
