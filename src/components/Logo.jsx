
import { ShoppingBag } from "lucide-react";

export default function Logo() {
    return (
        <a href="/" className="group inline-flex items-center gap-3">
            
            {/* Liquid Glass Icon */}
            <div className="
                relative flex h-14 w-14 items-center justify-center
                overflow-hidden rounded-2xl
                border border-white/60
                bg-linear-to-br
                from-green-300 via-green-500 to-emerald-700
                shadow-lg shadow-green-500/30
                backdrop-blur-xl
                transition-all duration-300
                group-hover:scale-105
                group-hover:shadow-green-500/50
            ">
                {/* Glass Reflection */}
                <div className="
                    absolute inset-x-1 top-1 h-1/2
                    rounded-xl bg-linear-to-b
                    from-white/60 to-transparent
                " />

                <ShoppingBag
                    size={28}
                    strokeWidth={2}
                    className="relative z-10 text-white"
                />
            </div>

            {/* Brand Name */}
            <div className="flex flex-col">
                <span className="text-2xl font-extrabold tracking-tight text-emerald-950">
                    E-<span className="text-green-600">Commas</span>
                </span>

                <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-emerald-600">
                    Shop with style
                </span>
            </div>
        </a>
    );
}
