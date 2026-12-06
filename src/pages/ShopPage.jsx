
import { useParams } from "react-router-dom";
import { ArrowLeft, Store } from "lucide-react";

import UserLayout from "../layout/UserLayout";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import PageState from "../components/ui/PageState";
import Pagination from "../components/ui/Pagination";
import { QueryError } from "../components/ui/QueryState";
import { ShopPageSkeleton } from "../components/ui/Skeleton";
import ProductGrid from "../components/products/ProductGrid";
import ShopLogo from "../components/shops/ShopLogo";
import { useShop, useShopProducts } from "../hooks/useShops";
import { useQueryParams } from "../hooks/useQueryParams";
import { formatDay } from "../utils/format";

export default function ShopPage() {

    const { slug } = useParams();
    const [{ page }, setFilters] = useQueryParams({ page: "1" });
    const shop = useShop(slug);
    const products = useShopProducts(slug, { page, limit: 12 });
    const missing = shop.error?.response?.status === 404;

    return (
        <UserLayout>
            <Container>
                <Button to="/shops" variant="secondary" icon={ArrowLeft} className="mb-6">
                    All shops
                </Button>

                {shop.isPending && <ShopPageSkeleton />}

                {missing && (
                    <PageState
                        icon={Store}
                        title="Shop not found"
                        description="This shop may have closed or been suspended."
                    >
                        <Button to="/shops">Browse shops</Button>
                    </PageState>
                )}

                {shop.isError && !missing && (
                    <QueryError error={shop.error} onRetry={shop.refetch} />
                )}

                {shop.data && (
                    <>
                        {/* Shop Header */}
                        <Card className="mb-8">
                            <div className="flex flex-wrap items-center gap-5">
                                <ShopLogo shop={shop.data} size="size-20" />

                                <div className="min-w-0 flex-1">
                                    <h1 className="text-3xl font-extrabold tracking-tight">
                                        {shop.data.name}
                                    </h1>

                                    <p className="mt-1 text-sm text-emerald-700">
                                        {shop.data.productCount} products · Selling since {formatDay(shop.data.createdAt)}
                                    </p>

                                    {shop.data.description && (
                                        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600">
                                            {shop.data.description}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </Card>

                        <ProductGrid
                            products={products.data?.items}
                            isPending={products.isPending}
                            isError={products.isError}
                            error={products.error}
                            refetch={products.refetch}
                            emptyTitle="No products yet"
                            emptyDescription="This shop hasn't listed anything yet."
                        />

                        <Pagination
                            pagination={products.data?.pagination}
                            onChange={(next) => setFilters({ page: next })}
                        />
                    </>
                )}
            </Container>
        </UserLayout>
    );
}
