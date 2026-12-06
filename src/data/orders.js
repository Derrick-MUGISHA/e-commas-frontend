export const orderStatuses = [
    { value: "PENDING", label: "Awaiting payment" },
    { value: "PAID", label: "Paid" },
    { value: "SHIPPED", label: "Shipped" },
    { value: "DELIVERED", label: "Delivered" },
    { value: "CANCELLED", label: "Cancelled" }
];

// Manual status changes the API allows. PENDING -> PAID only happens by paying.
export const nextStatuses = {
    PENDING: ["CANCELLED"],
    PAID: ["SHIPPED", "CANCELLED"],
    SHIPPED: ["DELIVERED"]
};

export const statusActions = {
    SHIPPED: "Mark as shipped",
    DELIVERED: "Mark as delivered",
    CANCELLED: "Cancel order"
};

// Friendly text for the dummy payment gateway's decline codes.
export const declineMessages = {
    card_declined: "Your card was declined.",
    insufficient_funds: "Your card has insufficient funds.",
    expired_card: "Your card has expired.",
    incorrect_cvc: "The security code (CVC) is incorrect."
};

export const testCards = [
    { number: "4242 4242 4242 4242", result: "Payment succeeds" },
    { number: "4000 0000 0000 0002", result: "Card declined" },
    { number: "4000 0000 0000 9995", result: "Insufficient funds" }
];

export const emptyAddress = {
    fullName: "",
    phone: "",
    line1: "",
    line2: "",
    city: "",
    state: "",
    postalCode: "",
    country: "Rwanda"
};

export const emptyCard = {
    number: "",
    expMonth: "",
    expYear: "",
    cvc: "",
    holderName: ""
};
