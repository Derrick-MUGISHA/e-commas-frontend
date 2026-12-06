
// The frosted white panel used across the store.
export default function Card({
    title,
    description,
    actions,
    as: Tag = "section",
    className = "",
    children
}) {

    return (
        <Tag className={`
            min-w-0 rounded-3xl border border-green-200/60
            bg-white/75 p-5 shadow-sm
            backdrop-blur-2xl sm:p-7
            ${className}
        `}>
            {(title || actions) && (
                <div className="
                    mb-5 flex flex-wrap items-start
                    justify-between gap-3
                ">
                    <div className="min-w-0">
                        {title && (
                            <h2 className="text-lg font-bold text-emerald-950">
                                {title}
                            </h2>
                        )}

                        {description && (
                            <p className="mt-1 text-sm text-slate-500">
                                {description}
                            </p>
                        )}
                    </div>

                    {actions && (
                        <div className="flex flex-wrap gap-2">
                            {actions}
                        </div>
                    )}
                </div>
            )}

            {children}
        </Tag>
    );
}
