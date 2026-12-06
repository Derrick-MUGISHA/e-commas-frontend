

import Button from "./Button";
import PageState from "./PageState";
import { getErrorMessage } from "../../utils/format";

// Error panel with a retry button, for any failed query.
export function QueryError({ error, onRetry, title = "Something went wrong" }) {

    return (
        <PageState
            title={title}
            description={getErrorMessage(error, "We couldn't load this page. Please try again.")}
        >
            {onRetry && (
                <Button onClick={() => onRetry()}>
                    Try again
                </Button>
            )}
        </PageState>
    );
}
