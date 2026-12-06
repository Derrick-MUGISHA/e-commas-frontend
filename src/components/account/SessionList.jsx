
import { useNavigate } from "react-router-dom";
import { LogOut, Monitor, Smartphone } from "lucide-react";

import Alert from "../ui/Alert";
import Button from "../ui/Button";
import { QueryError } from "../ui/QueryState";
import { SessionListSkeleton } from "../ui/Skeleton";
import { useLogoutAll, useSessions } from "../../hooks/useAuth";
import { formatDate, getErrorMessage } from "../../utils/format";

// "Chrome on Linux" from a user-agent string, good enough for a device list.
function describeDevice(userAgent = "") {
    const browser = ["Edg", "Firefox", "Chrome", "Safari"].find((name) => userAgent.includes(name));
    const system = ["Android", "iPhone", "Windows", "Mac OS", "Linux"].find((name) => userAgent.includes(name));

    if (!browser && !system) return "Unknown device";
    return [browser === "Edg" ? "Edge" : browser, system && `on ${system}`].filter(Boolean).join(" ");
}

export default function SessionList() {

    const navigate = useNavigate();
    const { data: sessions = [], isPending, isError, error, refetch } = useSessions();
    const logoutAll = useLogoutAll();

    function handleLogoutAll() {
        if (window.confirm("Sign out on every device, including this one?")) {
            logoutAll.mutate(undefined, {
                onSuccess: () => navigate("/login", { replace: true, state: { message: "You were signed out on every device." } })
            });
        }
    }

    return (
        <div className="space-y-4">
            {isPending && <SessionListSkeleton />}

            {isError && <QueryError error={error} onRetry={refetch} />}

            <ul className="divide-y divide-green-100">
                {sessions.map((session) => {
                    const mobile = /Android|iPhone/.test(session.userAgent || "");
                    const Icon = mobile ? Smartphone : Monitor;

                    return (
                        <li key={session.id} className="flex items-center gap-3 py-3 first:pt-0">
                            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-green-50 text-emerald-700">
                                <Icon size={18} aria-hidden="true" />
                            </span>

                            <span className="min-w-0 text-sm">
                                <span className="block font-semibold">{describeDevice(session.userAgent)}</span>
                                <span className="text-xs text-slate-500">Signed in {formatDate(session.createdAt)}</span>
                            </span>
                        </li>
                    );
                })}
            </ul>

            {logoutAll.isError && <Alert tone="error">{getErrorMessage(logoutAll.error)}</Alert>}

            <Button variant="danger" icon={LogOut} loading={logoutAll.isPending} onClick={handleLogoutAll}>
                Sign out everywhere
            </Button>
        </div>
    );
}
