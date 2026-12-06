
import { useState } from "react";
import { useParams } from "react-router-dom";
import { ArrowLeft, Ban, CheckCircle2, ReceiptText, UserX } from "lucide-react";

import DashboardLayout from "../../layout/DashboardLayout";
import PageHeader from "../../components/ui/PageHeader";
import PageState from "../../components/ui/PageState";
import Card from "../../components/ui/Card";
import Alert from "../../components/ui/Alert";
import Button from "../../components/ui/Button";
import Badge, { StatusBadge } from "../../components/ui/Badge";
import { SelectField } from "../../components/ui/FormField";
import { QueryError } from "../../components/ui/QueryState";
import { UserDetailSkeleton } from "../../components/ui/Skeleton";
import OrderRow from "../../components/orders/OrderRow";
import { useMe } from "../../hooks/useAuth";
import { useUpdateUserRole, useUser } from "../../hooks/useUsers";
import { useSetShopStatus } from "../../hooks/useShops";
import { roles } from "../../data/dashboard";
import { formatDay, getErrorMessage } from "../../utils/format";

export default function UserPage() {

    const { id } = useParams();
    const { data: me } = useMe();
    const { data: user, isPending, isError, error, refetch } = useUser(id);
    const missing = [400, 404].includes(error?.response?.status);

    return (
        <DashboardLayout>
            <Button to="/dashboard/users" variant="secondary" icon={ArrowLeft} className="mb-6">
                All users
            </Button>

            {isPending && <UserDetailSkeleton />}

            {missing && <PageState icon={UserX} title="User not found" />}

            {isError && !missing && <QueryError error={error} onRetry={refetch} />}

            {user && (
                <>
                    <PageHeader
                        title={user.email}
                        description={`Joined ${formatDay(user.createdAt)} · ${user.orderCount} orders`}
                        actions={!user.emailVerified && <Badge tone="amber">Email not verified</Badge>}
                    />

                    <div className="grid items-start gap-6 lg:grid-cols-2">
                        <Card title="Role" description="Changes apply immediately.">
                            {user.id === me.id ? (
                                <p className="text-sm text-slate-500">You can't change your own role.</p>
                            ) : (
                                <RoleForm key={user.role} user={user} />
                            )}
                        </Card>

                        {user.shop && (
                            <Card
                                title="Shop"
                                description="A suspended shop and its products are hidden from the store."
                                actions={<StatusBadge status={user.shop.status} />}
                            >
                                <ShopStatus shop={user.shop} />
                            </Card>
                        )}

                        <Card
                            title="Latest orders"
                            className="lg:col-span-2"
                            actions={user.orderCount > 0 && (
                                <Button to={`/dashboard/orders?userId=${user.id}`} variant="secondary" size="sm" icon={ReceiptText}>
                                    All their orders
                                </Button>
                            )}
                        >
                            {user.orders?.length ? (
                                <ul className="space-y-3">
                                    {user.orders.map((order) => <OrderRow key={order.id} order={order} />)}
                                </ul>
                            ) : (
                                <p className="text-sm text-slate-500">No orders yet.</p>
                            )}
                        </Card>
                    </div>
                </>
            )}
        </DashboardLayout>
    );
}


function RoleForm({ user }) {

    const [role, setRole] = useState(user.role);
    const updateRole = useUpdateUserRole();

    function handleSubmit(event) {
        event.preventDefault();
        updateRole.mutate({ id: user.id, role });
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-3">
            <SelectField
                label="Account type"
                options={roles}
                value={role}
                onChange={(event) => setRole(event.target.value)}
                hint={user.shop ? "Shop owners must stay sellers. Suspend the shop instead." : undefined}
            />

            {updateRole.isError && <Alert tone="error">{getErrorMessage(updateRole.error)}</Alert>}
            {updateRole.isSuccess && <Alert tone="success">Role updated.</Alert>}

            <Button type="submit" size="sm" loading={updateRole.isPending} disabled={role === user.role}>
                Save role
            </Button>
        </form>
    );
}


function ShopStatus({ shop }) {

    const setStatus = useSetShopStatus();
    const suspended = shop.status === "SUSPENDED";

    function handleClick() {
        const message = suspended
            ? `Reactivate "${shop.name}"? Its products will be visible again.`
            : `Suspend "${shop.name}"? Its products will be hidden and can't be bought.`;

        if (window.confirm(message)) {
            setStatus.mutate({ id: shop.id, status: suspended ? "ACTIVE" : "SUSPENDED" });
        }
    }

    return (
        <div className="space-y-3">
            <p className="text-sm font-semibold">{shop.name}</p>

            {setStatus.isError && <Alert tone="error">{getErrorMessage(setStatus.error)}</Alert>}

            <Button
                variant={suspended ? "primary" : "danger"}
                size="sm"
                icon={suspended ? CheckCircle2 : Ban}
                loading={setStatus.isPending}
                onClick={handleClick}
            >
                {suspended ? "Reactivate shop" : "Suspend shop"}
            </Button>
        </div>
    );
}
