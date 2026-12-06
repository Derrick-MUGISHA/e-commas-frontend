
import { useState } from "react";

import VariantsEditor from "./VariantsEditor";
import Card from "../ui/Card";
import Alert from "../ui/Alert";
import Button from "../ui/Button";
import { SelectField, TextAreaField, TextField } from "../ui/FormField";
import { useMe } from "../../hooks/useAuth";
import { useCategories } from "../../hooks/useCategories";
import { useShops } from "../../hooks/useShops";
import { useForm } from "../../hooks/useForm";
import { getErrorMessage, getFieldErrors } from "../../utils/format";

// Turn a product from the API into form values (all strings, as inputs expect).
function toFormValues(product) {
    return {
        name: product?.name || "",
        description: product?.description || "",
        categoryId: product?.categoryId || product?.category?.id || "",
        brand: product?.brand || "",
        price: product?.price ?? "",
        stock: product?.stock ?? "",
        shopId: product?.shop?.id || ""
    };
}

function toVariantRows(variants = []) {
    return variants.map((variant) => ({
        color: variant.color || "",
        size: variant.size || "",
        sku: variant.sku || "",
        price: variant.price ?? "",
        stock: variant.stock ?? ""
    }));
}

// Create or edit a product's details. `mutation` is useCreateProduct or useUpdateProduct.
export default function ProductForm({ product, mutation, onSaved }) {

    const { data: user } = useMe();
    const isAdmin = user.role === "ADMIN";
    const { data: categories = [] } = useCategories();
    const { data: shops } = useShops({ limit: 100 }, { enabled: isAdmin && !product });

    const { values, handleChange } = useForm(toFormValues(product));
    const [variants, setVariants] = useState(toVariantRows(product?.variants));
    // Variants are only sent when edited, because saving them replaces the whole list.
    const [variantsChanged, setVariantsChanged] = useState(false);
    const errors = getFieldErrors(mutation.error);

    function handleVariantsChange(rows) {
        setVariants(rows);
        setVariantsChanged(true);
    }

    function handleSubmit(event) {
        event.preventDefault();

        const body = {
            name: values.name.trim(),
            description: values.description.trim() || undefined,
            categoryId: values.categoryId,
            brand: values.brand.trim() || undefined,
            price: Number(values.price),
            stock: Number(values.stock),
            ...(isAdmin && !product && values.shopId && { shopId: values.shopId }),
            ...((!product || variantsChanged) && {
                variants: variants.map((variant) => ({
                    color: variant.color.trim(),
                    size: variant.size.trim() || undefined,
                    sku: variant.sku.trim(),
                    price: Number(variant.price),
                    stock: Number(variant.stock)
                }))
            })
        };

        mutation.mutate(product ? { id: product.id, ...body } : body, {
            onSuccess: (saved) => {
                setVariantsChanged(false);
                onSaved?.(saved);
            }
        });
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="space-y-6">
            <Card title="Details">
                <div className="grid gap-4 sm:grid-cols-2">
                    <TextField
                        label="Product name"
                        name="name"
                        required
                        value={values.name}
                        onChange={handleChange}
                        error={errors.name}
                        className="sm:col-span-2"
                    />

                    <TextAreaField
                        label="Description"
                        name="description"
                        value={values.description}
                        onChange={handleChange}
                        error={errors.description}
                        className="sm:col-span-2"
                    />

                    <SelectField
                        label="Category"
                        name="categoryId"
                        required
                        placeholder="Choose a category"
                        options={categories.map((category) => ({ value: category.id, label: category.name }))}
                        value={values.categoryId}
                        onChange={handleChange}
                        error={errors.categoryId}
                    />

                    <TextField
                        label="Brand (optional)"
                        name="brand"
                        value={values.brand}
                        onChange={handleChange}
                        error={errors.brand}
                    />

                    <TextField
                        label="Price (RWF)"
                        name="price"
                        type="number"
                        min="0"
                        step="0.01"
                        required
                        value={values.price}
                        onChange={handleChange}
                        error={errors.price}
                    />

                    <TextField
                        label="Stock"
                        name="stock"
                        type="number"
                        min="0"
                        step="1"
                        required
                        value={values.stock}
                        onChange={handleChange}
                        error={errors.stock}
                        hint={variants.length ? "Variants have their own stock; this is used when no variant is chosen." : undefined}
                    />

                    {/* Admins can list a product under any shop (or the platform itself). */}
                    {isAdmin && !product && (
                        <SelectField
                            label="Sold by"
                            name="shopId"
                            placeholder="E-Commas (platform)"
                            options={(shops?.items || []).map((shop) => ({ value: shop.id, label: shop.name }))}
                            value={values.shopId}
                            onChange={handleChange}
                            error={errors.shopId}
                            className="sm:col-span-2"
                        />
                    )}
                </div>
            </Card>

            <Card title="Variants" description="Optional. For example: Red / M, Blue / L.">
                <VariantsEditor variants={variants} onChange={handleVariantsChange} errors={errors} />
            </Card>

            {mutation.isError && (
                <Alert tone="error">
                    {Object.keys(errors).length ? "Please check the highlighted fields." : getErrorMessage(mutation.error)}
                </Alert>
            )}

            {mutation.isSuccess && product && (
                <Alert tone="success">Product saved.</Alert>
            )}

            <Button type="submit" loading={mutation.isPending}>
                {product ? "Save changes" : "Create product"}
            </Button>
        </form>
    );
}
