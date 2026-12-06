
import UserLayout from "../../layout/UserLayout";
import Container from "../../components/ui/Container";
import PageHeader from "../../components/ui/PageHeader";
import TextSections from "../../components/ui/TextSections";
import { privacySections } from "../../data/pages";

export default function PrivacyPage() {

    return (
        <UserLayout>
            <Container>
                <PageHeader
                    title="Privacy policy"
                    description="What we keep about you, and why."
                />

                <TextSections sections={privacySections} />
            </Container>
        </UserLayout>
    );
}
