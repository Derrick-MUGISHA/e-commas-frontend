
import { Heart } from "lucide-react";

import Button from "../ui/Button";
import { useWishlist } from "../../hooks/useWishlist";

export default function WishlistButton({ product }) {

    const { has, toggle } = useWishlist();
    const saved = has(product.id);

    return (
        <Button
            variant="ghost"
            aria-pressed={saved}
            onClick={() => toggle(product)}
            className="w-full"
        >
            <Heart
                size={17}
                aria-hidden="true"
                className={saved ? "fill-red-500 text-red-500" : ""}
            />
            {saved ? "Saved to wishlist" : "Save to wishlist"}
        </Button>
    );
}
