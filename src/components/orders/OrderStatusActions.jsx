
import Alert from "../ui/Alert";
import Button from "../ui/Button";
import { useUpdateOrderStatus } from "../../hooks/useOrders";
import { nextStatuses, statusActions } from "../../data/orders";
import { getErrorMessage } from "../../utils/format";

// Buttons that move an order forward. Sellers may only ship and deliver.
export default function OrderStatusActions({ order, allowed = ["SHIPPED", "DELIVERED", "CANCELLED"] }) {

    const updateStatus = useUpdateOrderStatus();
    const options = (nextStatuses[order.status] || []).filter((status) => allowed.includes(status));

    if (!options.length) return null;

    function handleClick(status) {
        if (status === "CANCELLED" && !window.confirm("Cancel this order? Stock is restored and a paid order is refunded.")) {
            return;
        }
        updateStatus.mutate({ id: order.id, status });
    }

    return (
        <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
                {options.map((status) => (
                    <Button
                        key={status}
                        size="sm"
                        variant={status === "CANCELLED" ? "danger" : "primary"}
                        loading={updateStatus.isPending && updateStatus.variables?.status === status}
                        disabled={updateStatus.isPending}
                        onClick={() => handleClick(status)}
                    >
                        {statusActions[status]}
                    </Button>
                ))}
            </div>

            {updateStatus.isError && (
                <Alert tone="error">{getErrorMessage(updateStatus.error)}</Alert>
            )}
        </div>
    );
}
