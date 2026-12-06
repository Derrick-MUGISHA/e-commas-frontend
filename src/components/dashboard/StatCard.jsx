
import { Link } from "react-router-dom";

import { Bone } from "../ui/Skeleton";

// One number on the dashboard, optionally linking to the full list.
export default function StatCard({ icon: Icon, label, value, to, loading = false }) {

    const content = (
        <>
            <span className="
                flex size-11 shrink-0 items-center justify-center
                rounded-xl bg-green-100 text-emerald-700
            ">
                <Icon size={20} aria-hidden="true" />
            </span>

            <span className="min-w-0">
                <span className="block text-xs font-medium uppercase tracking-widest text-emerald-700/70">
                    {label}
                </span>
                {loading ? (
                    <Bone className="mt-2 h-6 w-20 rounded-lg" />
                ) : (
                    <span className="mt-1 block truncate text-2xl font-extrabold tabular-nums text-emerald-900">
                        {value ?? "—"}
                    </span>
                )}
            </span>
        </>
    );

    const className = `
        flex items-center gap-4 rounded-2xl
        border border-green-200/60 bg-white/80 p-5
        shadow-sm backdrop-blur-xl
    `;

    if (to) {
        return (
            <Link to={to} className={`${className} transition-all hover:border-green-400/50 hover:shadow-md`}>
                {content}
            </Link>
        );
    }

    return <div className={className}>{content}</div>;
}
