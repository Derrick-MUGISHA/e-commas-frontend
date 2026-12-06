
import UserLayout from "../../layout/UserLayout";
import Container from "../../components/ui/Container";
import PageHeader from "../../components/ui/PageHeader";
import TextSections from "../../components/ui/TextSections";
import { termsSections } from "../../data/pages";

export default function TermsPage() {

    return (
        <UserLayout>
            <Container>
                <PageHeader
                    title="Terms of service"
                    description="The rules for shopping and selling on E-Commas."
                />

                <TextSections sections={termsSections} />
            </Container>
        </UserLayout>
    );
}
