
import UserLayout from "../../layout/UserLayout";

// Narrow centered card used by login, register and password pages.
export default function AuthCard({ title, description, footer, children }) {

    return (
        <UserLayout>
            <main className="
                flex min-h-[70vh] items-center justify-center
                px-4 py-10 text-emerald-950
            ">
                <section className="
                    relative w-full max-w-md overflow-hidden
                    rounded-3xl border border-green-200/60
                    bg-white/75 p-6 shadow-lg shadow-emerald-900/5
                    backdrop-blur-2xl sm:p-8
                ">
                    {/* Decorative Background */}
                    <div className="
                        pointer-events-none absolute
                        -right-20 -top-20 size-56
                        rounded-full bg-green-200/40 blur-3xl
                    " />

                    <div className="relative">

                        <h1 className="text-2xl font-extrabold tracking-tight">
                            {title}
                        </h1>

                        {description && (
                            <p className="mt-2 text-sm leading-relaxed text-slate-600">
                                {description}
                            </p>
                        )}

                        <div className="mt-6">
                            {children}
                        </div>

                        {footer && (
                            <div className="
                                mt-6 border-t border-green-100 pt-5
                                text-center text-sm text-slate-600
                            ">
                                {footer}
                            </div>
                        )}
                    </div>
                </section>
            </main>
        </UserLayout>
    );
}
