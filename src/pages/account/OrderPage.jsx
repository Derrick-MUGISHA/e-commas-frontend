
import { useLocation, useParams } from "react-router-dom";
import { ArrowLeft, PackageOpen, XCircle } from "lucide-react";

import UserLayout from "../../layout/UserLayout";
import Container from "../../components/ui/Container";
import PageHeader from "../../components/ui/PageHeader";
import PageState from "../../components/ui/PageState";
import Card from "../../components/ui/Card";
import Alert from "../../components/ui/Alert";
import Button from "../../components/ui/Button";
import { StatusBadge } from "../../components/ui/Badge";
import { QueryError } from "../../components/ui/QueryState";
import { OrderDetailSkeleton } from "../../components/ui/Skeleton";
import OrderItems from "../../components/orders/OrderItems";
import OrderStatusActions from "../../components/orders/OrderStatusActions";
import PayOrderForm from "../../components/orders/PayOrderForm";
import { useMe } from "../../hooks/useAuth";
import { useCancelOrder, useOrder } from "../../hooks/useOrders";
import { declineMessages, nextStatuses } from "../../data/orders";
import { formatDate, formatPrice, getErrorMessage, shortId } from "../../utils/format";

export default function OrderPage() {

    const { id } = useParams();
    const { data: user } = useMe();
    const { data: order, isPending, isError, error, refetch } = useOrder(id);
    const missing = [400, 404].includes(error?.response?.status);

    return (
        <UserLayout>
            <Container>
                <Button
                    to={user.role === "ADMIN" ? "/dashboard/orders" : "/orders"}
                    variant="secondary"
                    icon={ArrowLeft}
                    className="mb-6"
                >
                    Back to orders
                </Button>

                {isPending && <OrderDetailSkeleton />}

                {missing && (
                    <PageState icon={PackageOpen} title="Order not found" description="This order doesn't exist or isn't yours.">
                        <Button to="/orders">My orders</Button>
                    </PageState>
                )}

                {isError && !missing && <QueryError error={error} onRetry={refetch} />}

                {order && <OrderDetails key={order.id} order={order} user={user} />}
            </Container>
        </UserLayout>
    );
}


// Shown once the order has loaded.
function OrderDetails({ order, user }) {

    const { state } = useLocation();
    const cancel = useCancelOrder();

    const isOwner = order.userId === user.id;
    const isAdmin = user.role === "ADMIN";
    const canCancel = isOwner && ["PENDING", "PAID"].includes(order.status);
    const canManage = isAdmin && Boolean(nextStatuses[order.status]);

    function handleCancel() {
        const message = order.status === "PAID"
            ? "Cancel this order? Your payment will be refunded."
            : "Cancel this order?";
        if (window.confirm(message)) cancel.mutate(order.id);
    }

    return (
        <>
            <PageHeader
                title={`Order ${shortId(order.id)}`}
                description={`Placed ${formatDate(order.createdAt)}${order.user?.email && !isOwner ? ` by ${order.user.email}` : ""}`}
                actions={<StatusBadge status={order.status} />}
            />

            {/* Result of the checkout that brought the user here */}
            {state?.notice === "paid" && order.status === "PAID" && (
                <Alert tone="success" title="Payment successful" className="mb-6">
                    Thank you! Your order is confirmed and will ship soon.
                </Alert>
            )}

            {state?.notice === "declined" && order.status === "PENDING" && (
                <Alert tone="error" title="Payment failed" className="mb-6">
                    {declineMessages[state.code] || "Your card was declined."}{" "}
                    Your items are reserved until {formatDate(order.expiresAt)}. Try another card below.
                </Alert>
            )}

            <div className="grid items-start gap-6 lg:grid-cols-[1fr_22rem]">
                <div className="space-y-6">

                    {/* Pay */}
                    {isOwner && order.status === "PENDING" && (
                        <Card
                            title="Complete your payment"
                            description={order.expiresAt && `Pay before ${formatDate(order.expiresAt)} or the order is cancelled automatically.`}
                        >
                            <PayOrderForm order={order} />
                        </Card>
                    )}

                    <Card title="Items">
                        <OrderItems items={order.items} />

                        <div className="mt-5 flex justify-between border-t border-green-100 pt-4">
                            <span className="font-semibold">Total</span>
                            <strong className="text-xl font-extrabold text-emerald-800">{formatPrice(order.total)}</strong>
                        </div>
                    </Card>

                    {/* Payments */}
                    {order.payments?.length > 0 && (
                        <Card title="Payments">
                            <ul className="divide-y divide-green-100 text-sm">
                                {order.payments.map((payment) => (
                                    <li key={payment.reference} className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                                        <span>
                                            <span className="font-semibold">
                                                {payment.cardBrand} •••• {payment.cardLast4}
                                            </span>
                                            <span className="block text-xs text-slate-500">
                                                {formatDate(payment.createdAt)}
                                                {payment.failureCode && ` · ${declineMessages[payment.failureCode] || payment.failureCode}`}
                                            </span>
                                        </span>
                                        <StatusBadge status={payment.status} />
                                    </li>
                                ))}
                            </ul>
                        </Card>
                    )}
                </div>

                <div className="space-y-6 lg:sticky lg:top-40">
                    {/* Shipping Address */}
                    {order.shippingAddress && (
                        <Card title="Shipping to">
                            <address className="text-sm not-italic leading-relaxed text-slate-700">
                                <strong className="text-emerald-950">{order.shippingAddress.fullName}</strong><br />
                                {order.shippingAddress.line1}<br />
                                {order.shippingAddress.line2 && <>{order.shippingAddress.line2}<br /></>}
                                {[order.shippingAddress.city, order.shippingAddress.state, order.shippingAddress.postalCode].filter(Boolean).join(", ")}<br />
                                {order.shippingAddress.country}<br />
                                {order.shippingAddress.phone}
                            </address>
                        </Card>
                    )}

                    {/* Manage */}
                    {(canCancel || canManage) && (
                        <Card title="Manage order">
                            <div className="space-y-3">
                                {canManage && <OrderStatusActions order={order} />}

                                {canCancel && (
                                    <Button
                                        variant="danger"
                                        icon={XCircle}
                                        loading={cancel.isPending}
                                        onClick={handleCancel}
                                        className="w-full"
                                    >
                                        Cancel order
                                    </Button>
                                )}

                                {cancel.isSuccess && (
                                    <Alert tone="success">
                                        {cancel.data.refunded ? "Order cancelled and your payment refunded." : "Order cancelled."}
                                    </Alert>
                                )}

                                {cancel.isError && <Alert tone="error">{getErrorMessage(cancel.error)}</Alert>}
                            </div>
                        </Card>
                    )}
                </div>
            </div>
        </>
    );
}
