
import { PackageOpen } from "lucide-react";

import ProductCard from "./ProductCard";
import PageState from "../ui/PageState";
import { QueryError } from "../ui/QueryState";

// Product list with its loading, error and empty states.
export default function ProductGrid({
    products = [],
    isPending,
    isError,
    error,
    refetch,
    emptyTitle = "No products found",
    emptyDescription = "Try another search or come back later."
}) {

    if (isPending) {
        return (
            <ul
                role="status"
                aria-label="Loading products"
                className="grid gap-4 min-[380px]:grid-cols-2 sm:grid-cols-3 md:gap-5 lg:grid-cols-4"
            >
                {Array.from({ length: 8 }, (_, index) => (
                    <li
                        key={index}
                        aria-hidden="true"
                        className="
                            aspect-[4/6] rounded-2xl border border-green-100
                            bg-white/70 motion-safe:animate-pulse
                        "
                    />
                ))}
            </ul>
        );
    }

    if (isError) {
        return <QueryError error={error} onRetry={refetch} />;
    }

    if (!products.length) {
        return (
            <PageState
                icon={PackageOpen}
                title={emptyTitle}
                description={emptyDescription}
            />
        );
    }

    return (
        <ul className="grid gap-4 min-[380px]:grid-cols-2 sm:grid-cols-3 md:gap-5 lg:grid-cols-4">
            {products.map((product) => (
                <li key={product.id} className="min-w-0">
                    <ProductCard product={product} />
                </li>
            ))}
        </ul>
    );
}
