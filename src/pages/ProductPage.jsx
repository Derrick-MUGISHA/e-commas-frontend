
import { useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";

import {
    ArrowLeft,
    Store,
    PackageOpen,
    ImageOff,
    Minus,
    Plus,
    Check,
    AlertCircle,
    RefreshCw
} from "lucide-react";

import { useProduct } from "../hooks/useProducts";
import UserLayout from "../layout/UserLayout";
import Button from "../components/ui/Button";
import PageState from "../components/ui/PageState";
import PurchaseActions from "../components/products/PurchaseActions";
import ProductReviews from "../components/reviews/ProductReviews";
import { formatPrice } from "../utils/format";

export default function ProductPage() {

    const { id } = useParams();

    const { state } = useLocation();
    const catalog = state?.catalog || "/shop";
    const { data: product, isPending, isError, error, refetch } = useProduct(id);
    const missing = [400, 404].includes(error?.response?.status);

    return (
        <UserLayout>
            <main className="
                mx-auto min-h-screen max-w-7xl
                px-4 py-6 text-emerald-950
                sm:px-6 lg:px-8 lg:py-10
            ">

                {/* Back Button */}
                <Link
                    to={catalog}
                    className="
                        mb-6 inline-flex items-center gap-2
                        rounded-xl border border-green-200/70
                        bg-white/70 px-4 py-2.5
                        text-sm font-semibold text-emerald-800
                        shadow-sm backdrop-blur-xl
                        transition-all hover:bg-green-100/70
                    "
                >
                    <ArrowLeft size={17} />
                    Back to products
                </Link>

                {/* Loading State */}
                {isPending && <ProductDetailsSkeleton />}

                {/* Error State */}
                {isError && !missing && (
                    <PageState
                        icon={AlertCircle}
                        title="Something went wrong"
                        description="We couldn't load this product. Please try again."
                    >
                        <Button icon={RefreshCw} onClick={() => refetch()}>
                            Try again
                        </Button>
                    </PageState>
                )}

                {/* Product Not Found */}
                {missing && (
                    <PageState
                        icon={PackageOpen}
                        title="Product not found"
                        description="This product may have been removed or is no longer available."
                    >
                        <Button to={catalog}>
                            Explore products
                        </Button>
                    </PageState>
                )}

                {/* Product Details */}
                {!isPending && !isError && product && (
                    <ProductDetails
                        key={product.id}
                        product={product}
                    />
                )}

            </main>
        </UserLayout>
    );
}


function ProductDetails({ product }) {

    const {
        category,
        shop,
        images = [],
        variants = []
    } = product;

    const initialVariant = variants.find(variant => variant.stock > 0) || variants[0];
    const [variantId, setVariantId] = useState(initialVariant?.id);
    const selectedVariant = variants.find(variant => variant.id === variantId);
    const gallery = [...new Set([
        ...(selectedVariant?.images || []).map(image => image.url),
        selectedVariant?.thumbnail,
        ...images.map(image => image.url),
        product.thumbnail
    ].filter(Boolean))];
    const [imageChoice, setImageChoice] = useState(null);
    const selectedImage = gallery.includes(imageChoice) ? imageChoice : gallery[0];
    const [failedImage, setFailedImage] = useState(null);

    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState("description");

    const stock = Math.max(
        0,
        Number(selectedVariant?.stock ?? product.stock) || 0
    );

    const available = stock > 0;

    const price = selectedVariant?.price ?? product.price;

    const totalPrice = Number(price) * quantity;

    function handleVariantSelect(variant) {
        setVariantId(variant.id);
        setQuantity(1);

        setImageChoice(null);
    }

    const tabs = [
        { id: "description", label: "Description" },
        { id: "specifications", label: "Specifications" },
        { id: "reviews", label: "Reviews" },
        { id: "store", label: "About the store" }
    ];

    return (
        <article className="space-y-8">

            {/* Main Product Layout */}
            <div className="
                grid items-start gap-8
                lg:grid-cols-2 lg:gap-12
            ">

                {/* Left: Product Gallery */}
                <div className="
                    rounded-3xl border border-green-200/60
                    bg-white/75 p-3
                    shadow-lg shadow-emerald-900/5
                    backdrop-blur-2xl sm:p-4
                ">

                    {/* Main Product Image */}
                    <div className="
                        relative aspect-5/4 overflow-hidden
                        rounded-2xl bg-linear-to-br
                        from-green-50 via-white to-emerald-100
                    ">

                        {/* Decorative Background */}
                        <div className="
                            pointer-events-none absolute
                            -right-20 -top-20 size-64
                            rounded-full bg-green-200/40 blur-3xl
                        " />

                        {selectedImage &&
                            selectedImage !== failedImage ? (

                            <img
                                src={selectedImage}
                                alt={product.name}
                                onError={() =>
                                    setFailedImage(selectedImage)
                                }
                                className="
                                    relative size-full
                                    object-contain
                                "
                            />

                        ) : (

                            <div className="
                                flex h-full flex-col
                                items-center justify-center gap-4
                                text-emerald-600/60
                            ">
                                <span className="
                                    flex size-24 items-center
                                    justify-center rounded-3xl
                                    border border-white/80
                                    bg-white/60 backdrop-blur-xl
                                ">
                                    <ImageOff
                                        size={40}
                                        strokeWidth={1.4}
                                    />
                                </span>

                                <p className="text-sm">
                                    No photo available
                                </p>
                            </div>
                        )}

                        {/* Stock Badge */}
                        <span className={`
                            absolute left-4 top-4
                            inline-flex items-center gap-2
                            rounded-full border border-white/80
                            bg-white/85 px-4 py-2
                            text-xs font-semibold
                            shadow-sm backdrop-blur-xl
                            ${available
                                ? "text-emerald-700"
                                : "text-gray-600"
                            }
                        `}>
                            <span className={`
                                size-2 rounded-full
                                ${available
                                    ? "bg-green-500"
                                    : "bg-gray-400"
                                }
                            `} />

                            {available
                                ? "In stock"
                                : "Out of stock"
                            }
                        </span>

                    </div>

                    {/* Gallery Thumbnails */}
                    {gallery.length > 1 && (
                        <div className="
                            mt-4 flex gap-3
                            overflow-x-auto pb-1
                        ">
                            {gallery.map((image, index) => (
                                <button
                                    key={image}
                                    type="button"
                                    aria-label={`View product image ${index + 1}`}
                                    aria-pressed={selectedImage === image}
                                    onClick={() => setImageChoice(image)}
                                    className={`
                                        aspect-square w-20 shrink-0
                                        cursor-pointer overflow-hidden
                                        rounded-xl border-2
                                        bg-green-50 p-1
                                        transition-all sm:w-24
                                        ${selectedImage === image
                                            ? "border-emerald-500 ring-2 ring-green-200"
                                            : "border-green-100 hover:border-green-400"
                                        }
                                    `}
                                >
                                    <img
                                        src={image}
                                        alt=""
                                        loading="lazy"
                                        className="
                                            size-full rounded-lg
                                            object-contain
                                        "
                                    />
                                </button>
                            ))}
                        </div>
                    )}

                </div>

                {/* Right: Product Information */}
                <div className="
                    min-w-0 rounded-3xl
                    border border-green-200/60
                    bg-white/70 p-6
                    shadow-sm backdrop-blur-2xl
                    sm:p-8
                ">

                    {/* Category */}
                    {category?.name && (
                        <span className="
                            inline-flex rounded-full
                            border border-green-200/60
                            bg-green-100/70 px-3 py-1.5
                            text-[10px] font-bold uppercase
                            tracking-widest text-emerald-700
                        ">
                            {category.name}
                        </span>
                    )}

                    {/* Product Name */}
                    <h1 className="
                        mt-4 wrap-break-word text-3xl
                        font-extrabold leading-tight
                        tracking-tight text-emerald-950
                        sm:text-4xl
                    ">
                        {product.name}
                    </h1>

                    {/* Brand and Shop */}
                    <div className="
                        mt-4 flex flex-wrap items-center
                        gap-3 text-sm text-emerald-700
                    ">
                        {product.brand && (
                            <span className="font-semibold">
                                {product.brand}
                            </span>
                        )}

                        {shop?.name && (
                            <Link
                                to={`/shops/${shop.slug}`}
                                className="
                                    flex items-center gap-2
                                    rounded-lg bg-green-50
                                    px-3 py-2 transition-colors
                                    hover:bg-green-100
                                "
                            >
                                {shop.logo ? (
                                    <img
                                        src={shop.logo}
                                        alt=""
                                        className="
                                            size-6 rounded-full
                                            object-cover
                                        "
                                    />
                                ) : (
                                    <Store size={17} />
                                )}

                                {shop.name}
                            </Link>
                        )}
                    </div>

                    {/* Product Price */}
                    <div className="mt-6">
                        <p className="
                            text-xs font-medium uppercase
                            tracking-widest text-emerald-700/70
                        ">
                            Product price
                        </p>

                        <p className="
                            mt-1 text-3xl font-extrabold
                            tracking-tight tabular-nums
                            text-emerald-700 sm:text-4xl
                        ">
                            {formatPrice(price)}
                        </p>
                    </div>

                    {/* Description */}
                    {product.description && (
                        <p className="
                            mt-5 wrap-break-word
                            text-sm leading-relaxed
                            text-slate-600
                        ">
                            {product.description}
                        </p>
                    )}

                    {/* Product Variants */}
                    {variants.length > 0 && (
                        <section className="
                            mt-6 border-t
                            border-green-100 pt-6
                        ">
                            <div className="
                                mb-3 flex items-center
                                justify-between gap-3
                            ">
                                <h2 className="text-sm font-bold">
                                    Select variant
                                </h2>

                                <span className="
                                    text-xs text-emerald-600
                                ">
                                    {variants.length} options
                                </span>
                            </div>

                            <div className="
                                grid grid-cols-2 gap-3
                                sm:grid-cols-3
                            ">
                                {variants.map((variant) => {

                                    const isSelected =
                                        selectedVariant?.id === variant.id;

                                    const inStock =
                                        Number(variant.stock) > 0;

                                    return (
                                        <button
                                            key={variant.id}
                                            type="button"
                                            disabled={!inStock}
                                            aria-pressed={isSelected}
                                            onClick={() =>
                                                handleVariantSelect(variant)
                                            }
                                            className={`
                                                relative flex min-w-0
                                                flex-col items-center
                                                gap-2 rounded-xl border
                                                p-3 text-center
                                                transition-all
                                                disabled:cursor-not-allowed
                                                disabled:opacity-40
                                                ${isSelected
                                                    ? "border-emerald-500 bg-green-100/70 ring-2 ring-green-200/60"
                                                    : "cursor-pointer border-green-200/60 bg-white/60 hover:border-green-400"
                                                }
                                            `}
                                        >
                                            {variant.thumbnail && (
                                                <img
                                                    src={variant.thumbnail}
                                                    alt=""
                                                    className="
                                                        size-14 rounded-lg
                                                        object-contain
                                                    "
                                                />
                                            )}

                                            <span className="
                                                w-full truncate
                                                text-xs font-semibold
                                            ">
                                                {variant.name
                                                    || [
                                                        variant.color,
                                                        variant.size
                                                    ].filter(Boolean).join(" / ")
                                                    || variant.sku
                                                    || "Variant"
                                                }
                                            </span>

                                            <span className="
                                                text-[10px]
                                                text-emerald-700
                                            ">
                                                {inStock
                                                    ? `${variant.stock} available`
                                                    : "Out of stock"
                                                }
                                            </span>

                                            {isSelected && (
                                                <span className="
                                                    absolute right-1.5
                                                    top-1.5 flex size-5
                                                    items-center
                                                    justify-center
                                                    rounded-full
                                                    bg-emerald-600
                                                    text-white
                                                ">
                                                    <Check size={12} />
                                                </span>
                                            )}
                                        </button>
                                    );
                                })}
                            </div>
                        </section>
                    )}

                    {/* Quantity Selection */}
                    <section className="
                        mt-6 border-t border-green-100 pt-6
                    ">
                        <div className="
                            mb-3 flex items-center
                            justify-between gap-3
                        ">
                            <h2 className="text-sm font-bold">
                                Quantity
                            </h2>

                            <span className="
                                text-xs font-medium
                                text-emerald-700
                            ">
                                {available
                                    ? `${stock} available`
                                    : "Out of stock"
                                }
                            </span>
                        </div>

                        <div className="
                            inline-flex items-center gap-4
                            rounded-xl border border-green-200/70
                            bg-white/80 p-1.5
                            backdrop-blur-xl
                        ">
                            <button
                                type="button"
                                aria-label="Decrease quantity"
                                disabled={quantity <= 1 || !available}
                                onClick={() =>
                                    setQuantity((prev) => Math.max(1, prev - 1))
                                }
                                className="
                                    flex size-10 cursor-pointer
                                    items-center justify-center
                                    rounded-lg bg-green-50
                                    text-emerald-700
                                    hover:bg-green-200/70
                                    disabled:cursor-not-allowed
                                    disabled:opacity-40
                                "
                            >
                                <Minus size={18} />
                            </button>

                            <span className="
                                min-w-6 text-center
                                font-bold tabular-nums
                            ">
                                {available ? quantity : 0}
                            </span>

                            <button
                                type="button"
                                aria-label="Increase quantity"
                                disabled={quantity >= stock}
                                onClick={() =>
                                    setQuantity((prev) =>
                                        Math.min(stock, prev + 1)
                                    )
                                }
                                className="
                                    flex size-10 cursor-pointer
                                    items-center justify-center
                                    rounded-lg bg-green-100
                                    text-emerald-700
                                    hover:bg-green-200
                                    disabled:cursor-not-allowed
                                    disabled:opacity-40
                                "
                            >
                                <Plus size={18} />
                            </button>
                        </div>
                    </section>

                    {/* Purchase Section */}
                    <div className="
                        mt-6 rounded-2xl
                        border border-green-200/60
                        bg-green-50/60 p-4
                    ">
                        <div className="
                            flex items-center
                            justify-between gap-3
                        ">
                            <span className="
                                text-sm font-medium
                                text-emerald-800
                            ">
                                Total amount
                            </span>

                            <strong className="
                                text-xl font-extrabold
                                text-emerald-800
                            ">
                                {formatPrice(
                                    available ? totalPrice : 0
                                )}
                            </strong>
                        </div>
                    </div>

                    <PurchaseActions
                        product={product}
                        variant={selectedVariant}
                        quantity={quantity}
                        available={available}
                    />

                </div>
            </div>

            {/* Additional Product Information */}
            <section className="
                rounded-3xl border border-green-200/60
                bg-white/75 p-5
                shadow-sm backdrop-blur-2xl
                sm:p-8
            ">

                {/* Tab Navigation */}
                <div
                    role="group"
                    aria-label="Product information"
                    className="
                        mb-6 flex flex-wrap gap-2
                        border-b border-green-100 pb-4
                    "
                >
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            aria-pressed={activeTab === tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`
                                cursor-pointer rounded-xl
                                border px-4 py-3
                                text-sm font-semibold
                                transition-all duration-200
                                ${activeTab === tab.id
                                    ? "border-green-200 bg-green-100/80 text-emerald-800"
                                    : "border-transparent text-slate-600 hover:bg-green-50"
                                }
                            `}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Description Tab */}
                {activeTab === "description" && (
                    <div>
                        <h2 className="text-xl font-bold">
                            About this product
                        </h2>

                        <p className="
                            mt-4 max-w-3xl whitespace-pre-line
                            wrap-break-word text-sm
                            leading-loose text-slate-600
                        ">
                            {product.description
                                || "No description available."
                            }
                        </p>
                    </div>
                )}

                {/* Specifications Tab */}
                {activeTab === "specifications" && (
                    <div>
                        <h2 className="mb-5 text-xl font-bold">
                            Product specifications
                        </h2>

                        <Fields
                            record={{
                                "Product name": product.name,
                                Brand: product.brand,
                                Category: category?.name,
                                SKU: selectedVariant?.sku
                                    || product.sku,
                                Color: selectedVariant?.color,
                                Size: selectedVariant?.size,
                                "Unit price": formatPrice(price),
                                Availability: available
                                    ? "In stock"
                                    : "Out of stock",
                                "Available quantity": stock,
                                "Product variants": variants.length,
                                "Orders": product.orderCount,
                                "Gallery images": product.imageCount,
                                "Rating": product.ratingCount > 0 ? product.avgRating + " / 5 (" + product.ratingCount + ")" : undefined
                            }}
                        />
                    </div>
                )}

                {/* Reviews Tab */}
                {activeTab === "reviews" && (
                    <ProductReviews product={product} />
                )}

                {/* Store Information Tab */}
                {activeTab === "store" && (
                    <div className="flex items-start gap-5">

                        <div className="
                            flex size-20 shrink-0
                            items-center justify-center
                            overflow-hidden rounded-2xl
                            border border-green-200
                            bg-green-100/70
                            text-emerald-700
                        ">
                            {shop?.logo ? (
                                <img
                                    src={shop.logo}
                                    alt=""
                                    className="size-full object-cover"
                                />
                            ) : (
                                <Store size={32} />
                            )}
                        </div>

                        <div className="min-w-0">
                            <h2 className="text-xl font-bold">
                                {shop?.name || "E-Commas Store"}
                            </h2>

                            <p className="
                                mt-2 wrap-break-word text-sm
                                leading-relaxed text-slate-600
                            ">
                                {shop?.description
                                    || "Explore products available from this store."
                                }
                            </p>

                            {shop?.slug && (
                                <Button
                                    to={`/shops/${shop.slug}`}
                                    variant="secondary"
                                    size="sm"
                                    icon={Store}
                                    className="mt-4"
                                >
                                    Visit shop
                                </Button>
                            )}
                        </div>
                    </div>
                )}

            </section>

        </article>
    );
}


