
import { Compass, House } from "lucide-react";

import UserLayout from "../layout/UserLayout";
import Container from "../components/ui/Container";
import PageState from "../components/ui/PageState";
import Button from "../components/ui/Button";

export default function NotFoundPage() {

    return (
        <UserLayout>
            <Container>
                <PageState
                    icon={Compass}
                    title="Page not found"
                    description="The link may be broken, or the page may have moved."
                >
                    <Button to="/" icon={House}>Go home</Button>
                    <Button to="/search" variant="secondary">Search products</Button>
                </PageState>
            </Container>
        </UserLayout>
    );
}
