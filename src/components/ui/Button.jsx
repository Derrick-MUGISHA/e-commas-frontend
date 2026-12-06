
import { Link } from "react-router-dom";
import { LoaderCircle } from "lucide-react";

// Same button styles as the navigation bar, shared by every page.
const variants = {
    primary: `
        border-white/60 bg-linear-to-br from-green-400 to-emerald-600
        text-white shadow-md shadow-green-500/25
        hover:shadow-lg hover:shadow-green-500/40
    `,
    secondary: `
        border-green-300/60 bg-green-50/60 text-emerald-800
        backdrop-blur-xl hover:bg-green-100
    `,
    danger: `
        border-red-200 bg-red-50/80 text-red-700
        hover:bg-red-100
    `,
    ghost: `
        border-transparent text-emerald-800
        hover:bg-green-50
    `
};

const sizes = {
    md: "px-4 py-3 text-sm",
    sm: "px-3 py-2 text-xs"
};

export default function Button({
    variant = "primary",
    size = "md",
    to,
    state,
    icon: Icon,
    loading = false,
    disabled = false,
    type = "button",
    className = "",
    children,
    ...props
}) {

    const classes = `
        inline-flex cursor-pointer items-center justify-center gap-2
        rounded-xl border font-semibold
        transition-all duration-300
        focus-visible:outline-2 focus-visible:outline-offset-2
        focus-visible:outline-emerald-600
        disabled:cursor-not-allowed disabled:opacity-50
        ${variants[variant]} ${sizes[size]} ${className}
    `;

    const content = (
        <>
            {loading ? (
                <LoaderCircle size={17} className="animate-spin" aria-hidden="true" />
            ) : (
                Icon && <Icon size={17} aria-hidden="true" />
            )}
            {children}
        </>
    );

    if (to) {
        return (
            <Link to={to} state={state} className={classes} {...props}>
                {content}
            </Link>
        );
    }

    return (
        <button
            type={type}
            disabled={disabled || loading}
            className={classes}
            {...props}
        >
            {content}
        </button>
    );
}
