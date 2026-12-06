
import { Plus, Trash2 } from "lucide-react";

import Button from "../ui/Button";
import { TextField } from "../ui/FormField";

const emptyVariant = { color: "", size: "", sku: "", price: "", stock: "" };

// Rows of colour / size / SKU / price / stock. Errors use the API's paths, e.g. "variants.0.sku".
export default function VariantsEditor({ variants, onChange, errors = {} }) {

    function updateRow(index, field, value) {
        onChange(variants.map((variant, i) => (i === index ? { ...variant, [field]: value } : variant)));
    }

    return (
        <div className="space-y-3">
            {!variants.length && (
                <p className="text-sm text-slate-500">
                    No variants. Add some if this product comes in different colours or sizes, each with its own price and stock.
                </p>
            )}

            {variants.map((variant, index) => (
                <fieldset
                    key={index}
                    className="grid items-end gap-3 rounded-2xl border border-green-200/60 bg-green-50/40 p-3 sm:grid-cols-[repeat(5,1fr)_auto]"
                >
                    <legend className="sr-only">Variant {index + 1}</legend>

                    <TextField label="Colour" value={variant.color} onChange={(event) => updateRow(index, "color", event.target.value)} error={errors[`variants.${index}.color`]} required />
                    <TextField label="Size" value={variant.size} onChange={(event) => updateRow(index, "size", event.target.value)} />
                    <TextField label="SKU" value={variant.sku} onChange={(event) => updateRow(index, "sku", event.target.value)} error={errors[`variants.${index}.sku`]} required />
                    <TextField label="Price" type="number" min="0" step="0.01" value={variant.price} onChange={(event) => updateRow(index, "price", event.target.value)} error={errors[`variants.${index}.price`]} required />
                    <TextField label="Stock" type="number" min="0" step="1" value={variant.stock} onChange={(event) => updateRow(index, "stock", event.target.value)} error={errors[`variants.${index}.stock`]} required />

                    <Button
                        variant="ghost"
                        icon={Trash2}
                        aria-label={`Remove variant ${index + 1}`}
                        onClick={() => onChange(variants.filter((_, i) => i !== index))}
                        className="text-red-600 hover:bg-red-50"
                    />
                </fieldset>
            ))}

            <Button variant="secondary" size="sm" icon={Plus} onClick={() => onChange([...variants, emptyVariant])}>
                Add variant
            </Button>
        </div>
    );
}
