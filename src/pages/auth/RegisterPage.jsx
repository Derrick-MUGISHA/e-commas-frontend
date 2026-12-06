
import { Link, useNavigate } from "react-router-dom";
import { ShoppingBag, Store, UserPlus } from "lucide-react";

import AuthCard from "../../components/auth/AuthCard";
import Alert from "../../components/ui/Alert";
import Button from "../../components/ui/Button";
import { TextAreaField, TextField } from "../../components/ui/FormField";
import { useRegister } from "../../hooks/useAuth";
import { useForm } from "../../hooks/useForm";
import { getErrorMessage, getFieldErrors } from "../../utils/format";

const accountTypes = [
    {
        value: "USER",
        label: "Customer",
        description: "Buy products",
        icon: ShoppingBag
    },
    {
        value: "SELLER",
        label: "Seller",
        description: "Open a shop and sell",
        icon: Store
    }
];

export default function RegisterPage() {

    const navigate = useNavigate();
    const register = useRegister();
    const { values, setValues, handleChange } = useForm({
        role: "USER",
        email: "",
        password: "",
        shopName: "",
        shopDescription: ""
    });
    const errors = getFieldErrors(register.error);
    const isSeller = values.role === "SELLER";

    function handleSubmit(event) {
        event.preventDefault();

        const body = isSeller
            ? { ...values, shopDescription: values.shopDescription || undefined }
            : { email: values.email, password: values.password };

        register.mutate(body, {
            onSuccess: () => navigate("/verify-email", { state: { email: values.email } })
        });
    }

    return (
        <AuthCard
            icon={UserPlus}
            title="Create your account"
            description="We'll email you a 6-digit code to confirm your address."
            footer={
                <>
                    Already have an account?{" "}
                    <Link to="/login" className="font-semibold text-emerald-700 hover:underline">
                        Log in
                    </Link>
                </>
            }
        >
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>

                {register.isError && !Object.keys(errors).length && (
                    <Alert tone="error">{getErrorMessage(register.error)}</Alert>
                )}

                {/* Account Type */}
                <fieldset>
                    <legend className="mb-1.5 text-sm font-semibold text-emerald-900">
                        I want to
                    </legend>

                    <div className="grid grid-cols-2 gap-3">
                        {accountTypes.map((type) => {
                            const Icon = type.icon;
                            const selected = values.role === type.value;

                            return (
                                <button
                                    key={type.value}
                                    type="button"
                                    aria-pressed={selected}
                                    onClick={() => setValues({ ...values, role: type.value })}
                                    className={`
                                        flex cursor-pointer flex-col items-start gap-2
                                        rounded-xl border p-3 text-left
                                        transition-all
                                        ${selected
                                            ? "border-emerald-500 bg-green-100/70 ring-2 ring-green-200/60"
                                            : "border-green-200/60 bg-white/60 hover:border-green-400"
                                        }
                                    `}
                                >
                                    <Icon size={20} className="text-emerald-700" aria-hidden="true" />
                                    <span className="text-sm font-bold">{type.label}</span>
                                    <span className="text-xs text-slate-500">{type.description}</span>
                                </button>
                            );
                        })}
                    </div>
                </fieldset>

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
                    autoComplete="new-password"
                    required
                    value={values.password}
                    onChange={handleChange}
                    error={errors.password}
                    hint="At least 8 characters, with a letter and a number."
                />

                {/* Seller Shop Details */}
                {isSeller && (
                    <>
                        <TextField
                            label="Shop name"
                            name="shopName"
                            required
                            value={values.shopName}
                            onChange={handleChange}
                            error={errors.shopName}
                            placeholder="Kigali Crafts"
                        />

                        <TextAreaField
                            label="Shop description (optional)"
                            name="shopDescription"
                            rows={3}
                            value={values.shopDescription}
                            onChange={handleChange}
                            error={errors.shopDescription}
                        />
                    </>
                )}

                <Button type="submit" loading={register.isPending} className="w-full">
                    Create account
                </Button>
            </form>
        </AuthCard>
    );
}
