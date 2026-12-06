
import { Flame, Tag } from "lucide-react";

import UserLayout from "../layout/UserLayout";
import Container from "../components/ui/Container";
import PageHeader from "../components/ui/PageHeader";
import Button from "../components/ui/Button";
import ProductGrid from "../components/products/ProductGrid";
import { useBrowseProducts } from "../hooks/useProducts";

// The API has no discounts, so offers are the best sellers and the lowest prices in stock.
export default function OffersPage() {

    const popular = useBrowseProducts({ sort: "popular", inStock: "true", limit: 8 });
    const cheapest = useBrowseProducts({ sort: "price_asc", inStock: "true", limit: 8 });

    return (
        <UserLayout>
            <Container>
                <PageHeader
                    title="Offers"
                    description="What other shoppers buy most, and the best prices available right now."
                />

                <OfferSection
                    icon={Flame}
                    title="Best sellers"
                    query={popular}
                    moreLink="/search?sort=popular&inStock=true"
                />

                <OfferSection
                    icon={Tag}
                    title="Lowest prices"
                    query={cheapest}
                    moreLink="/search?sort=price_asc&inStock=true"
                />
            </Container>
        </UserLayout>
    );
}


function OfferSection({ icon: Icon, title, query, moreLink }) {

    return (
        <section className="mb-12">
            <div className="mb-5 flex items-center justify-between gap-3">
                <h2 className="flex items-center gap-2 text-2xl font-bold">
                    <Icon size={22} className="text-emerald-600" aria-hidden="true" />
                    {title}
                </h2>

                <Button to={moreLink} variant="secondary" size="sm">See all</Button>
            </div>

            <ProductGrid
                products={query.data?.items}
                isPending={query.isPending}
                isError={query.isError}
                error={query.error}
                refetch={query.refetch}
                emptyTitle="Nothing here yet"
            />
        </section>
    );
}
