
import { Link } from "react-router-dom";
import {
    ArrowRight,
    Mail,
    ShieldCheck
} from "lucide-react";

import Logo from "../Logo";



export default function Footer({socialLinks, quickLinks, supportLinks}) {

    return (
        <footer className="mt-auto w-full px-4 pb-4 pt-10">

            <div className="
                relative mx-auto max-w-7xl overflow-hidden
                rounded-3xl border border-green-200/60
                bg-linear-to-br from-white/80
                via-green-50/70 to-emerald-100/50
                shadow-lg shadow-green-900/5
                backdrop-blur-2xl
            ">

                {/* Liquid Glass Decorative Background */}
                <div className="
                    pointer-events-none absolute -right-24 -top-24
                    h-72 w-72 rounded-full bg-green-400/20 blur-3xl
                " />

                <div className="
                    pointer-events-none absolute -bottom-24 -left-24
                    h-64 w-64 rounded-full bg-emerald-400/20 blur-3xl
                " />

                <div className="relative z-10 px-6 py-10 md:px-10">

                    <div className="
                        grid grid-cols-1 gap-10
                        sm:grid-cols-2 lg:grid-cols-4
                    ">

                        {/* Brand Section */}
                        <div className="space-y-5">

                            <Logo />

                            <p className="text-sm leading-relaxed text-emerald-800/80">
                                Discover quality products, affordable
                                prices and a seamless online shopping
                                experience with E-Commas.
                            </p>

                            {/* Social Media */}
                            <div className="flex flex-wrap gap-3">
                                {socialLinks.map((item) => {
                                    const Icon = item.icon;

                                    return (
                                        <a
                                            key={item.name}
                                            href={item.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={item.name}
                                            className="
                                                flex h-10 w-10 items-center
                                                justify-center rounded-xl
                                                border border-green-200/60
                                                bg-white/60 text-emerald-700
                                                backdrop-blur-lg
                                                transition-all duration-300
                                                hover:-translate-y-1
                                                hover:bg-green-600
                                                hover:text-white
                                                hover:shadow-lg
                                                hover:shadow-green-500/20
                                            "
                                        >
                                            <Icon size={18} />
                                        </a>
                                    );
                                })}
                            </div>

                        </div>

                        {/* Quick Links */}
                        <div>
                            <h3 className="mb-5 font-bold text-emerald-950">
                                Quick Links
                            </h3>

                            <ul className="space-y-3">
                                {quickLinks.map((item) => (
                                    <li key={item.name}>
                                        <Link
                                            to={item.link}
                                            className="
                                                text-sm text-emerald-800/80
                                                transition-colors
                                                hover:text-green-600
                                            "
                                        >
                                            {item.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Customer Support */}
                        <div>
                            <h3 className="mb-5 font-bold text-emerald-950">
                                Customer Support
                            </h3>

                            <ul className="space-y-3">
                                {supportLinks.map((item) => (
                                    <li key={item.name}>
                                        <Link
                                            to={item.link}
                                            className="
                                                text-sm text-emerald-800/80
                                                transition-colors
                                                hover:text-green-600
                                            "
                                        >
                                            {item.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Newsletter */}
                        <div className="space-y-4">

                            <h3 className="font-bold text-emerald-950">
                                Stay in the Loop
                            </h3>

                            <p className="text-sm leading-relaxed text-emerald-800/80">
                                Subscribe for exclusive offers,
                                new products and exciting updates.
                            </p>

                            <form
                                onSubmit={(event) => event.preventDefault()}
                                className="
                                    flex items-center gap-2 rounded-xl
                                    border border-green-200/70
                                    bg-white/70 p-2 backdrop-blur-xl
                                    focus-within:ring-2
                                    focus-within:ring-green-400/40
                                "
                            >
                                <Mail
                                    size={18}
                                    className="ml-1 shrink-0 text-green-600"
                                />

                                <input
                                    type="email"
                                    placeholder="Your email"
                                    aria-label="Email address"
                                    required
                                    className="
                                        w-full min-w-0 bg-transparent
                                        text-sm text-emerald-950
                                        outline-none
                                        placeholder:text-emerald-700/50
                                    "
                                />

                                <button
                                    type="submit"
                                    aria-label="Subscribe"
                                    className="
                                        shrink-0 rounded-lg
                                        border border-white/50
                                        bg-linear-to-br
                                        from-green-400 to-emerald-600
                                        p-3 text-white shadow-md
                                        shadow-green-500/20
                                        transition-all duration-300
                                        hover:scale-105
                                    "
                                >
                                    <ArrowRight size={18} />
                                </button>
                            </form>

                        </div>

                    </div>

                    {/* Footer Bottom */}
                    <div className="
                        mt-10 flex flex-col items-center
                        justify-between gap-4
                        border-t border-green-200/70 pt-6
                        md:flex-row
                    ">

                        <p className="text-center text-xs text-emerald-800/70">
                            © {new Date().getFullYear()} E-Commas.
                            All rights reserved.
                        </p>

                        <div className="
                            flex items-center gap-2 rounded-full
                            border border-green-200/60
                            bg-white/50 px-4 py-2
                            text-xs font-medium text-emerald-700
                            backdrop-blur-lg
                        ">
                            <ShieldCheck size={16} />
                            <span>Secure Shopping</span>
                        </div>

                    </div>

                </div>
            </div>
        </footer>
    );
}
