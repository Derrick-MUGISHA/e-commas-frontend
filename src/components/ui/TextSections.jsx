
// Headed paragraphs for the information pages (about, privacy, terms).
export default function TextSections({ sections }) {

    return (
        <div className="space-y-4">
            {sections.map((section) => (
                <section
                    key={section.title}
                    className="
                        rounded-3xl border border-green-200/60
                        bg-white/75 p-6 shadow-sm backdrop-blur-2xl
                        sm:p-7
                    "
                >
                    <h2 className="text-lg font-bold text-emerald-950">
                        {section.title}
                    </h2>

                    <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
                        {section.body}
                    </p>
                </section>
            ))}
        </div>
    );
}
