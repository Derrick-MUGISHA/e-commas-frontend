// Loading placeholders shaped like the real content they stand in for.
// Each one copies the layout of its component so nothing jumps when data arrives.

const panel = "rounded-2xl border border-green-200/60 bg-white/80 shadow-sm backdrop-blur-xl";
const card = "min-w-0 rounded-3xl border border-green-200/60 bg-white/75 p-5 shadow-sm backdrop-blur-2xl sm:p-7";

const repeat = (count) => Array.from({ length: count }, (_, index) => index);


// One grey shape with a shimmer. Size and radius come from className.
export function Bone({ className = "" }) {
    return <span aria-hidden="true" className={`skeleton rounded-full ${className}`} />;
}


// Announces the loading state once to screen readers; the shapes inside are hidden from them.
function Status({ label, as: Tag = "div", className = "", children }) {
    return (
        <Tag role="status" aria-label={label} aria-busy="true" className={className}>
            <span className="sr-only">{label}…</span>
            {children}
        </Tag>
    );
}


/* ---------- Shared pieces ---------- */

function HeaderSkeleton({ actions = false }) {
    return (
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b border-emerald-900/15 pb-5">
            <div className="space-y-3">
                <Bone className="h-9 w-56 rounded-xl sm:h-10" />
                <Bone className="h-3.5 w-72 max-w-full" />
            </div>
            {actions && <Bone className="h-9 w-28 rounded-xl" />}
        </div>
    );
}

function CardTitleSkeleton() {
    return (
        <div className="mb-5 space-y-2">
            <Bone className="h-5 w-40 rounded-lg" />
            <Bone className="h-3 w-56 max-w-full" />
        </div>
    );
}

function FieldSkeleton() {
    return (
        <div className="space-y-2">
            <Bone className="h-3 w-24" />
            <Bone className="h-11 w-full rounded-xl" />
        </div>
    );
}

function FormCardSkeleton({ fields = 4 }) {
    return (
        <div className={card}>
            <CardTitleSkeleton />
            <div className="grid gap-4 sm:grid-cols-2">
                {repeat(fields).map((index) => <FieldSkeleton key={index} />)}
            </div>
            <Bone className="mt-6 h-11 w-36 rounded-xl" />
        </div>
    );
}

function LineItemSkeleton({ thumb = "size-16" }) {
    return (
        <div className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
            <Bone className={`${thumb} shrink-0 rounded-xl`} />
            <div className="min-w-0 flex-1 space-y-2">
                <Bone className="h-4 w-3/5 rounded-md" />
                <Bone className="h-3 w-2/5" />
            </div>
            <Bone className="h-4 w-20 shrink-0 rounded-md" />
        </div>
    );
}

function SummaryCardSkeleton({ rows = 2 }) {
    return (
        <div className={card}>
            <CardTitleSkeleton />
            <div className="space-y-3">
                {repeat(rows).map((index) => (
                    <div key={index} className="flex justify-between gap-3">
                        <Bone className="h-3.5 w-24" />
                        <Bone className="h-3.5 w-16" />
                    </div>
                ))}
            </div>
            <div className="mt-4 flex justify-between border-t border-green-100 pt-4">
                <Bone className="h-4 w-14" />
                <Bone className="h-6 w-28 rounded-lg" />
            </div>
            <Bone className="mt-5 h-11 w-full rounded-xl" />
        </div>
    );
}


/* ---------- Products ---------- */

export function ProductCardSkeleton() {
    return (
        <div className={`flex h-full flex-col p-2 ${panel}`}>
            <div className="relative">
                <Bone className="aspect-[4/5] w-full rounded-xl" />
                <span className="absolute left-2 top-2 h-5 w-16 rounded-full bg-white/80" />
            </div>
            <div className="flex flex-1 flex-col px-2 pb-2 pt-3">
                <Bone className="h-3 w-1/3" />
                <Bone className="mt-2 h-4 w-4/5 rounded-md" />
                <Bone className="mt-2 h-3 w-full" />
                <Bone className="mt-1.5 h-3 w-2/3" />
                <div className="mt-auto flex items-center justify-between gap-2 pt-3">
                    <Bone className="h-4 w-24 rounded-md" />
                    <Bone className="size-8 rounded-lg" />
                </div>
            </div>
        </div>
    );
}

