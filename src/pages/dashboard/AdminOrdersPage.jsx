
import { ReceiptText, X } from "lucide-react";

import DashboardLayout from "../../layout/DashboardLayout";
import PageHeader from "../../components/ui/PageHeader";
import PageState from "../../components/ui/PageState";
import Button from "../../components/ui/Button";
import Pagination from "../../components/ui/Pagination";
import { QueryError } from "../../components/ui/QueryState";
import { OrderRowsSkeleton } from "../../components/ui/Skeleton";
import OrderRow from "../../components/orders/OrderRow";
import StatusTabs from "../../components/orders/StatusTabs";
import { useAllOrders } from "../../hooks/useOrders";
import { cleanParams, useQueryParams } from "../../hooks/useQueryParams";

// Every order in the store. Open one to change its status.
export default function AdminOrdersPage() {

    const [filters, setFilters] = useQueryParams({ status: "", userId: "", page: "1" });
    const { data, isPending, isError, error, refetch } = useAllOrders(cleanParams(filters));
    const orders = data?.items || [];

    return (
        <DashboardLayout>
            <PageHeader
                title="All orders"
                description="Open an order to ship, deliver or cancel it."
                actions={filters.userId && (
                    <Button variant="secondary" size="sm" icon={X} onClick={() => setFilters({ userId: "" })}>
                        Showing one customer · Clear
                    </Button>
                )}
            />

            <StatusTabs value={filters.status} onChange={(status) => setFilters({ status })} />

            {isPending && <OrderRowsSkeleton />}

            {isError && <QueryError error={error} onRetry={refetch} />}

            {data && !orders.length && (
                <PageState icon={ReceiptText} title="No orders found" description="Try another status filter." />
            )}

            <ul className="space-y-3">
                {orders.map((order) => <OrderRow key={order.id} order={order} showCustomer />)}
            </ul>

            <Pagination pagination={data?.pagination} onChange={(page) => setFilters({ page })} />
        </DashboardLayout>
    );
}
