
import { useState } from "react";
import { LayoutGrid, Pencil, Plus, Trash2 } from "lucide-react";

import DashboardLayout from "../../layout/DashboardLayout";
import PageHeader from "../../components/ui/PageHeader";
import PageState from "../../components/ui/PageState";
import Card from "../../components/ui/Card";
import Alert from "../../components/ui/Alert";
import Button from "../../components/ui/Button";
import { TextField } from "../../components/ui/FormField";
import { QueryError } from "../../components/ui/QueryState";
import { RowListSkeleton } from "../../components/ui/Skeleton";
import { useCategories, useCreateCategory, useDeleteCategory, useUpdateCategory } from "../../hooks/useCategories";
import { useForm } from "../../hooks/useForm";
import { getErrorMessage, getFieldErrors } from "../../utils/format";

export default function CategoriesAdminPage() {

    const { data: categories = [], isPending, isError, error, refetch } = useCategories();
    const deleteCategory = useDeleteCategory();
    const [editingId, setEditingId] = useState(null);

    function handleDelete(category) {
        if (window.confirm(`Delete the "${category.name}" category?`)) {
            deleteCategory.mutate(category.id);
        }
    }

    return (
        <DashboardLayout>
            <PageHeader title="Categories" description="Group products so shoppers can find them." />

            <Card title="New category" className="mb-6">
                <CategoryForm />
            </Card>

            {deleteCategory.isError && (
                <Alert tone="error" className="mb-4">{getErrorMessage(deleteCategory.error)}</Alert>
            )}

            {isPending && <RowListSkeleton label="Loading categories" actions={2} />}

            {isError && <QueryError error={error} onRetry={refetch} />}

            {!isPending && !isError && !categories.length && (
                <PageState icon={LayoutGrid} title="No categories yet" description="Create the first one above." />
            )}

            {categories.length > 0 && (
                <Card className="p-0!">
                    <ul className="divide-y divide-green-100">
                        {categories.map((category) => (
                            <li key={category.id} className="p-4 sm:px-6">
                                {editingId === category.id ? (
                                    <CategoryForm category={category} onDone={() => setEditingId(null)} />
                                ) : (
                                    <div className="flex flex-wrap items-center gap-3">
                                        <div className="min-w-0 flex-1">
                                            <p className="font-semibold">{category.name}</p>
                                            {category.description && <p className="text-sm text-slate-500">{category.description}</p>}
                                        </div>

                                        <Button variant="ghost" size="sm" icon={Pencil} onClick={() => setEditingId(category.id)}>
                                            Edit
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            icon={Trash2}
                                            disabled={deleteCategory.isPending}
                                            onClick={() => handleDelete(category)}
                                            className="text-red-600 hover:bg-red-50"
                                        >
                                            Delete
                                        </Button>
                                    </div>
                                )}
                            </li>
                        ))}
                    </ul>
                </Card>
            )}
        </DashboardLayout>
    );
}


// Create a category, or edit one when `category` is given.
function CategoryForm({ category, onDone }) {

    const createCategory = useCreateCategory();
    const updateCategory = useUpdateCategory();
    const mutation = category ? updateCategory : createCategory;

    const { values, handleChange, reset } = useForm({
        name: category?.name || "",
        description: category?.description || ""
    });
    const errors = getFieldErrors(mutation.error);

    function handleSubmit(event) {
        event.preventDefault();

        const body = { name: values.name.trim(), description: values.description.trim() || undefined };

        mutation.mutate(category ? { id: category.id, ...body } : body, {
            onSuccess: () => (category ? onDone() : reset())
        });
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="space-y-3">
            <div className="grid gap-3 sm:grid-cols-[1fr_2fr]">
                <TextField label="Name" name="name" required value={values.name} onChange={handleChange} error={errors.name} />
                <TextField label="Description (optional)" name="description" value={values.description} onChange={handleChange} error={errors.description} />
            </div>

            {mutation.isError && !Object.keys(errors).length && (
                <Alert tone="error">{getErrorMessage(mutation.error)}</Alert>
            )}

            <div className="flex gap-2">
                <Button type="submit" size="sm" icon={category ? undefined : Plus} loading={mutation.isPending} disabled={!values.name.trim()}>
                    {category ? "Save" : "Add category"}
                </Button>
                {category && <Button variant="ghost" size="sm" onClick={onDone}>Cancel</Button>}
            </div>
        </form>
    );
}
