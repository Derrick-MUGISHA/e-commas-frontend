
import { CreditCard } from "lucide-react";

import CardFields from "./CardFields";
import Alert from "../ui/Alert";
import Button from "../ui/Button";
import { usePayOrder } from "../../hooks/useOrders";
import { useForm } from "../../hooks/useForm";
import { declineMessages, emptyCard } from "../../data/orders";
import { formatPrice, getErrorMessage, getFieldErrors } from "../../utils/format";
import { toCardPayload } from "../../utils/payment";

// Pay (or retry paying) for an order that is still awaiting payment.
export default function PayOrderForm({ order }) {

    const pay = usePayOrder();
    const card = useForm(emptyCard);
    const errors = getFieldErrors(pay.error);
    const declineCode = pay.error?.response?.status === 402 && pay.error.response.data?.code;

    function handleSubmit(event) {
        event.preventDefault();
        pay.mutate({ id: order.id, card: toCardPayload(card.values) });
    }

    return (
        <form onSubmit={handleSubmit} noValidate autoComplete="on" className="space-y-4">
            {declineCode && (
                <Alert tone="error" title="Payment failed">
                    {declineMessages[declineCode] || "Your card was declined."} Try another card.
                </Alert>
            )}

            {pay.isError && !declineCode && !Object.keys(errors).length && (
                <Alert tone="error">{getErrorMessage(pay.error)}</Alert>
            )}

            <CardFields
                values={card.values}
                setValues={card.setValues}
                errors={errors}
                holderName={order.shippingAddress?.fullName}
            />

            <Button type="submit" icon={CreditCard} loading={pay.isPending} className="w-full sm:w-auto">
                Pay {formatPrice(order.total)}
            </Button>
        </form>
    );
}
