
import { CreditCard, Wand2 } from "lucide-react";

import Button from "../ui/Button";
import { TextField } from "../ui/FormField";
import { testCards } from "../../data/orders";
import { formatCardNumber, testCard } from "../../utils/payment";

// Card inputs for the test payment gateway.
// The autocomplete names (cc-number, cc-exp-month...) let the browser fill in a saved card.
export default function CardFields({ values, setValues, errors = {}, holderName }) {

    // Functional update: browser autofill fires several changes before React re-renders.
    function handleChange(event) {
        const { name, value } = event.target;
        setValues((previous) => ({ ...previous, [name]: name === "number" ? formatCardNumber(value) : value }));
    }

    return (
        <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-4">
                <TextField
                    label="Card number"
                    name="number"
                    inputMode="numeric"
                    autoComplete="cc-number"
                    placeholder="4242 4242 4242 4242"
                    required
                    value={values.number}
                    onChange={handleChange}
                    error={errors["card.number"]}
                    className="sm:col-span-4"
                />

                <TextField
                    label="Name on card (optional)"
                    name="holderName"
                    autoComplete="cc-name"
                    value={values.holderName}
                    onChange={handleChange}
                    error={errors["card.holderName"]}
                    className="sm:col-span-4"
                />

                <TextField
                    label="Expiry month"
                    name="expMonth"
                    inputMode="numeric"
                    autoComplete="cc-exp-month"
                    placeholder="MM"
                    maxLength={2}
                    required
                    value={values.expMonth}
                    onChange={handleChange}
                    error={errors["card.expMonth"]}
                />

                <TextField
                    label="Expiry year"
                    name="expYear"
                    inputMode="numeric"
                    autoComplete="cc-exp-year"
                    placeholder="YYYY"
                    maxLength={4}
                    required
                    value={values.expYear}
                    onChange={handleChange}
                    error={errors["card.expYear"]}
                />

                <TextField
                    label="CVC"
                    name="cvc"
                    inputMode="numeric"
                    autoComplete="cc-csc"
                    placeholder="123"
                    maxLength={4}
                    required
                    value={values.cvc}
                    onChange={handleChange}
                    error={errors["card.cvc"]}
                    className="sm:col-span-2"
                />
            </div>

            {/* Test Cards */}
            <div className="rounded-2xl border border-dashed border-green-300/70 bg-green-50/50 p-4 text-xs text-emerald-800">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <p className="flex items-center gap-2 font-bold">
                        <CreditCard size={15} aria-hidden="true" />
                        Test payments, no real money is charged
                    </p>

                    <Button
                        variant="secondary"
                        size="sm"
                        icon={Wand2}
                        onClick={() => setValues(testCard(holderName))}
                    >
                        Use test card
                    </Button>
                </div>

                <ul className="space-y-1">
                    {testCards.map((card) => (
                        <li key={card.number} className="flex flex-wrap justify-between gap-2">
                            <code className="font-mono">{card.number}</code>
                            <span className="text-emerald-700/80">{card.result}</span>
                        </li>
                    ))}
                </ul>

                <p className="mt-2 text-emerald-700/80">
                    Use any future expiry date and any 3-digit CVC. Card details are never saved.
                </p>
            </div>
        </div>
    );
}
