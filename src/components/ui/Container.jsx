
// Page width and spacing shared by every store page.
export default function Container({ className = "", children }) {

    return (
        <main className={`
            mx-auto min-h-screen max-w-7xl
            px-4 py-6 text-emerald-950
            sm:px-6 lg:px-8 lg:py-10
            ${className}
        `}>
            {children}
        </main>
    );
}
