
import { ReceiptText } from "lucide-react";

import UserLayout from "../../layout/UserLayout";
import Container from "../../components/ui/Container";
import PageHeader from "../../components/ui/PageHeader";
import PageState from "../../components/ui/PageState";
import Button from "../../components/ui/Button";
import Pagination from "../../components/ui/Pagination";
import { QueryError } from "../../components/ui/QueryState";
import { OrderRowsSkeleton } from "../../components/ui/Skeleton";
import OrderRow from "../../components/orders/OrderRow";
import StatusTabs from "../../components/orders/StatusTabs";
import { useMyOrders } from "../../hooks/useOrders";
import { cleanParams, useQueryParams } from "../../hooks/useQueryParams";

export default function OrdersPage() {

    const [filters, setFilters] = useQueryParams({ status: "", page: "1" });
    const { data, isPending, isError, error, refetch } = useMyOrders(cleanParams(filters));
    const orders = data?.items || [];

    return (
        <UserLayout>
            <Container>
                <PageHeader
                    title="My orders"
                    description="Track, pay for or cancel your orders."
                />

                <StatusTabs value={filters.status} onChange={(status) => setFilters({ status })} />

                {isPending && <OrderRowsSkeleton />}

                {isError && <QueryError error={error} onRetry={refetch} />}

                {data && !orders.length && (
                    <PageState
                        icon={ReceiptText}
                        title="No orders here"
                        description={filters.status ? "No orders with this status." : "When you buy something, it will show up here."}
                    >
                        <Button to="/shop">Start shopping</Button>
                    </PageState>
                )}

                <ul className="space-y-3">
                    {orders.map((order) => <OrderRow key={order.id} order={order} />)}
                </ul>

                <Pagination pagination={data?.pagination} onChange={(page) => setFilters({ page })} />
            </Container>
        </UserLayout>
    );
}
