
import { Navigate, useLocation } from "react-router-dom";
import { ShieldAlert } from "lucide-react";

import { useMe } from "../../hooks/useAuth";
import UserLayout from "../../layout/UserLayout";
import Container from "../ui/Container";
import PageState from "../ui/PageState";
import Button from "../ui/Button";
import { ListSkeleton } from "../ui/QueryState";

// Shows the page only to signed-in users (and, if given, only to these roles).
export default function RequireAuth({ roles, children }) {

    const { data: user, isPending } = useMe();
    const location = useLocation();

    if (isPending) {
        return (
            <UserLayout>
                <Container>
                    <ListSkeleton label="Checking your session" />
                </Container>
            </UserLayout>
        );
    }

    if (!user) {
        return <Navigate to="/login" replace state={{ from: location }} />;
    }

    if (roles && !roles.includes(user.role)) {
        return (
            <UserLayout>
                <Container>
                    <PageState
                        icon={ShieldAlert}
                        title="You don't have access to this page"
                        description="This area is for another type of account."
                    >
                        <Button to="/">Back to the store</Button>
                    </PageState>
                </Container>
            </UserLayout>
        );
    }

    return children;
}
