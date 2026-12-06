
import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Store } from "lucide-react";

import UserLayout from "../layout/UserLayout";
import Container from "../components/ui/Container";
import PageHeader from "../components/ui/PageHeader";
import PageState from "../components/ui/PageState";
import Button from "../components/ui/Button";
import Pagination from "../components/ui/Pagination";
import { TextField } from "../components/ui/FormField";
import { QueryError } from "../components/ui/QueryState";
import { TileGridSkeleton } from "../components/ui/Skeleton";
import ShopLogo from "../components/shops/ShopLogo";
import { useShops } from "../hooks/useShops";
import { cleanParams, useQueryParams } from "../hooks/useQueryParams";

export default function ShopsPage() {

    const [filters, setFilters] = useQueryParams({ search: "", page: "1" });
    const [text, setText] = useState(filters.search);
    const { data, isPending, isError, error, refetch } = useShops(cleanParams(filters));
    const shops = data?.items || [];

    function handleSearch(event) {
        event.preventDefault();
        setFilters({ search: text.trim() });
    }

    return (
        <UserLayout>
            <Container>
                <PageHeader
                    title="Shops"
                    description="Independent sellers on E-Commas."
                    actions={
                        <form onSubmit={handleSearch} className="flex items-end gap-2">
                            <TextField
                                aria-label="Search shops"
                                type="search"
                                placeholder="Search shops"
                                value={text}
                                onChange={(event) => setText(event.target.value)}
                            />
                            <Button type="submit" variant="secondary" icon={Search} aria-label="Search" />
                        </form>
                    }
                />

                {isPending && <TileGridSkeleton label="Loading shops" />}

                {isError && <QueryError error={error} onRetry={refetch} />}

                {!isPending && !isError && !shops.length && (
                    <PageState
                        icon={Store}
                        title="No shops found"
                        description={filters.search ? "Try another name." : "Shops will appear here once sellers join."}
                    />
                )}

                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {shops.map((shop) => (
                        <li key={shop.id}>
                            <Link
                                to={`/shops/${shop.slug}`}
                                className="
                                    flex h-full items-start gap-4
                                    rounded-2xl border border-green-200/60
                                    bg-white/80 p-5 shadow-sm backdrop-blur-xl
                                    transition-all duration-300
                                    hover:-translate-y-1 hover:border-green-400/50
                                    hover:shadow-lg hover:shadow-green-900/10
                                "
                            >
                                <ShopLogo shop={shop} />

                                <span className="min-w-0">
                                    <span className="block truncate font-bold">{shop.name}</span>
                                    <span className="mt-1 block text-xs font-semibold text-emerald-600">
                                        {shop.productCount} {shop.productCount === 1 ? "product" : "products"}
                                    </span>
                                    {shop.description && (
                                        <span className="mt-2 line-clamp-2 block text-sm text-slate-500">
                                            {shop.description}
                                        </span>
                                    )}
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>

                <Pagination
                    pagination={data?.pagination}
                    onChange={(page) => setFilters({ page })}
                />
            </Container>
        </UserLayout>
    );
}
