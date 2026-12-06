
import { useState } from "react";
import { ArrowUpRight, ImageOff, Images } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export default function ProductCard({ product }) {
    const location = useLocation();
    const [failedImage, setFailedImage] = useState(null);

    const image = product.thumbnail || product.images?.[0]?.url;

    const imageCount =
        product.imageCount ?? product.images?.length ?? 0;

    const maker = product.brand || product.shop?.name;

    const available = product.variants?.length
        ? product.variants.some((variant) => variant.stock > 0)
        : product.stock > 0;

    return (
        <Link
            to={`/products/${product.id}`}
            state={{ catalog: location.pathname + location.search }}
            aria-label={`View ${product.name}`}
            className="
                group relative flex h-full w-full
                min-w-0 flex-col overflow-hidden
                rounded-2xl border border-green-200/60
                bg-white/80 p-2
                shadow-sm shadow-green-900/5
                backdrop-blur-xl
                motion-safe:transition-all duration-300
                motion-safe:hover:-translate-y-1
                hover:border-green-400/50
                hover:shadow-lg hover:shadow-green-900/10
                focus-visible:outline-2
                focus-visible:outline-emerald-600
            "
        >
            {/* Product Image */}
            <div className="
                relative aspect-[4/5] shrink-0 overflow-hidden
                rounded-xl bg-linear-to-br
                from-green-50 to-emerald-100
            ">
                {image && image !== failedImage ? (
                    <img
                        src={image}
                        alt=""
                        loading="lazy"
                        onError={() => setFailedImage(image)}
                        className="
                            absolute inset-0 size-full
                            object-cover
                            motion-safe:transition-transform
                            motion-safe:duration-300
                            motion-safe:group-hover:scale-105
                        "
                    />
                ) : (
                    <div className="
                        flex h-full items-center
                        justify-center text-emerald-600/50
                    ">
                        <ImageOff size={28} aria-hidden="true" />
                    </div>
                )}

                {/* Stock Badge */}
                <span className={`
                    absolute left-2 top-2
                    flex items-center gap-1
                    rounded-full border border-white/70
                    bg-white/85 px-2 py-1
                    text-[9px] font-semibold
                    shadow-sm backdrop-blur-xl
                    ${available
                        ? "text-emerald-700"
                        : "text-gray-600"
                    }
                `}>
                    <span className={`
                        size-1.5 rounded-full
                        ${available
                            ? "bg-green-500"
                            : "bg-gray-400"
                        }
                    `} />

                    {available ? "In stock" : "Out of stock"}
                </span>

                {/* Image Count */}
                {imageCount > 1 && (
                    <span className="
                        absolute right-2 top-2
                        flex items-center gap-1
                        rounded-full bg-white/85
                        px-2 py-1 text-[10px]
                        text-emerald-700 backdrop-blur-xl
                    ">
                        <Images size={12} aria-hidden="true" />
                        {imageCount}
                    </span>
                )}
            </div>

            {/* Compact Product Information */}
            <div className="flex flex-1 flex-col px-2 pb-2 pt-3">

                {maker && (
                    <p className="
                        truncate text-xs font-semibold
                        uppercase tracking-wider
                        text-emerald-600
                    ">
                        {maker}
                    </p>
                )}

                <h2 className="
                    line-clamp-2 break-words text-base font-semibold
                    tracking-tight text-emerald-950
                ">
                    {product.name}
                </h2>

                {product.description && <p className="mt-1 line-clamp-2 text-sm text-stone-600">{product.description}</p>}

                {/* Price and Action */}
                <div className="
                    mt-auto pt-3 flex items-center
                    justify-between gap-2
                ">
                    <strong className="
                        min-w-0 truncate text-sm
                        font-bold text-emerald-800
                        sm:text-base
                    ">
                        {Number(product.price).toLocaleString("en-RW")} RWF
                    </strong>

                    <span className="
                        relative flex size-8 shrink-0
                        items-center justify-center
                        overflow-hidden rounded-lg
                        border border-white/60
                        bg-linear-to-br
                        from-green-400 to-emerald-700
                        text-white shadow-md
                        shadow-green-500/20
                    ">
                        <span className="
                            pointer-events-none absolute
                            inset-x-1 top-0.5 h-1/2
                            rounded-md bg-linear-to-b
                            from-white/40 to-transparent
                        " />

                        <ArrowUpRight
                            size={16}
                            aria-hidden="true"
                            className="relative z-10"
                        />
                    </span>
                </div>
            </div>
        </Link>
    );
}
