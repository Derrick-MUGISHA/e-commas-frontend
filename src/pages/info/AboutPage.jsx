
import { Store, UserPlus } from "lucide-react";

import UserLayout from "../../layout/UserLayout";
import Container from "../../components/ui/Container";
import PageHeader from "../../components/ui/PageHeader";
import Button from "../../components/ui/Button";
import TextSections from "../../components/ui/TextSections";
import { aboutHighlights, aboutSections } from "../../data/pages";

export default function AboutPage() {

    return (
        <UserLayout>
            <Container>
                <PageHeader
                    title="About E-Commas"
                    description="A marketplace where independent shops sell, and you buy from all of them in one place."
                    actions={
                        <>
                            <Button to="/shops" variant="secondary" icon={Store}>Browse shops</Button>
                            <Button to="/register" icon={UserPlus}>Join</Button>
                        </>
                    }
                />

                {/* Highlights */}
                <ul className="mb-6 grid gap-4 sm:grid-cols-3">
                    {aboutHighlights.map((item) => (
                        <li
                            key={item.label}
                            className="
                                rounded-2xl border border-green-200/60
                                bg-linear-to-br from-white/80 to-green-50/70
                                p-5 shadow-sm backdrop-blur-xl
                            "
                        >
                            <p className="text-2xl font-extrabold text-emerald-800">{item.value}</p>
                            <p className="mt-1 text-sm text-slate-600">{item.label}</p>
                        </li>
                    ))}
                </ul>

                <TextSections sections={aboutSections} />
            </Container>
        </UserLayout>
    );
}
