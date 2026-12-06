

import DashboardLayout from "../../layout/DashboardLayout";
import PageHeader from "../../components/ui/PageHeader";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { StatusBadge } from "../../components/ui/Badge";
import { QueryError } from "../../components/ui/QueryState";
import { DashboardSkeleton } from "../../components/ui/Skeleton";
import StatCard from "../../components/dashboard/StatCard";
import ShopForm from "../../components/shops/ShopForm";
import { useMe } from "../../hooks/useAuth";
import { useMyShop, useUpdateMyShop } from "../../hooks/useShops";
import { useAllOrders } from "../../hooks/useOrders";
import { useUsers } from "../../hooks/useUsers";
import { useCategories } from "../../hooks/useCategories";
import { formatPrice } from "../../utils/format";

export default function DashboardPage() {

    const { data: user } = useMe();

    return (
        <DashboardLayout>
            {user.role === "ADMIN" ? <AdminOverview /> : <SellerOverview />}
        </DashboardLayout>
    );
}


// Seller: sales figures for their shop, and its details.
function SellerOverview() {

    const { data, isPending, isError, error, refetch } = useMyShop();
    const updateShop = useUpdateMyShop();

    if (isPending) return <DashboardSkeleton />;
    if (isError) return <QueryError error={error} onRetry={refetch} />;

    const { shop, stats } = data;

    return (
        <>
            <PageHeader
                title={shop.name}
                description="How your shop is doing."
                actions={
                    <>
                        <StatusBadge status={shop.status} />
                        <Button to={`/shops/${shop.slug}`} variant="secondary" size="sm">View my shop</Button>
                    </>
                }
            />

            <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard label="Revenue" value={formatPrice(stats.revenue)} />
                <StatCard label="Orders sold" value={stats.ordersSold} to="/dashboard/shop-orders" />
                <StatCard label="Products" value={stats.productCount} to="/dashboard/products" />
                <StatCard label="Out of stock" value={stats.outOfStockProducts} to="/dashboard/products" />
            </div>

            <Card title="Shop details" description="Shown to customers on your shop page.">
                <ShopForm
                    key={shop.id}
                    shop={shop}
                    mutation={updateShop}
                    submitLabel="Save changes"
                />
            </Card>
        </>
    );
}


// Admin: quick counts that link to each management page.
function AdminOverview() {

    const users = useUsers({ limit: 1 });
    const orders = useAllOrders({ limit: 1 });
    const toShip = useAllOrders({ status: "PAID", limit: 1 });
    const { data: categories, isPending: categoriesLoading } = useCategories();

    return (
        <>
            <PageHeader title="Admin overview" description="Everything happening in the marketplace." />

            <div className="grid gap-4 sm:grid-cols-2">
                <StatCard label="Users" value={users.data?.pagination.total} loading={users.isPending} to="/dashboard/users" />
                <StatCard label="Orders" value={orders.data?.pagination.total} loading={orders.isPending} to="/dashboard/orders" />
                <StatCard label="Paid, waiting to ship" value={toShip.data?.pagination.total} loading={toShip.isPending} to="/dashboard/orders?status=PAID" />
                <StatCard label="Categories" value={categories?.length} loading={categoriesLoading} to="/dashboard/categories" />
            </div>
        </>
    );
}
