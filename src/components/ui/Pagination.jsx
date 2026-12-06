
import { ChevronLeft, ChevronRight } from "lucide-react";

import Button from "./Button";

// Previous / next controls for any paginated API list.
export default function Pagination({ pagination, onChange }) {

    if (!pagination || pagination.pages <= 1) return null;

    const { page, pages, total } = pagination;

    return (
        <nav
            aria-label="Pagination"
            className="
                mt-8 flex flex-wrap items-center
                justify-between gap-3
            "
        >
            <p className="text-sm text-slate-500">
                Page <strong className="text-emerald-900">{page}</strong> of {pages} · {total} total
            </p>

            <div className="flex gap-2">
                <Button
                    variant="secondary"
                    size="sm"
                    icon={ChevronLeft}
                    disabled={!pagination.hasPrevPage}
                    onClick={() => onChange(page - 1)}
                >
                    Previous
                </Button>

                <Button
                    variant="secondary"
                    size="sm"
                    disabled={!pagination.hasNextPage}
                    onClick={() => onChange(page + 1)}
                >
                    Next
                    <ChevronRight size={17} aria-hidden="true" />
                </Button>
            </div>
        </nav>
    );
}
