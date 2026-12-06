
import { useState } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, Eye, ImageOff, Package, Pencil, Plus, Search, Trash2 } from "lucide-react";

import DashboardLayout from "../../layout/DashboardLayout";
import PageHeader from "../../components/ui/PageHeader";
import PageState from "../../components/ui/PageState";
import Card from "../../components/ui/Card";
import Alert from "../../components/ui/Alert";
import Button from "../../components/ui/Button";
import Pagination from "../../components/ui/Pagination";
import { TextField } from "../../components/ui/FormField";
import { QueryError } from "../../components/ui/QueryState";
import { RowListSkeleton } from "../../components/ui/Skeleton";
import { useMe } from "../../hooks/useAuth";
import { useBrowseProducts } from "../../hooks/useProducts";
import { useDeleteProduct } from "../../hooks/useProductAdmin";
import { cleanParams, useQueryParams } from "../../hooks/useQueryParams";
import { formatPrice, getErrorMessage } from "../../utils/format";

// Sellers see their own shop's products; admins see the whole catalog.
export default function ProductsPage() {

    const { data: user } = useMe();
    const [filters, setFilters] = useQueryParams({ search: "", page: "1" });
    const [text, setText] = useState(filters.search);
    const deleteProduct = useDeleteProduct();

    const shopId = user.role === "SELLER" ? user.shop?.id : undefined;
    const { data, isPending, isError, error, refetch } = useBrowseProducts(
        { ...cleanParams(filters), shopId, limit: 10 },
        { enabled: user.role === "ADMIN" || Boolean(shopId) }
    );
    const products = data?.items || [];

    function handleSearch(event) {
        event.preventDefault();
        setFilters({ search: text.trim() });
    }

    function handleDelete(product) {
        if (window.confirm(`Delete "${product.name}"? This cannot be undone.`)) {
            deleteProduct.mutate(product.id);
        }
    }

    return (
        <DashboardLayout>
            <PageHeader
                title="Products"
                description={user.role === "ADMIN" ? "Every product in the store." : "Products in your shop."}
                actions={<Button to="/dashboard/products/new" icon={Plus}>Add product</Button>}
            />

            <form onSubmit={handleSearch} className="mb-6 flex items-end gap-2">
                <TextField
                    aria-label="Search products"
                    type="search"
                    placeholder="Search by name, brand or category"
                    value={text}
                    onChange={(event) => setText(event.target.value)}
                    className="flex-1"
                />
                <Button type="submit" variant="secondary" icon={Search}>Search</Button>
            </form>

            {deleteProduct.isError && (
                <Alert tone="error" className="mb-4">{getErrorMessage(deleteProduct.error)}</Alert>
            )}

            {isPending && <RowListSkeleton label="Loading products" thumbnail actions={3} />}

            {isError && <QueryError error={error} onRetry={refetch} />}

            {data && !products.length && (
                <PageState
                    icon={Package}
                    title="No products yet"
                    description={filters.search ? "Nothing matches your search." : "Add your first product to start selling."}
                >
                    <Button to="/dashboard/products/new" icon={Plus}>Add product</Button>
                </PageState>
            )}

            {products.length > 0 && (
                <Card className="p-0!">
                    <ul className="divide-y divide-green-100">
                        {products.map((product) => {
                            const stock = product.variants?.length
                                ? product.variants.reduce((sum, variant) => sum + variant.stock, 0)
                                : product.stock;

                            return (
                                <li key={product.id} className="flex flex-wrap items-center gap-4 p-4 sm:px-6">
                                    <span className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-green-50 text-emerald-600/50">
                                        {product.thumbnail
                                            ? <img src={product.thumbnail} alt="" className="size-full object-cover" />
                                            : <ImageOff size={20} aria-hidden="true" />}
                                    </span>

                                    <div className="min-w-0 flex-1">
                                        <Link to={`/dashboard/products/${product.id}/edit`} className="font-semibold hover:text-emerald-700 hover:underline">
                                            {product.name}
                                        </Link>

                                        <p className="mt-0.5 text-xs text-slate-500">
                                            {product.category?.name}
                                            {user.role === "ADMIN" && ` · ${product.shop?.name || "Platform"}`}
                                            {" · "}{stock > 0 ? `${stock} in stock` : "Out of stock"}
                                        </p>

                                        {!product.galleryComplete && (
                                            <p className="mt-1 flex items-center gap-1 text-xs font-medium text-amber-700">
                                                <AlertTriangle size={13} aria-hidden="true" />
                                                Needs at least 4 photos ({product.imageCount} so far)
                                            </p>
                                        )}
                                    </div>

                                    <strong className="tabular-nums text-emerald-800">{formatPrice(product.price)}</strong>

                                    <div className="flex gap-1">
                                        <Button to={`/products/${product.id}`} variant="ghost" size="sm" icon={Eye} aria-label="View in store" />
                                        <Button to={`/dashboard/products/${product.id}/edit`} variant="ghost" size="sm" icon={Pencil} aria-label="Edit" />
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            icon={Trash2}
                                            aria-label="Delete"
                                            disabled={deleteProduct.isPending}
                                            onClick={() => handleDelete(product)}
                                            className="text-red-600 hover:bg-red-50"
                                        />
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                </Card>
            )}

            <Pagination pagination={data?.pagination} onChange={(page) => setFilters({ page })} />
        </DashboardLayout>
    );
}
