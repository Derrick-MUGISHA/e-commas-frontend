
import { AlertCircle, RefreshCw } from "lucide-react";

import Button from "./Button";
import PageState from "./PageState";
import { getErrorMessage } from "../../utils/format";

// Skeleton rows shown while a list loads.
export function ListSkeleton({ rows = 4, label = "Loading" }) {

    return (
        <div role="status" aria-label={label} className="space-y-3">
            {Array.from({ length: rows }, (_, index) => (
                <div
                    key={index}
                    aria-hidden="true"
                    className="
                        h-20 rounded-2xl border border-green-100
                        bg-white/70 motion-safe:animate-pulse
                    "
                />
            ))}
        </div>
    );
}

// Error panel with a retry button, for any failed query.
export function QueryError({ error, onRetry, title = "Something went wrong" }) {

    return (
        <PageState
            icon={AlertCircle}
            title={title}
            description={getErrorMessage(error, "We couldn't load this page. Please try again.")}
        >
            {onRetry && (
                <Button icon={RefreshCw} onClick={() => onRetry()}>
                    Try again
                </Button>
            )}
        </PageState>
    );
}
