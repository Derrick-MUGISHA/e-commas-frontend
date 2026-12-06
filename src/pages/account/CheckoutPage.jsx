
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Lock, ShoppingCart } from "lucide-react";

import UserLayout from "../../layout/UserLayout";
import Container from "../../components/ui/Container";
import PageHeader from "../../components/ui/PageHeader";
import PageState from "../../components/ui/PageState";
import Card from "../../components/ui/Card";
import Alert from "../../components/ui/Alert";
import Button from "../../components/ui/Button";
import { ListSkeleton } from "../../components/ui/QueryState";
import AddressFields from "../../components/orders/AddressFields";
import CardFields from "../../components/orders/CardFields";
import { useCart } from "../../hooks/useCart";
import { useBuyNow, useCheckout } from "../../hooks/useOrders";
import { useForm } from "../../hooks/useForm";
import { useLocalStorage } from "../../hooks/useLocalStorage";
import { emptyAddress, emptyCard } from "../../data/orders";
import { formatPrice, getErrorMessage, getFieldErrors } from "../../utils/format";
import { toCardPayload } from "../../utils/payment";

// Pays for the whole cart, or for one product when coming from "Buy now".
export default function CheckoutPage() {

    const navigate = useNavigate();
    const { state } = useLocation();
    const buyNowItem = state?.buyNow;

    const { data: cart, isPending: cartLoading } = useCart();
    const checkout = useCheckout();
    const buyNow = useBuyNow();
    const purchase = buyNowItem ? buyNow : checkout;

    // The last shipping address is remembered on this device and filled in next time.
    const [savedAddress, setSavedAddress] = useLocalStorage("e-commas:shipping-address", null);
    const [remember, setRemember] = useState(true);
    const address = useForm(savedAddress || emptyAddress);
    const card = useForm(emptyCard);
    const errors = getFieldErrors(purchase.error);

    // What is being bought, in the same shape for both modes.
    const lines = buyNowItem
        ? [{
            id: buyNowItem.productId,
            name: buyNowItem.name,
            detail: buyNowItem.variantName,
            quantity: buyNowItem.quantity,
            subtotal: buyNowItem.unitPrice * buyNowItem.quantity
        }]
        : (cart?.items || []).map((item) => ({
            id: item.id,
            name: item.productName,
            detail: item.variant ? [item.variant.color, item.variant.size].filter(Boolean).join(" / ") : "",
            quantity: item.quantity,
            subtotal: item.subtotal
        }));

    const total = lines.reduce((sum, line) => sum + line.subtotal, 0);

    function handleSubmit(event) {
        event.preventDefault();

        const body = {
            shippingAddress: address.values,
            card: toCardPayload(card.values),
            ...(buyNowItem && {
                productId: buyNowItem.productId,
                variantId: buyNowItem.variantId,
                quantity: buyNowItem.quantity
            })
        };

        // Called once the order exists (paid, or kept after a declined card).
        function rememberAddress() {
            setSavedAddress(remember ? address.values : null);
        }

        purchase.mutate(body, {
            onSuccess: (data) => {
                rememberAddress();
                navigate(`/orders/${data.order.id}`, {
                    replace: true,
                    state: { notice: "paid" }
                });
            },
            onError: (error) => {
                // Card declined: the order exists and is kept for a while, so the user can retry there.
                const declined = error.response?.status === 402 && error.response.data?.data?.orderId;
                if (declined) {
                    rememberAddress();
                    navigate(`/orders/${error.response.data.data.orderId}`, {
                        replace: true,
                        state: { notice: "declined", code: error.response.data.code }
                    });
                }
            }
        });
    }

    if (!buyNowItem && cartLoading) {
        return (
            <UserLayout>
                <Container><ListSkeleton label="Loading checkout" /></Container>
            </UserLayout>
        );
    }

    if (!lines.length) {
        return (
            <UserLayout>
                <Container>
                    <PageState
                        icon={ShoppingCart}
                        title="Nothing to check out"
                        description="Your cart is empty. Add a product first."
                    >
                        <Button to="/shop">Start shopping</Button>
                    </PageState>
                </Container>
            </UserLayout>
        );
    }

    return (
        <UserLayout>
            <Container>
                <PageHeader
                    title="Checkout"
                    description="Enter where to send your order and pay in one step."
                />

                <form onSubmit={handleSubmit} noValidate autoComplete="on" className="grid items-start gap-6 lg:grid-cols-[1fr_22rem]">

                    <div className="space-y-6">
                        <Card
                            title="1. Shipping address"
                            description={savedAddress ? "Filled in from your last order. Change anything you need." : undefined}
                        >
                            <AddressFields values={address.values} onChange={address.handleChange} errors={errors} />

                            <label className="mt-4 flex cursor-pointer items-center gap-2 text-sm text-slate-600">
                                <input
                                    type="checkbox"
                                    checked={remember}
                                    onChange={(event) => setRemember(event.target.checked)}
                                    className="size-4 accent-emerald-600"
                                />
                                Remember this address on this device
                            </label>
                        </Card>

                        <Card title="2. Payment">
                            <CardFields
                                values={card.values}
                                setValues={card.setValues}
                                errors={errors}
                                holderName={address.values.fullName}
                            />
                        </Card>
                    </div>

                    {/* Order Summary */}
                    <Card title="Your order" className="lg:sticky lg:top-40">
                        <ul className="space-y-3 text-sm">
                            {lines.map((line) => (
                                <li key={line.id} className="flex justify-between gap-3">
                                    <span className="min-w-0">
                                        <span className="line-clamp-2 font-medium">{line.name}</span>
                                        <span className="text-xs text-slate-500">
                                            {line.detail && `${line.detail} · `}Qty {line.quantity}
                                        </span>
                                    </span>
                                    <span className="shrink-0 tabular-nums">{formatPrice(line.subtotal)}</span>
                                </li>
                            ))}
                        </ul>

                        <div className="mt-4 flex justify-between border-t border-green-100 pt-4">
                            <span className="font-semibold">Total</span>
                            <strong className="text-xl font-extrabold text-emerald-800">{formatPrice(total)}</strong>
                        </div>

                        {purchase.isError && purchase.error.response?.status !== 402 && (
                            <Alert tone="error" className="mt-4">
                                {Object.keys(errors).length
                                    ? "Please check the highlighted fields."
                                    : getErrorMessage(purchase.error)}
                            </Alert>
                        )}

                        <Button type="submit" icon={Lock} loading={purchase.isPending} className="mt-5 w-full">
                            Pay {formatPrice(total)}
                        </Button>
                    </Card>
                </form>
            </Container>
        </UserLayout>
    );
}
