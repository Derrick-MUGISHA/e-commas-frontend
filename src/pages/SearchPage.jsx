
import { useState } from "react";
import { Search } from "lucide-react";

import UserLayout from "../layout/UserLayout";
import Container from "../components/ui/Container";
import PageHeader from "../components/ui/PageHeader";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Pagination from "../components/ui/Pagination";
import { SelectField, TextField } from "../components/ui/FormField";
import ProductGrid from "../components/products/ProductGrid";
import { useBrowseProducts } from "../hooks/useProducts";
import { useCategories } from "../hooks/useCategories";
import { cleanParams, useQueryParams } from "../hooks/useQueryParams";

const sortOptions = [
    { value: "newest", label: "Newest first" },
    { value: "popular", label: "Most popular" },
    { value: "price_asc", label: "Lowest price" },
    { value: "price_desc", label: "Highest price" },
    { value: "name", label: "Name (A–Z)" }
];

const defaults = {
    search: "",
    categoryId: "",
    sort: "newest",
    minPrice: "",
    maxPrice: "",
    inStock: "",
    page: "1"
};

export default function SearchPage() {

    const [filters, setFilters] = useQueryParams(defaults);
    const [text, setText] = useState(filters.search);
    const { data: categories = [] } = useCategories();
    const { data, isPending, isError, error, refetch, isPlaceholderData } = useBrowseProducts({
        ...cleanParams(filters),
        limit: 12
    });

    function handleSearch(event) {
        event.preventDefault();
        setFilters({ search: text.trim() });
    }

    return (
        <UserLayout>
            <Container>
                <PageHeader
                    title="Search products"
                    description={data && `${data.pagination.total} ${data.pagination.total === 1 ? "result" : "results"}`}
                />

                {/* Search and Filters */}
                <Card className="mb-7">
                    <form onSubmit={handleSearch} className="flex flex-col gap-3 sm:flex-row sm:items-end">
                        <TextField
                            label="What are you looking for?"
                            type="search"
                            placeholder="Product, brand, category or shop"
                            value={text}
                            onChange={(event) => setText(event.target.value)}
                            className="flex-1"
                        />

                        <Button type="submit" icon={Search}>
                            Search
                        </Button>
                    </form>

                    <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                        <SelectField
                            label="Category"
                            placeholder="All categories"
                            options={categories.map((category) => ({ value: category.id, label: category.name }))}
                            value={filters.categoryId}
                            onChange={(event) => setFilters({ categoryId: event.target.value })}
                        />

                        <SelectField
                            label="Sort by"
                            options={sortOptions}
                            value={filters.sort}
                            onChange={(event) => setFilters({ sort: event.target.value })}
                        />

                        <TextField
                            label="Min price"
                            type="number"
                            min="0"
                            value={filters.minPrice}
                            onChange={(event) => setFilters({ minPrice: event.target.value })}
                        />

                        <TextField
                            label="Max price"
                            type="number"
                            min="0"
                            value={filters.maxPrice}
                            onChange={(event) => setFilters({ maxPrice: event.target.value })}
                        />

                        <SelectField
                            label="Availability"
                            placeholder="Everything"
                            options={[{ value: "true", label: "In stock only" }]}
                            value={filters.inStock}
                            onChange={(event) => setFilters({ inStock: event.target.value })}
                        />
                    </div>
                </Card>

                <div className={isPlaceholderData ? "opacity-60 transition-opacity" : ""}>
                    <ProductGrid
                        products={data?.items}
                        isPending={isPending}
                        isError={isError}
                        error={error}
                        refetch={refetch}
                    />
                </div>

                <Pagination
                    pagination={data?.pagination}
                    onChange={(page) => setFilters({ page })}
                />
            </Container>
        </UserLayout>
    );
}
