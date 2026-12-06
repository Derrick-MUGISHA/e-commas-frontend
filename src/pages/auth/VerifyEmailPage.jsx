
import { Link, useLocation, useNavigate } from "react-router-dom";
import { MailCheck, RotateCw } from "lucide-react";

import AuthCard from "../../components/auth/AuthCard";
import Alert from "../../components/ui/Alert";
import Button from "../../components/ui/Button";
import { TextField } from "../../components/ui/FormField";
import { useResendVerification, useVerifyEmail } from "../../hooks/useAuth";
import { useForm } from "../../hooks/useForm";
import { getErrorMessage, getFieldErrors } from "../../utils/format";

export default function VerifyEmailPage() {

    const navigate = useNavigate();
    const { state } = useLocation();
    const verify = useVerifyEmail();
    const resend = useResendVerification();
    const { values, handleChange } = useForm({ email: state?.email || "", code: "" });
    const errors = getFieldErrors(verify.error);

    const from = state?.from?.pathname || "/";

    function handleSubmit(event) {
        event.preventDefault();

        // Verifying also signs the user in.
        verify.mutate(values, {
            onSuccess: () => navigate(from, { replace: true })
        });
    }

    return (
        <AuthCard
            icon={MailCheck}
            title="Check your email"
            description={
                state?.email
                    ? `We sent a 6-digit code to ${state.email}. It expires in 10 minutes.`
                    : "Enter the 6-digit code we sent to your email. It expires in 10 minutes."
            }
            footer={
                <>
                    Wrong address?{" "}
                    <Link to="/register" className="font-semibold text-emerald-700 hover:underline">
                        Register again
                    </Link>
                </>
            }
        >
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>

                {verify.isError && !Object.keys(errors).length && (
                    <Alert tone="error">{getErrorMessage(verify.error)}</Alert>
                )}

                {resend.isSuccess && (
                    <Alert tone="success">
                        If your account still needs verifying, a new code is on its way.
                    </Alert>
                )}

                {!state?.email && (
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
                )}

                <TextField
                    label="Verification code"
                    name="code"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    placeholder="123 456"
                    required
                    value={values.code}
                    onChange={handleChange}
                    error={errors.code}
                    className="[&_input]:text-center [&_input]:text-lg [&_input]:tracking-[0.4em]"
                />

                <Button type="submit" loading={verify.isPending} className="w-full">
                    Verify and continue
                </Button>

                <Button
                    variant="ghost"
                    icon={RotateCw}
                    loading={resend.isPending}
                    disabled={!values.email}
                    onClick={() => resend.mutate(values.email)}
                    className="w-full"
                >
                    Send me a new code
                </Button>

                {resend.isError && (
                    <Alert tone="error">{getErrorMessage(resend.error)}</Alert>
                )}
            </form>
        </AuthCard>
    );
}
