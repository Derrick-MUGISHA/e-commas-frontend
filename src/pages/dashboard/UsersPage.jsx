
import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Search, Users } from "lucide-react";

import DashboardLayout from "../../layout/DashboardLayout";
import PageHeader from "../../components/ui/PageHeader";
import PageState from "../../components/ui/PageState";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Badge from "../../components/ui/Badge";
import Pagination from "../../components/ui/Pagination";
import { SelectField, TextField } from "../../components/ui/FormField";
import { QueryError } from "../../components/ui/QueryState";
import { RowListSkeleton } from "../../components/ui/Skeleton";
import { useUsers } from "../../hooks/useUsers";
import { cleanParams, useQueryParams } from "../../hooks/useQueryParams";
import { roles } from "../../data/dashboard";
import { formatDay } from "../../utils/format";

export default function UsersPage() {

    const [filters, setFilters] = useQueryParams({ search: "", role: "", verified: "", page: "1" });
    const [text, setText] = useState(filters.search);
    const { data, isPending, isError, error, refetch } = useUsers(cleanParams(filters));
    const users = data?.items || [];

    function handleSearch(event) {
        event.preventDefault();
        setFilters({ search: text.trim() });
    }

    return (
        <DashboardLayout>
            <PageHeader
                title="Users"
                description={data && `${data.pagination.total} accounts`}
            />

            {/* Filters */}
            <Card className="mb-6">
                <form onSubmit={handleSearch} className="grid items-end gap-3 sm:grid-cols-[2fr_1fr_1fr_auto]">
                    <TextField
                        label="Email"
                        type="search"
                        placeholder="Search by email"
                        value={text}
                        onChange={(event) => setText(event.target.value)}
                    />

                    <SelectField
                        label="Role"
                        placeholder="All roles"
                        options={roles}
                        value={filters.role}
                        onChange={(event) => setFilters({ role: event.target.value })}
                    />

                    <SelectField
                        label="Email verified"
                        placeholder="Any"
                        options={[{ value: "true", label: "Verified" }, { value: "false", label: "Not verified" }]}
                        value={filters.verified}
                        onChange={(event) => setFilters({ verified: event.target.value })}
                    />

                    <Button type="submit" variant="secondary" icon={Search}>Search</Button>
                </form>
            </Card>

            {isPending && <RowListSkeleton label="Loading users" actions={1} />}

            {isError && <QueryError error={error} onRetry={refetch} />}

            {data && !users.length && (
                <PageState icon={Users} title="No users found" description="Try other filters." />
            )}

            {users.length > 0 && (
                <Card className="p-0!">
                    <ul className="divide-y divide-green-100">
                        {users.map((user) => (
                            <li key={user.id}>
                                <Link
                                    to={`/dashboard/users/${user.id}`}
                                    className="flex flex-wrap items-center gap-x-4 gap-y-1 p-4 transition-colors hover:bg-green-50/60 sm:px-6"
                                >
                                    <span className="min-w-0 flex-1">
                                        <span className="block truncate font-semibold">{user.email}</span>
                                        <span className="text-xs text-slate-500">
                                            Joined {formatDay(user.createdAt)} · {user.orderCount} orders
                                            {user.shop && ` · Shop: ${user.shop.name}`}
                                        </span>
                                    </span>

                                    {!user.emailVerified && <Badge tone="amber">Unverified</Badge>}
                                    <Badge tone={user.role === "ADMIN" ? "blue" : "green"}>
                                        {roles.find((role) => role.value === user.role)?.label}
                                    </Badge>
                                    <ChevronRight size={18} className="text-emerald-600" aria-hidden="true" />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </Card>
            )}

            <Pagination pagination={data?.pagination} onChange={(page) => setFilters({ page })} />
        </DashboardLayout>
    );
}
