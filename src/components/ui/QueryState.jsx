
import { AlertCircle, RefreshCw } from "lucide-react";

import Button from "./Button";
import PageState from "./PageState";
import { getErrorMessage } from "../../utils/format";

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
