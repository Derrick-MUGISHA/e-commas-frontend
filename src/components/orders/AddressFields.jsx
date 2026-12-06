
import { TextField } from "../ui/FormField";

// Shipping address inputs. Errors use the API's paths, e.g. "shippingAddress.city".
// "shipping ..." autocomplete names let the browser fill in a saved address.
export default function AddressFields({ values, onChange, errors = {} }) {

    function field(name, label, props = {}) {
        return (
            <TextField
                label={label}
                name={name}
                value={values[name]}
                onChange={onChange}
                error={errors[`shippingAddress.${name}`]}
                {...props}
            />
        );
    }

    return (
        <div className="grid gap-4 sm:grid-cols-2">
            {field("fullName", "Full name", { required: true, autoComplete: "shipping name" })}
            {field("phone", "Phone number", { required: true, type: "tel", autoComplete: "shipping tel", placeholder: "+250 788 000 000" })}
            {field("line1", "Address", { required: true, autoComplete: "shipping address-line1", placeholder: "KG 7 Ave 12", className: "sm:col-span-2" })}
            {field("line2", "Apartment, suite (optional)", { autoComplete: "shipping address-line2", className: "sm:col-span-2" })}
            {field("city", "City", { required: true, autoComplete: "shipping address-level2" })}
            {field("state", "Province / State (optional)", { autoComplete: "shipping address-level1" })}
            {field("postalCode", "Postal code (optional)", { autoComplete: "shipping postal-code" })}
            {field("country", "Country", { required: true, autoComplete: "shipping country-name" })}
        </div>
    );
}
