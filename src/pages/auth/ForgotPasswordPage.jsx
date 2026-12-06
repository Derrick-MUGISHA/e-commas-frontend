
import { Link } from "react-router-dom";
import { KeyRound } from "lucide-react";

import AuthCard from "../../components/auth/AuthCard";
import Alert from "../../components/ui/Alert";
import Button from "../../components/ui/Button";
import { TextField } from "../../components/ui/FormField";
import { useForgotPassword } from "../../hooks/useAuth";
import { useForm } from "../../hooks/useForm";
import { getErrorMessage, getFieldErrors } from "../../utils/format";

export default function ForgotPasswordPage() {

    const forgot = useForgotPassword();
    const { values, handleChange } = useForm({ email: "" });
    const errors = getFieldErrors(forgot.error);

    function handleSubmit(event) {
        event.preventDefault();
        forgot.mutate(values.email);
    }

    return (
        <AuthCard
            icon={KeyRound}
            title="Forgot your password?"
            description="Enter your email and we'll send you a link to choose a new one."
            footer={
                <Link to="/login" className="font-semibold text-emerald-700 hover:underline">
                    Back to login
                </Link>
            }
        >
            {forgot.isSuccess ? (
                <Alert tone="success" title="Check your inbox">
                    If {values.email} is registered, a reset link is on its way.
                    The link works for 30 minutes.
                </Alert>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>

                    {forgot.isError && !Object.keys(errors).length && (
                        <Alert tone="error">{getErrorMessage(forgot.error)}</Alert>
                    )}

                    <TextField
                        label="Email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={values.email}
                        onChange={handleChange}
                        error={errors.email}
                    />

                    <Button type="submit" loading={forgot.isPending} className="w-full">
                        Send reset link
                    </Button>
                </form>
            )}
        </AuthCard>
    );
}
