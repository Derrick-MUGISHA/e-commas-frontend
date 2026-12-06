
import { Heart, Trash2 } from "lucide-react";

import UserLayout from "../layout/UserLayout";
import Container from "../components/ui/Container";
import PageHeader from "../components/ui/PageHeader";
import PageState from "../components/ui/PageState";
import Button from "../components/ui/Button";
import ProductCard from "../components/products/ProductCard";
import { useWishlist } from "../hooks/useWishlist";

export default function WishlistPage() {

    const { items, remove } = useWishlist();

    return (
        <UserLayout>
            <Container>
                <PageHeader
                    title="Wishlist"
                    description={`${items.length} saved ${items.length === 1 ? "product" : "products"} · saved on this device`}
                />

                {!items.length && (
                    <PageState
                        icon={Heart}
                        title="Your wishlist is empty"
                        description="Tap the heart on a product to save it for later."
                    >
                        <Button to="/shop">Browse products</Button>
                    </PageState>
                )}

                <ul className="grid gap-4 min-[380px]:grid-cols-2 sm:grid-cols-3 md:gap-5 lg:grid-cols-4">
                    {items.map((product) => (
                        <li key={product.id} className="flex min-w-0 flex-col gap-2">
                            <ProductCard product={product} />

                            <Button
                                variant="ghost"
                                size="sm"
                                icon={Trash2}
                                onClick={() => remove(product.id)}
                                className="text-red-600 hover:bg-red-50"
                            >
                                Remove
                            </Button>
                        </li>
                    ))}
                </ul>
            </Container>
        </UserLayout>
    );
}
