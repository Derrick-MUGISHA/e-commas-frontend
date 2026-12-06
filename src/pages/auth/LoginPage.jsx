
import { Link, useLocation, useNavigate } from "react-router-dom";
import { LogIn } from "lucide-react";

import AuthCard from "../../components/auth/AuthCard";
import Alert from "../../components/ui/Alert";
import Button from "../../components/ui/Button";
import { TextField } from "../../components/ui/FormField";
import { useLogin } from "../../hooks/useAuth";
import { useForm } from "../../hooks/useForm";
import { getErrorMessage, getFieldErrors } from "../../utils/format";

export default function LoginPage() {

    const navigate = useNavigate();
    const { state } = useLocation();
    const login = useLogin();
    const { values, handleChange } = useForm({ email: state?.email || "", password: "" });
    const errors = getFieldErrors(login.error);

    // After signing in, go back to the page that asked for it.
    const from = state?.from?.pathname
        ? state.from.pathname + (state.from.search || "")
        : "/";

    function handleSubmit(event) {
        event.preventDefault();

        login.mutate(values, {
            onSuccess: () => navigate(from, { replace: true }),
            onError: (error) => {
                // Unverified accounts are sent a fresh code by the API.
                if (error.response?.data?.code === "EMAIL_NOT_VERIFIED") {
                    navigate("/verify-email", { state: { email: values.email, from: state?.from } });
                }
            }
        });
    }

    return (
        <AuthCard
            icon={LogIn}
            title="Welcome back"
            description="Log in to shop, track your orders and manage your store."
            footer={
                <>
                    New to E-Commas?{" "}
                    <Link to="/register" className="font-semibold text-emerald-700 hover:underline">
                        Create an account
                    </Link>
                </>
            }
        >
            {state?.message && (
                <Alert tone="success" className="mb-5">{state.message}</Alert>
            )}

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                {login.isError && !Object.keys(errors).length && (
                    <Alert tone="error">{getErrorMessage(login.error)}</Alert>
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

                <TextField
                    label="Password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    required
                    value={values.password}
                    onChange={handleChange}
                    error={errors.password}
                />

                <div className="flex justify-end">
                    <Link
                        to="/forgot-password"
                        className="text-sm font-medium text-emerald-700 hover:underline"
                    >
                        Forgot your password?
                    </Link>
                </div>

                <Button type="submit" loading={login.isPending} className="w-full">
                    Log in
                </Button>
            </form>
        </AuthCard>
    );
}
