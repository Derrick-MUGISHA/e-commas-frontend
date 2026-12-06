
import { ArrowLeft } from "lucide-react";

import UserLayout from "../../layout/UserLayout";
import Container from "../../components/ui/Container";
import PageHeader from "../../components/ui/PageHeader";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import ChangePasswordForm from "../../components/account/ChangePasswordForm";
import SessionList from "../../components/account/SessionList";

// Password and signed-in devices.
export default function SettingsPage() {

    return (
        <UserLayout>
            <Container>
                <PageHeader
                    title="Settings"
                    description="Keep your account secure."
                    actions={<Button to="/profile" variant="secondary" icon={ArrowLeft}>My account</Button>}
                />

                <div className="grid items-start gap-6 lg:grid-cols-2">
                    <Card title="Change password" description="Other devices are signed out when you change it.">
                        <ChangePasswordForm />
                    </Card>

                    <Card title="Signed-in devices" description="Every place your account is currently signed in.">
                        <SessionList />
                    </Card>
                </div>
            </Container>
        </UserLayout>
    );
}
