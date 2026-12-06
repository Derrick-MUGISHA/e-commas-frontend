
// Page title row, styled like the "All products" catalog header.
export default function PageHeader({ title, description, actions }) {

    return (
        <header className="
            mb-7 flex flex-wrap items-end
            justify-between gap-4
            border-b border-emerald-900/15 pb-5
        ">
            <div className="min-w-0">
                <h1 className="
                    text-3xl font-semibold tracking-tight
                    text-emerald-950 sm:text-4xl
                ">
                    {title}
                </h1>

                {description && (
                    <p className="mt-2 text-sm text-stone-600">
                        {description}
                    </p>
                )}
            </div>

            {actions && (
                <div className="flex flex-wrap items-center gap-2">
                    {actions}
                </div>
            )}
        </header>
    );
}
