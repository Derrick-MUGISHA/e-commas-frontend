
import { useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import UserLayout from "../layout/UserLayout";
import Container from "../components/ui/Container";
import PageHeader from "../components/ui/PageHeader";
import Button from "../components/ui/Button";
import Pagination from "../components/ui/Pagination";
import ProductGrid from "../components/products/ProductGrid";
import { useCategories } from "../hooks/useCategories";
import { useCategoryProducts } from "../hooks/useProducts";
import { useQueryParams } from "../hooks/useQueryParams";

export default function CategoryProductsPage() {

    const { id } = useParams();
    const [{ page }, setFilters] = useQueryParams({ page: "1" });
    const { data: categories = [] } = useCategories();
    const { data, isPending, isError, error, refetch } = useCategoryProducts(id, { page, limit: 12 });

    const category = categories.find((item) => item.id === id);

    return (
        <UserLayout>
            <Container>
                <Button to="/categories" variant="secondary" icon={ArrowLeft} className="mb-6">
                    All categories
                </Button>

                <PageHeader
                    title={<span className="capitalize">{category?.name.toLowerCase() || "Category"}</span>}
                    description={category?.description}
                />

                <ProductGrid
                    products={data?.items}
                    isPending={isPending}
                    isError={isError}
                    error={error}
                    refetch={refetch}
                    emptyTitle="No products in this category yet"
                />

                <Pagination
                    pagination={data?.pagination}
                    onChange={(next) => setFilters({ page: next })}
                />
            </Container>
        </UserLayout>
    );
}
