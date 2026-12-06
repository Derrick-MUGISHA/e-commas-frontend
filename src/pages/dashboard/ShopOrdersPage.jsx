
import { ClipboardList, Info } from "lucide-react";

import DashboardLayout from "../../layout/DashboardLayout";
import PageHeader from "../../components/ui/PageHeader";
import PageState from "../../components/ui/PageState";
import Card from "../../components/ui/Card";
import Pagination from "../../components/ui/Pagination";
import { StatusBadge } from "../../components/ui/Badge";
import { QueryError } from "../../components/ui/QueryState";
import { ShopOrdersSkeleton } from "../../components/ui/Skeleton";
import OrderItems from "../../components/orders/OrderItems";
import OrderStatusActions from "../../components/orders/OrderStatusActions";
import StatusTabs from "../../components/orders/StatusTabs";
import { useMyShopOrders } from "../../hooks/useShops";
import { cleanParams, useQueryParams } from "../../hooks/useQueryParams";
import { formatDate, formatPrice, shortId } from "../../utils/format";

// Orders that contain this seller's products. Only the seller's own lines are shown.
export default function ShopOrdersPage() {

    const [filters, setFilters] = useQueryParams({ status: "", page: "1" });
    const { data, isPending, isError, error, refetch } = useMyShopOrders(cleanParams(filters));
    const orders = data?.items || [];

    return (
        <DashboardLayout>
            <PageHeader
                title="Shop orders"
                description="Ship paid orders and mark them delivered when they arrive."
            />

            <StatusTabs value={filters.status} onChange={(status) => setFilters({ status })} />

            {isPending && <ShopOrdersSkeleton />}

            {isError && <QueryError error={error} onRetry={refetch} />}

            {data && !orders.length && (
                <PageState
                    icon={ClipboardList}
                    title="No orders yet"
                    description={filters.status ? "No orders with this status." : "Orders for your products will appear here."}
                />
            )}

            <ul className="space-y-4">
                {orders.map((order) => (
                    <li key={order.id}>
                        <Card
                            title={`Order ${shortId(order.id)}`}
                            description={`${formatDate(order.createdAt)} · Customer ${order.buyer}`}
                            actions={<StatusBadge status={order.status} />}
                        >
                            <div className="grid gap-6 md:grid-cols-[1fr_16rem]">
                                <div>
                                    <OrderItems items={order.items} />

                                    <p className="mt-4 flex justify-between border-t border-green-100 pt-4 text-sm">
                                        <span className="font-semibold">Your share</span>
                                        <strong className="text-emerald-800">{formatPrice(order.shopTotal)}</strong>
                                    </p>
                                </div>

                                <div className="space-y-4 text-sm">
                                    {order.shippingAddress ? (
                                        <address className="not-italic leading-relaxed text-slate-700">
                                            <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-emerald-600">Ship to</span>
                                            <strong className="text-emerald-950">{order.shippingAddress.fullName}</strong><br />
                                            {order.shippingAddress.line1}<br />
                                            {order.shippingAddress.line2 && <>{order.shippingAddress.line2}<br /></>}
                                            {order.shippingAddress.city}, {order.shippingAddress.country}<br />
                                            {order.shippingAddress.phone}
                                        </address>
                                    ) : (
                                        <p className="text-xs text-slate-500">The address appears once the order is paid.</p>
                                    )}

                                    {order.onlyMyItems ? (
                                        <OrderStatusActions order={order} allowed={["SHIPPED", "DELIVERED"]} />
                                    ) : (
                                        <p className="flex gap-2 text-xs text-slate-500">
                                            <Info size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
                                            This order also has items from other shops, so an admin updates its status.
                                        </p>
                                    )}
                                </div>
                            </div>
                        </Card>
                    </li>
                ))}
            </ul>

            <Pagination pagination={data?.pagination} onChange={(page) => setFilters({ page })} />
        </DashboardLayout>
    );
}
