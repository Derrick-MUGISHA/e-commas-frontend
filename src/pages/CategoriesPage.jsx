
import { Link } from "react-router-dom";
import { ArrowUpRight, LayoutGrid } from "lucide-react";

import UserLayout from "../layout/UserLayout";
import Container from "../components/ui/Container";
import PageHeader from "../components/ui/PageHeader";
import PageState from "../components/ui/PageState";
import { QueryError } from "../components/ui/QueryState";
import { TileGridSkeleton } from "../components/ui/Skeleton";
import { useCategories } from "../hooks/useCategories";

export default function CategoriesPage() {

    const { data: categories = [], isPending, isError, error, refetch } = useCategories();

    return (
        <UserLayout>
            <Container>
                <PageHeader
                    title="Categories"
                    description="Pick a category to see its products."
                />

                {isPending && <TileGridSkeleton label="Loading categories" icon="size-12 rounded-xl" arrow />}

                {isError && <QueryError error={error} onRetry={refetch} />}

                {!isPending && !isError && !categories.length && (
                    <PageState
                        icon={LayoutGrid}
                        title="No categories yet"
                        description="Categories will appear here once they are added."
                    />
                )}

                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {categories.map((category) => (
                        <li key={category.id}>
                            <Link
                                to={`/categories/${category.id}`}
                                className="
                                    group flex h-full items-start gap-4
                                    rounded-2xl border border-green-200/60
                                    bg-white/80 p-5 shadow-sm
                                    backdrop-blur-xl transition-all duration-300
                                    hover:-translate-y-1 hover:border-green-400/50
                                    hover:shadow-lg hover:shadow-green-900/10
                                "
                            >
                                <span className="
                                    flex size-12 shrink-0 items-center justify-center
                                    rounded-xl bg-green-100 text-emerald-700
                                ">
                                    <LayoutGrid size={22} aria-hidden="true" />
                                </span>

                                <span className="min-w-0 flex-1">
                                    <span className="block font-bold capitalize">
                                        {category.name.toLowerCase()}
                                    </span>

                                    {category.description && (
                                        <span className="mt-1 block text-sm text-slate-500">
                                            {category.description}
                                        </span>
                                    )}
                                </span>

                                <ArrowUpRight
                                    size={18}
                                    aria-hidden="true"
                                    className="shrink-0 text-emerald-600 transition-transform group-hover:translate-x-0.5"
                                />
                            </Link>
                        </li>
                    ))}
                </ul>
            </Container>
        </UserLayout>
    );
}