export function ProductGridSkeleton({
    count = 8,
    className = "grid gap-4 min-[380px]:grid-cols-2 sm:grid-cols-3 md:gap-5 lg:grid-cols-4"
}) {
    return (
        <Status as="ul" label="Loading products" className={className}>
            {repeat(count).map((index) => (
                <li key={index} aria-hidden="true" className="min-w-0">
                    <ProductCardSkeleton />
                </li>
            ))}
        </Status>
    );
}


/* ---------- Shops and categories (icon + text cards) ---------- */

export function TileGridSkeleton({ count = 6, label = "Loading", icon = "size-14 rounded-2xl", arrow = false }) {
    return (
        <Status as="ul" label={label} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {repeat(count).map((index) => (
                <li key={index} aria-hidden="true" className={`flex items-start gap-4 p-5 ${panel}`}>
                    <Bone className={`${icon} shrink-0`} />
                    <div className="min-w-0 flex-1 space-y-2 pt-1">
                        <Bone className="h-4 w-2/3 rounded-md" />
                        <Bone className="h-3 w-1/3" />
                        <Bone className="h-3 w-full" />
                    </div>
                    {arrow && <Bone className="size-4 shrink-0 rounded-md" />}
                </li>
            ))}
        </Status>
    );
}

export function ShopPageSkeleton() {
    return (
        <Status label="Loading shop">
            <div className={`mb-8 ${card}`}>
                <div className="flex flex-wrap items-center gap-5">
                    <Bone className="size-20 rounded-2xl" />
                    <div className="min-w-0 flex-1 space-y-3">
                        <Bone className="h-8 w-64 max-w-full rounded-xl" />
                        <Bone className="h-3.5 w-52" />
                        <Bone className="h-3 w-full max-w-xl" />
                    </div>
                </div>
            </div>
            <div aria-hidden="true">
                <ProductGridSkeleton count={4} />
            </div>
        </Status>
    );
}


/* ---------- Orders ---------- */

export function OrderRowsSkeleton({ count = 5 }) {
    return (
        <Status as="ul" label="Loading orders" className="space-y-3">
            {repeat(count).map((index) => (
                <li key={index} aria-hidden="true" className={`flex flex-wrap items-center gap-x-6 gap-y-2 p-4 sm:p-5 ${panel}`}>
                    <div className="min-w-0 flex-1 space-y-2">
                        <Bone className="h-4 w-32 rounded-md" />
                        <Bone className="h-3 w-48 max-w-full" />
                    </div>
                    <Bone className="h-6 w-20" />
                    <Bone className="h-4 w-24 rounded-md" />
                    <Bone className="size-4 rounded-md" />
                </li>
            ))}
        </Status>
    );
}

export function ShopOrdersSkeleton({ count = 3 }) {
    return (
        <Status as="ul" label="Loading orders" className="space-y-4">
            {repeat(count).map((index) => (
                <li key={index} aria-hidden="true" className={card}>
                    <div className="mb-5 flex items-start justify-between gap-3">
                        <div className="space-y-2">
                            <Bone className="h-5 w-36 rounded-lg" />
                            <Bone className="h-3 w-52" />
                        </div>
                        <Bone className="h-6 w-20" />
                    </div>
                    <div className="grid gap-6 md:grid-cols-[1fr_16rem]">
                        <div className="divide-y divide-green-100">
                            <LineItemSkeleton />
                            <LineItemSkeleton />
                        </div>
                        <div className="space-y-2">
                            <Bone className="h-3 w-16" />
                            <Bone className="h-3.5 w-32" />
                            <Bone className="h-3 w-40" />
                            <Bone className="h-3 w-28" />
                            <Bone className="mt-3 h-9 w-full rounded-xl" />
                        </div>
                    </div>
                </li>
            ))}
        </Status>
    );
}

