
import { useId } from "react";

const controlClass = `
    w-full min-w-0 rounded-xl
    border border-green-200/70 bg-white/80
    px-4 py-3 text-sm text-emerald-950
    outline-none backdrop-blur-xl
    transition-all
    placeholder:text-emerald-700/40
    focus:border-green-400 focus:ring-2 focus:ring-green-400/30
    disabled:cursor-not-allowed disabled:opacity-60
`;

// Label, control, then a hint or error message underneath.
function Field({ id, label, hint, error, children, className = "" }) {

    return (
        <div className={`flex min-w-0 flex-col gap-1.5 ${className}`}>
            {label && (
                <label
                    htmlFor={id}
                    className="text-sm font-semibold text-emerald-900"
                >
                    {label}
                </label>
            )}

            {children}

            {error ? (
                <p className="text-xs font-medium text-red-600">
                    {error}
                </p>
            ) : hint && (
                <p className="text-xs text-slate-500">
                    {hint}
                </p>
            )}
        </div>
    );
}

export function TextField({ label, hint, error, className, ...props }) {
    const id = useId();

    return (
        <Field id={id} label={label} hint={hint} error={error} className={className}>
            <input
                id={id}
                aria-invalid={Boolean(error)}
                className={controlClass}
                {...props}
            />
        </Field>
    );
}

export function TextAreaField({ label, hint, error, className, ...props }) {
    const id = useId();

    return (
        <Field id={id} label={label} hint={hint} error={error} className={className}>
            <textarea
                id={id}
                rows={4}
                aria-invalid={Boolean(error)}
                className={`${controlClass} resize-y`}
                {...props}
            />
        </Field>
    );
}

// options: [{ value, label }]
export function SelectField({ label, hint, error, options, placeholder, className, ...props }) {
    const id = useId();

    return (
        <Field id={id} label={label} hint={hint} error={error} className={className}>
            <select
                id={id}
                aria-invalid={Boolean(error)}
                className={`${controlClass} cursor-pointer`}
                {...props}
            >
                {placeholder !== undefined && (
                    <option value="">{placeholder}</option>
                )}

                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </Field>
    );
}
