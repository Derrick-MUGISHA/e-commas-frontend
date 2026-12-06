
import { AlertCircle, CheckCircle2, Info } from "lucide-react";

const tones = {
    error: {
        icon: AlertCircle,
        className: "border-red-200 bg-red-50/80 text-red-700"
    },
    success: {
        icon: CheckCircle2,
        className: "border-green-300/70 bg-green-50/80 text-emerald-800"
    },
    info: {
        icon: Info,
        className: "border-green-200/60 bg-white/70 text-emerald-800"
    }
};

export default function Alert({ tone = "info", title, children, className = "" }) {

    const { icon: Icon, className: toneClass } = tones[tone];

    return (
        <div
            role={tone === "error" ? "alert" : "status"}
            className={`
                flex items-start gap-3 rounded-2xl
                border p-4 text-sm
                ${toneClass} ${className}
            `}
        >
            <Icon size={18} className="mt-0.5 shrink-0" aria-hidden="true" />

            <div className="min-w-0 space-y-1">
                {title && <p className="font-bold">{title}</p>}
                {children && <div className="leading-relaxed">{children}</div>}
            </div>
        </div>
    );
}
