
import { useNavigate } from "react-router-dom";
import { Store } from "lucide-react";

import AuthCard from "../../components/auth/AuthCard";
import ShopForm from "../../components/shops/ShopForm";
import { useOpenShop } from "../../hooks/useShops";

// A customer opens a shop and becomes a seller.
export default function OpenShopPage() {

    const navigate = useNavigate();
    const openShop = useOpenShop();

    return (
        <AuthCard
            icon={Store}
            title="Open your shop"
            description="Start selling on E-Commas. Your account becomes a seller account and you can add products right away."
        >
            <ShopForm
                mutation={openShop}
                submitLabel="Open shop"
                onSuccess={() => navigate("/dashboard", { replace: true })}
            />
        </AuthCard>
    );
}
