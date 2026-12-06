
// Centered message for loading problems, empty lists and missing records.
export default function PageState({
    title,
    description,
    children
}) {

    return (
        <div className="
            flex min-h-80 flex-col items-center
            justify-center rounded-3xl
            border border-green-200/60
            bg-white/75 p-8 text-center
            shadow-sm backdrop-blur-xl
        ">

            <h2 className="text-xl font-bold">
                {title}
            </h2>

            {description && (
                <p className="mt-2 max-w-sm text-sm text-slate-500">
                    {description}
                </p>
            )}

            {children && (
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                    {children}
                </div>
            )}
        </div>
    );
}