function Fields({ record }) {

    return (
        <dl className="
            grid overflow-hidden rounded-2xl
            border border-green-200/60
            sm:grid-cols-2
        ">
            {Object.entries(record)
                .filter(([, value]) =>
                    value !== null && value !== undefined
                )
                .map(([key, value]) => (
                    <div
                        key={key}
                        className="
                            flex min-w-0 flex-col gap-2
                            border-b border-green-100
                            bg-white/50 px-5 py-4
                            even:bg-green-50/50
                        "
                    >
                        <dt className="
                            text-xs font-semibold uppercase
                            tracking-wide text-emerald-600
                        ">
                            {key.replace(/([a-z])([A-Z])/g, "$1 $2")}
                        </dt>

                        <dd className="
                            wrap-break-word text-sm
                            font-medium text-emerald-950
                        ">
                            {String(value)}
                        </dd>
                    </div>
                ))}
        </dl>
    );
}


function ProductDetailsSkeleton() {

    return (
        <div
            role="status"
            aria-label="Loading product details"
            className="
                grid items-start gap-8
                lg:grid-cols-2 lg:gap-12
            "
        >
            {/* Gallery Skeleton */}
            <div
                aria-hidden="true"
                className="
                    rounded-3xl border border-green-100
                    bg-white/70 p-4
                    motion-safe:animate-pulse
                "
            >
                <div className="
                    aspect-square rounded-2xl bg-green-100
                " />

                <div className="mt-4 flex gap-3">
                    {Array.from({ length: 4 }, (_, index) => (
                        <div
                            key={index}
                            className="
                                aspect-square w-16 rounded-xl
                                bg-green-100 sm:w-20
                            "
                        />
                    ))}
                </div>
            </div>

            {/* Information Skeleton */}
            <div
                aria-hidden="true"
                className="
                    space-y-6 rounded-3xl
                    border border-green-100
                    bg-white/70 p-8
                    motion-safe:animate-pulse
                "
            >
                <div className="h-6 w-1/4 rounded-full bg-green-100" />

                <div className="h-9 w-4/5 rounded-xl bg-green-100" />

                <div className="h-4 w-1/2 rounded-full bg-green-50" />

                <div className="h-10 w-2/5 rounded-xl bg-green-100" />

                <div className="space-y-3">
                    <div className="h-3 w-full rounded-full bg-green-50" />
                    <div className="h-3 w-full rounded-full bg-green-50" />
                    <div className="h-3 w-3/4 rounded-full bg-green-50" />
                </div>

                <div className="grid grid-cols-3 gap-3">
                    {Array.from({ length: 3 }, (_, index) => (
                        <div
                            key={index}
                            className="
                                aspect-square rounded-xl
                                bg-green-100
                            "
                        />
                    ))}
                </div>

                <div className="h-12 w-1/3 rounded-xl bg-green-100" />

                <div className="h-14 rounded-xl bg-emerald-200" />
            </div>
        </div>
    );
}
