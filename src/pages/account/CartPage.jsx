
import { ArrowRight, ShoppingCart, Trash2 } from "lucide-react";

import UserLayout from "../../layout/UserLayout";
import Container from "../../components/ui/Container";
import PageHeader from "../../components/ui/PageHeader";
import PageState from "../../components/ui/PageState";
import Card from "../../components/ui/Card";
import Alert from "../../components/ui/Alert";
import Button from "../../components/ui/Button";
import { QueryError } from "../../components/ui/QueryState";
import { CartSkeleton } from "../../components/ui/Skeleton";
import CartItem from "../../components/cart/CartItem";
import { useCart, useClearCart, useRemoveCartItem, useUpdateCartItem } from "../../hooks/useCart";
import { formatPrice, getErrorMessage } from "../../utils/format";

export default function CartPage() {

    const { data: cart, isPending, isError, error, refetch } = useCart();
    const updateItem = useUpdateCartItem();
    const removeItem = useRemoveCartItem();
    const clearCart = useClearCart();

    const busy = updateItem.isPending || removeItem.isPending || clearCart.isPending;
    const actionError = updateItem.error || removeItem.error || clearCart.error;
    const items = cart?.items || [];
    const blocked = items.some((item) => !item.inStock);

    function handleClear() {
        if (window.confirm("Remove every item from your cart?")) clearCart.mutate();
    }

    return (
        <UserLayout>
            <Container>
                <PageHeader
                    title="Your cart"
                    description={cart && `${cart.itemCount} ${cart.itemCount === 1 ? "item" : "items"}`}
                    actions={items.length > 0 && (
                        <Button variant="danger" size="sm" icon={Trash2} disabled={busy} onClick={handleClear}>
                            Clear cart
                        </Button>
                    )}
                />

                {isPending && <CartSkeleton />}

                {isError && <QueryError error={error} onRetry={refetch} />}

                {cart && !items.length && (
                    <PageState
                        icon={ShoppingCart}
                        title="Your cart is empty"
                        description="Find something you like and add it to your cart."
                    >
                        <Button to="/shop">Start shopping</Button>
                    </PageState>
                )}

                {items.length > 0 && (
                    <div className="grid items-start gap-6 lg:grid-cols-[1fr_22rem]">

                        {/* Items */}
                        <Card>
                            {actionError && (
                                <Alert tone="error" className="mb-5">{getErrorMessage(actionError)}</Alert>
                            )}

                            <ul className="divide-y divide-green-100">
                                {items.map((item) => (
                                    <CartItem
                                        key={item.id}
                                        item={item}
                                        busy={busy}
                                        onQuantityChange={(quantity) => updateItem.mutate({ itemId: item.id, quantity })}
                                        onRemove={() => removeItem.mutate(item.id)}
                                    />
                                ))}
                            </ul>
                        </Card>

                        {/* Summary */}
                        <Card title="Order summary" className="lg:sticky lg:top-40">
                            <dl className="space-y-3 text-sm">
                                <div className="flex justify-between">
                                    <dt className="text-slate-600">Items</dt>
                                    <dd className="font-semibold">{cart.itemCount}</dd>
                                </div>

                                <div className="flex justify-between border-t border-green-100 pt-3">
                                    <dt className="font-semibold">Total</dt>
                                    <dd className="text-xl font-extrabold text-emerald-800">{formatPrice(cart.total)}</dd>
                                </div>
                            </dl>

                            <Button
                                to={blocked ? undefined : "/checkout"}
                                disabled={blocked}
                                className="mt-5 w-full"
                            >
                                Checkout
                                <ArrowRight size={17} aria-hidden="true" />
                            </Button>

                            {blocked && (
                                <p className="mt-3 text-xs text-amber-700">
                                    Fix the items marked above before checking out.
                                </p>
                            )}
                        </Card>
                    </div>
                )}
            </Container>
        </UserLayout>
    );
}
