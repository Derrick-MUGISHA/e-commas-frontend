
import { useLocation, useNavigate } from "react-router-dom";
import { ShoppingCart, Zap } from "lucide-react";

import WishlistButton from "./WishlistButton";
import Alert from "../ui/Alert";
import Button from "../ui/Button";
import { useMe } from "../../hooks/useAuth";
import { useAddToCart } from "../../hooks/useCart";
import { getErrorMessage, variantLabel } from "../../utils/format";

// "Add to cart" and "Buy now" for the product page.
export default function PurchaseActions({ product, variant, quantity, available }) {

    const navigate = useNavigate();
    const location = useLocation();
    const { data: user } = useMe();
    const addToCart = useAddToCart();

    const isAdmin = user?.role === "ADMIN";
    const ownsProduct = Boolean(user?.shop?.id) && user.shop.id === product.shop?.id;
    const canBuy = available && !isAdmin && !ownsProduct;

    // Guests are sent to log in first, then come back here.
    function requireLogin() {
        if (user) return true;
        navigate("/login", { state: { from: location } });
        return false;
    }

    function handleAddToCart() {
        if (!requireLogin()) return;

        addToCart.mutate({
            productId: product.id,
            variantId: variant?.id,
            quantity
        });
    }

    function handleBuyNow() {
        if (!requireLogin()) return;

        navigate("/checkout", {
            state: {
                buyNow: {
                    productId: product.id,
                    variantId: variant?.id,
                    quantity,
                    name: product.name,
                    variantName: variant ? variantLabel(variant) : "",
                    thumbnail: variant?.thumbnail || product.thumbnail,
                    unitPrice: variant?.price ?? product.price
                }
            }
        });
    }

    return (
        <div className="mt-4 space-y-3">
            <div className="grid gap-3 sm:grid-cols-2">
                <Button
                    variant="secondary"
                    icon={ShoppingCart}
                    loading={addToCart.isPending}
                    disabled={!canBuy}
                    onClick={handleAddToCart}
                >
                    Add to cart
                </Button>

                <Button
                    icon={Zap}
                    disabled={!canBuy}
                    onClick={handleBuyNow}
                >
                    Buy now
                </Button>
            </div>

            <WishlistButton product={product} />

            {isAdmin && (
                <p className="text-xs text-slate-500">Admin accounts can't place orders.</p>
            )}

            {ownsProduct && (
                <p className="text-xs text-slate-500">This product is from your own shop.</p>
            )}

            {addToCart.isSuccess && (
                <Alert tone="success">
                    Added to your cart.{" "}
                    <button
                        type="button"
                        onClick={() => navigate("/cart")}
                        className="cursor-pointer font-semibold underline"
                    >
                        View cart
                    </button>
                </Alert>
            )}

            {addToCart.isError && (
                <Alert tone="error">{getErrorMessage(addToCart.error)}</Alert>
            )}
        </div>
    );
}
