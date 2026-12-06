
import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { LockKeyhole } from "lucide-react";

import AuthCard from "../../components/auth/AuthCard";
import Alert from "../../components/ui/Alert";
import Button from "../../components/ui/Button";
import { TextField } from "../../components/ui/FormField";
import { useResetPassword } from "../../hooks/useAuth";
import { useForm } from "../../hooks/useForm";
import { getErrorMessage, getFieldErrors } from "../../utils/format";

export default function ResetPasswordPage() {

    const navigate = useNavigate();
    const [params] = useSearchParams();
    const linkToken = params.get("token") || "";

    const reset = useResetPassword();
    const { values, handleChange } = useForm({ token: linkToken, password: "", confirm: "" });
    const [mismatch, setMismatch] = useState(false);
    const errors = getFieldErrors(reset.error);

    function handleSubmit(event) {
        event.preventDefault();

        if (values.password !== values.confirm) {
            setMismatch(true);
            return;
        }

        setMismatch(false);
        reset.mutate(
            { token: values.token.trim(), password: values.password },
            {
                onSuccess: () => navigate("/login", {
                    replace: true,
                    state: { message: "Your password was changed. Please log in." }
                })
            }
        );
    }

    return (
        <AuthCard
            icon={LockKeyhole}
            title="Choose a new password"
            description="You'll be signed out on every device, then you can log in again."
            footer={
                <Link to="/forgot-password" className="font-semibold text-emerald-700 hover:underline">
                    Need a new reset link?
                </Link>
            }
        >
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>

                {reset.isError && !Object.keys(errors).length && (
                    <Alert tone="error">{getErrorMessage(reset.error)}</Alert>
                )}

                {/* The token normally comes from the email link. */}
                {!linkToken && (
                    <TextField
                        label="Reset code"
                        name="token"
                        required
                        value={values.token}
                        onChange={handleChange}
                        error={errors.token}
                        hint="Paste the code from the reset email."
                    />
                )}

                <TextField
                    label="New password"
                    name="password"
                    type="password"
                    autoComplete="new-password"
                    required
                    value={values.password}
                    onChange={handleChange}
                    error={errors.password}
                    hint="At least 8 characters, with a letter and a number."
                />

                <TextField
                    label="Confirm new password"
                    name="confirm"
                    type="password"
                    autoComplete="new-password"
                    required
                    value={values.confirm}
                    onChange={handleChange}
                    error={mismatch ? "The passwords don't match." : undefined}
                />

                <Button type="submit" loading={reset.isPending} className="w-full">
                    Save new password
                </Button>
            </form>
        </AuthCard>
    );
}
