
import { ChevronDown, Headset } from "lucide-react";

import UserLayout from "../../layout/UserLayout";
import Container from "../../components/ui/Container";
import PageHeader from "../../components/ui/PageHeader";
import Button from "../../components/ui/Button";
import { faqs } from "../../data/pages";

export default function FaqPage() {

    return (
        <UserLayout>
            <Container>
                <PageHeader
                    title="Frequently asked questions"
                    description="Quick answers about accounts, orders, payment and selling."
                    actions={<Button to="/contact" variant="secondary" icon={Headset}>Still need help?</Button>}
                />

                {/* <details> opens and closes without any JavaScript. */}
                <div className="space-y-3">
                    {faqs.map((faq) => (
                        <details
                            key={faq.question}
                            className="
                                group rounded-2xl border border-green-200/60
                                bg-white/80 shadow-sm backdrop-blur-xl
                                open:border-green-300
                            "
                        >
                            <summary className="
                                flex cursor-pointer list-none items-center
                                justify-between gap-4 p-5 font-semibold
                                [&::-webkit-details-marker]:hidden
                            ">
                                {faq.question}
                                <ChevronDown
                                    size={18}
                                    aria-hidden="true"
                                    className="shrink-0 text-emerald-600 transition-transform group-open:rotate-180"
                                />
                            </summary>

                            <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600">
                                {faq.answer}
                            </p>
                        </details>
                    ))}
                </div>
            </Container>
        </UserLayout>
    );
}