export function OrderDetailSkeleton() {
    return (
        <Status label="Loading order">
            <HeaderSkeleton actions />
            <div className="grid items-start gap-6 lg:grid-cols-[1fr_22rem]">
                <div className={card}>
                    <CardTitleSkeleton />
                    <div className="divide-y divide-green-100">
                        {repeat(3).map((index) => <LineItemSkeleton key={index} />)}
                    </div>
                    <div className="mt-5 flex justify-between border-t border-green-100 pt-4">
                        <Bone className="h-4 w-14" />
                        <Bone className="h-6 w-28 rounded-lg" />
                    </div>
                </div>
                <div className={card}>
                    <CardTitleSkeleton />
                    <div className="space-y-2.5">
                        <Bone className="h-4 w-36 rounded-md" />
                        {repeat(4).map((index) => <Bone key={index} className="h-3 w-44" />)}
                    </div>
                </div>
            </div>
        </Status>
    );
}


/* ---------- Cart and checkout ---------- */

export function CartSkeleton() {
    return (
        <Status label="Loading cart" className="grid items-start gap-6 lg:grid-cols-[1fr_22rem]">
            <ul className={`divide-y divide-green-100 ${card}`}>
                {repeat(3).map((index) => (
                    <li key={index} aria-hidden="true" className="flex gap-4 py-5 first:pt-0 last:pb-0">
                        <Bone className="size-24 shrink-0 rounded-2xl" />
                        <div className="flex min-w-0 flex-1 flex-col gap-2">
                            <div className="flex items-start justify-between gap-3">
                                <div className="min-w-0 flex-1 space-y-2">
                                    <Bone className="h-3 w-20" />
                                    <Bone className="h-4 w-3/4 rounded-md" />
                                    <Bone className="h-3 w-1/3" />
                                </div>
                                <Bone className="h-4 w-20 shrink-0 rounded-md" />
                            </div>
                            <div className="mt-auto flex items-center justify-between gap-3">
                                <Bone className="h-9 w-28 rounded-xl" />
                                <Bone className="h-8 w-24 rounded-xl" />
                            </div>
                        </div>
                    </li>
                ))}
            </ul>
            <SummaryCardSkeleton />
        </Status>
    );
}

export function CheckoutSkeleton() {
    return (
        <Status label="Loading checkout">
            <HeaderSkeleton />
            <div className="grid items-start gap-6 lg:grid-cols-[1fr_22rem]">
                <div className="space-y-6">
                    <FormCardSkeleton fields={6} />
                    <FormCardSkeleton fields={4} />
                </div>
                <SummaryCardSkeleton rows={3} />
            </div>
        </Status>
    );
}


/* ---------- Dashboard lists (rows inside one card) ---------- */

export function RowListSkeleton({ count = 6, label = "Loading", thumbnail = false, actions = 1 }) {
    return (
        <Status label={label} className="min-w-0 rounded-3xl border border-green-200/60 bg-white/75 shadow-sm backdrop-blur-2xl">
            <ul className="divide-y divide-green-100">
                {repeat(count).map((index) => (
                    <li key={index} aria-hidden="true" className="flex items-center gap-4 p-4 sm:px-6">
                        {thumbnail && <Bone className="size-14 shrink-0 rounded-xl" />}
                        <div className="min-w-0 flex-1 space-y-2">
                            <Bone className="h-4 w-1/2 rounded-md" />
                            <Bone className="h-3 w-1/3" />
                        </div>
                        {repeat(actions).map((action) => (
                            <Bone key={action} className="h-7 w-16 rounded-lg" />
                        ))}
                    </li>
                ))}
            </ul>
        </Status>
    );
}

