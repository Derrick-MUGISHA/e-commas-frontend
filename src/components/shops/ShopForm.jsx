
import Alert from "../ui/Alert";
import Button from "../ui/Button";
import { TextAreaField, TextField } from "../ui/FormField";
import { useForm } from "../../hooks/useForm";
import { getErrorMessage, getFieldErrors } from "../../utils/format";

// Name, description and logo of a shop. Used to open a shop and to edit it.
export default function ShopForm({ shop, mutation, submitLabel, onSuccess }) {

    const { values, handleChange } = useForm({
        name: shop?.name || "",
        description: shop?.description || "",
        logo: shop?.logo || ""
    });
    const errors = getFieldErrors(mutation.error);

    function handleSubmit(event) {
        event.preventDefault();

        mutation.mutate(
            {
                name: values.name.trim(),
                description: values.description.trim() || undefined,
                logo: values.logo.trim() || undefined
            },
            { onSuccess }
        );
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {mutation.isError && !Object.keys(errors).length && (
                <Alert tone="error">{getErrorMessage(mutation.error)}</Alert>
            )}

            {mutation.isSuccess && shop && (
                <Alert tone="success">Shop details saved.</Alert>
            )}

            <TextField
                label="Shop name"
                name="name"
                required
                value={values.name}
                onChange={handleChange}
                error={errors.name}
                hint="2 to 60 characters. Your shop's web address is made from it."
            />

            <TextAreaField
                label="Description (optional)"
                name="description"
                value={values.description}
                onChange={handleChange}
                error={errors.description}
            />

            <TextField
                label="Logo URL (optional)"
                name="logo"
                type="url"
                placeholder="https://…"
                value={values.logo}
                onChange={handleChange}
                error={errors.logo}
            />

            <Button type="submit" loading={mutation.isPending}>
                {submitLabel}
            </Button>
        </form>
    );
}
