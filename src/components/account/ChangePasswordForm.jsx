
import Alert from "../ui/Alert";
import Button from "../ui/Button";
import { TextField } from "../ui/FormField";
import { useChangePassword } from "../../hooks/useAuth";
import { useForm } from "../../hooks/useForm";
import { getErrorMessage, getFieldErrors } from "../../utils/format";

export default function ChangePasswordForm() {

    const changePassword = useChangePassword();
    const { values, handleChange, reset } = useForm({ currentPassword: "", newPassword: "" });
    const errors = getFieldErrors(changePassword.error);

    function handleSubmit(event) {
        event.preventDefault();
        changePassword.mutate(values, { onSuccess: reset });
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {changePassword.isSuccess && (
                <Alert tone="success">Password changed. Your other devices were signed out.</Alert>
            )}

            {changePassword.isError && !Object.keys(errors).length && (
                <Alert tone="error">{getErrorMessage(changePassword.error)}</Alert>
            )}

            <TextField
                label="Current password"
                name="currentPassword"
                type="password"
                autoComplete="current-password"
                value={values.currentPassword}
                onChange={handleChange}
                error={errors.currentPassword}
            />

            <TextField
                label="New password"
                name="newPassword"
                type="password"
                autoComplete="new-password"
                value={values.newPassword}
                onChange={handleChange}
                error={errors.newPassword}
                hint="At least 8 characters, with a letter and a number."
            />

            <Button type="submit" loading={changePassword.isPending}>
                Update password
            </Button>
        </form>
    );
}