export function StatCardsSkeleton({ count = 4, className = "grid gap-4 sm:grid-cols-2 xl:grid-cols-4" }) {
    return (
        <div className={className}>
            {repeat(count).map((index) => (
                <div key={index} aria-hidden="true" className={`flex items-center gap-4 p-5 ${panel}`}>
                    <Bone className="size-11 shrink-0 rounded-xl" />
                    <div className="space-y-2">
                        <Bone className="h-3 w-20" />
                        <Bone className="h-6 w-24 rounded-lg" />
                    </div>
                </div>
            ))}
        </div>
    );
}

export function DashboardSkeleton() {
    return (
        <Status label="Loading your shop">
            <HeaderSkeleton actions />
            <StatCardsSkeleton className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4" />
            <FormCardSkeleton fields={4} />
        </Status>
    );
}

export function UserDetailSkeleton() {
    return (
        <Status label="Loading user">
            <HeaderSkeleton />
            <div className="grid items-start gap-6 lg:grid-cols-2">
                <div className={card}>
                    <CardTitleSkeleton />
                    <FieldSkeleton />
                    <Bone className="mt-4 h-9 w-28 rounded-xl" />
                </div>
                <div className={card}>
                    <CardTitleSkeleton />
                    <Bone className="h-4 w-32 rounded-md" />
                    <Bone className="mt-4 h-9 w-32 rounded-xl" />
                </div>
                <div className={`lg:col-span-2 ${card}`}>
                    <CardTitleSkeleton />
                    <div className="space-y-3">
                        {repeat(2).map((index) => <Bone key={index} className="h-16 w-full rounded-2xl" />)}
                    </div>
                </div>
            </div>
        </Status>
    );
}

export function ProductEditSkeleton() {
    return (
        <Status label="Loading product">
            <HeaderSkeleton actions />
            <div className="space-y-6">
                <div className={card}>
                    <CardTitleSkeleton />
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                        {repeat(4).map((index) => <Bone key={index} className="aspect-square w-full rounded-2xl" />)}
                    </div>
                </div>
                <FormCardSkeleton fields={6} />
            </div>
        </Status>
    );
}


/* ---------- Account ---------- */

export function SessionListSkeleton({ count = 2 }) {
    return (
        <Status as="ul" label="Loading devices" className="divide-y divide-green-100">
            {repeat(count).map((index) => (
                <li key={index} aria-hidden="true" className="flex items-center gap-3 py-3 first:pt-0">
                    <Bone className="size-10 shrink-0 rounded-xl" />
                    <div className="space-y-2">
                        <Bone className="h-3.5 w-36" />
                        <Bone className="h-3 w-44" />
                    </div>
                </li>
            ))}
        </Status>
    );
}

export function ReviewListSkeleton({ count = 3 }) {
    return (
        <Status as="ul" label="Loading reviews">
            {repeat(count).map((index) => (
                <li key={index} aria-hidden="true" className="border-b border-green-100 py-5 last:border-b-0">
                    <div className="flex items-center gap-3">
                        <Bone className="size-9" />
                        <Bone className="h-3.5 w-24" />
                        <Bone className="h-3 w-20" />
                    </div>
                    <div className="mt-3 space-y-2">
                        <Bone className="h-3 w-full" />
                        <Bone className="h-3 w-4/5" />
                    </div>
                    <div className="mt-3 flex gap-2">
                        <Bone className="h-7 w-12 rounded-lg" />
                        <Bone className="h-7 w-12 rounded-lg" />
                    </div>
                </li>
            ))}
        </Status>
    );
}


// Generic page: title and a couple of cards. Used while the session is checked.
export function PageSkeleton({ label = "Loading" }) {
    return (
        <Status label={label}>
            <HeaderSkeleton />
            <div className="grid items-start gap-6 lg:grid-cols-[1fr_22rem]">
                <div className={card}>
                    <CardTitleSkeleton />
                    <div className="space-y-3">
                        {repeat(4).map((index) => <Bone key={index} className="h-3 w-full" />)}
                        <Bone className="h-3 w-2/3" />
                    </div>
                </div>
                <div className={card}>
                    <CardTitleSkeleton />
                    <Bone className="h-11 w-full rounded-xl" />
                </div>
            </div>
        </Status>
    );
}
