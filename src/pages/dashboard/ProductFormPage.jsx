
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Eye, PackageOpen } from "lucide-react";

import DashboardLayout from "../../layout/DashboardLayout";
import PageHeader from "../../components/ui/PageHeader";
import PageState from "../../components/ui/PageState";
import Alert from "../../components/ui/Alert";
import Button from "../../components/ui/Button";
import { QueryError } from "../../components/ui/QueryState";
import { ProductEditSkeleton } from "../../components/ui/Skeleton";
import ProductForm from "../../components/products/ProductForm";
import ProductImages from "../../components/products/ProductImages";
import { useProduct } from "../../hooks/useProducts";
import { useCreateProduct, useUpdateProduct } from "../../hooks/useProductAdmin";

// /dashboard/products/new and /dashboard/products/:id/edit
export default function ProductFormPage() {

    const { id } = useParams();

    return (
        <DashboardLayout>
            <Button to="/dashboard/products" variant="secondary" icon={ArrowLeft} className="mb-6">
                All products
            </Button>

            {id ? <EditProduct id={id} /> : <NewProduct />}
        </DashboardLayout>
    );
}


function NewProduct() {

    const navigate = useNavigate();
    const createProduct = useCreateProduct();

    return (
        <>
            <PageHeader
                title="Add a product"
                description="Save the details first. You'll add photos on the next step."
            />

            <ProductForm
                mutation={createProduct}
                onSaved={(product) => navigate(`/dashboard/products/${product.id}/edit`, {
                    replace: true,
                    state: { created: true }
                })}
            />
        </>
    );
}


function EditProduct({ id }) {

    const { state } = useLocation();
    const { data: product, isPending, isError, error, refetch } = useProduct(id);
    const updateProduct = useUpdateProduct();
    const missing = [400, 404].includes(error?.response?.status);

    if (isPending) return <ProductEditSkeleton />;

    if (missing) {
        return (
            <PageState icon={PackageOpen} title="Product not found" description="It may have been deleted.">
                <Button to="/dashboard/products">Back to products</Button>
            </PageState>
        );
    }

    if (isError) return <QueryError error={error} onRetry={refetch} />;

    return (
        <>
            <PageHeader
                title={product.name}
                description={product.galleryComplete ? "Edit details, photos and cover image." : "Add at least 4 photos so shoppers can see the product from every side."}
                actions={<Button to={`/products/${product.id}`} variant="secondary" size="sm" icon={Eye}>View in store</Button>}
            />

            {state?.created && (
                <Alert tone="success" title="Product created" className="mb-6">
                    Now upload at least 4 photos (front, back, left, right…) so it looks complete in the store.
                </Alert>
            )}

            <div className="space-y-6">
                <ProductImages product={product} />
                <ProductForm key={product.id} product={product} mutation={updateProduct} />
            </div>
        </>
    );
}
