
import { useNavigate } from "react-router-dom";
import { Heart, LayoutDashboard, LogOut, ReceiptText, Settings, ShoppingCart, Store } from "lucide-react";

import UserLayout from "../../layout/UserLayout";
import Container from "../../components/ui/Container";
import PageHeader from "../../components/ui/PageHeader";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Badge, { StatusBadge } from "../../components/ui/Badge";
import { useLogout, useMe } from "../../hooks/useAuth";
import { roles } from "../../data/dashboard";
import { formatDay } from "../../utils/format";

export default function AccountPage() {

    const navigate = useNavigate();
    const { data: user } = useMe();
    const logout = useLogout();

    const roleLabel = roles.find((role) => role.value === user.role)?.label;
    const canOpenShop = user.role === "USER";
    const hasDashboard = ["SELLER", "ADMIN"].includes(user.role);

    // Leave the protected page first; the sign-out request finishes in the background.
    function handleLogout() {
        navigate("/", { replace: true });
        logout.mutate();
    }

    return (
        <UserLayout>
            <Container>
                <PageHeader
                    title="My account"
                    description={user.email}
                    actions={
                        <Button variant="secondary" icon={LogOut} loading={logout.isPending} onClick={handleLogout}>
                            Log out
                        </Button>
                    }
                />

                <div className="max-w-3xl">

                    {/* Profile */}
                    <Card title="Profile">
                        <dl className="grid gap-4 text-sm sm:grid-cols-2">
                            <div>
                                <dt className="text-xs font-semibold uppercase tracking-wide text-emerald-600">Email</dt>
                                <dd className="mt-1 break-all font-medium">{user.email}</dd>
                            </div>
                            <div>
                                <dt className="text-xs font-semibold uppercase tracking-wide text-emerald-600">Account type</dt>
                                <dd className="mt-1"><Badge>{roleLabel}</Badge></dd>
                            </div>
                            <div>
                                <dt className="text-xs font-semibold uppercase tracking-wide text-emerald-600">Member since</dt>
                                <dd className="mt-1 font-medium">{formatDay(user.createdAt)}</dd>
                            </div>
                            {user.shop && (
                                <div>
                                    <dt className="text-xs font-semibold uppercase tracking-wide text-emerald-600">My shop</dt>
                                    <dd className="mt-1 flex items-center gap-2 font-medium">
                                        {user.shop.name} <StatusBadge status={user.shop.status} />
                                    </dd>
                                </div>
                            )}
                        </dl>

                        {/* Shortcuts */}
                        <div className="mt-6 flex flex-wrap gap-2 border-t border-green-100 pt-5">
                            {user.role !== "ADMIN" && (
                                <>
                                    <Button to="/orders" variant="secondary" size="sm" icon={ReceiptText}>My orders</Button>
                                    <Button to="/cart" variant="secondary" size="sm" icon={ShoppingCart}>My cart</Button>
                                </>
                            )}
                            {hasDashboard && (
                                <Button to="/dashboard" variant="secondary" size="sm" icon={LayoutDashboard}>Dashboard</Button>
                            )}
                            <Button to="/wishlist" variant="secondary" size="sm" icon={Heart}>Wishlist</Button>
                            <Button to="/settings" variant="secondary" size="sm" icon={Settings}>Password & devices</Button>
                            {canOpenShop && (
                                <Button to="/open-shop" size="sm" icon={Store}>Open a shop</Button>
                            )}
                        </div>
                    </Card>
                </div>
            </Container>
        </UserLayout>
    );
}
