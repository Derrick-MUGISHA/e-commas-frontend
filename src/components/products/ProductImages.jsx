
import { useState } from "react";
import { ImagePlus, Star, Trash2, Upload } from "lucide-react";

import Card from "../ui/Card";
import Alert from "../ui/Alert";
import Button from "../ui/Button";
import Badge from "../ui/Badge";
import { SelectField, TextField } from "../ui/FormField";
import { useDeleteProductImage, useSetProductThumbnail, useUploadProductImages } from "../../hooks/useProductAdmin";
import { imageViews } from "../../data/dashboard";
import { getErrorMessage } from "../../utils/format";

const MIN_IMAGES = 4;
const MAX_IMAGES = 10;

const fileInputClass = `
    block w-full cursor-pointer rounded-xl border border-dashed border-green-300/70
    bg-green-50/40 p-3 text-sm text-emerald-900
    file:mr-3 file:cursor-pointer file:rounded-lg file:border-0
    file:bg-emerald-600 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white
`;

// Gallery (4 to 10 photos, each labelled with a view) and the square thumbnail of a product.
export default function ProductImages({ product }) {

    const images = product.images || [];

    const upload = useUploadProductImages();
    const removeImage = useDeleteProductImage();
    const setThumbnail = useSetProductThumbnail();

    const [files, setFiles] = useState([]);
    const [views, setViews] = useState([]);
    const [thumbnailFile, setThumbnailFile] = useState(null);
    const [thumbnailUrl, setThumbnailUrl] = useState("");

    const missing = Math.max(0, MIN_IMAGES - images.length - files.length);
    const tooMany = images.length + files.length > MAX_IMAGES;
    const error = upload.error || removeImage.error || setThumbnail.error;

    // Suggest views that are not used yet: FRONT, BACK, LEFT, RIGHT...
    function handleFilesChange(event) {
        const selected = Array.from(event.target.files || []);
        const used = new Set(images.map((image) => image.view));
        const free = imageViews.filter((view) => !used.has(view) && view !== "OTHER");

        setFiles(selected);
        setViews(selected.map((_, index) => free[index] || "OTHER"));
    }

    function handleUpload(event) {
        event.preventDefault();

        upload.mutate(
            { id: product.id, images: files, views },
            {
                onSuccess: () => {
                    setFiles([]);
                    setViews([]);
                    event.target.reset();
                }
            }
        );
    }

    function handleDelete(image) {
        if (window.confirm("Delete this photo?")) {
            removeImage.mutate({ id: product.id, imageId: image.id });
        }
    }

    function handleThumbnail(event) {
        event.preventDefault();

        setThumbnail.mutate(
            thumbnailFile
                ? { id: product.id, file: thumbnailFile }
                : { id: product.id, url: thumbnailUrl.trim() },
            {
                onSuccess: () => {
                    setThumbnailFile(null);
                    setThumbnailUrl("");
                    event.target.reset();
                }
            }
        );
    }

    return (
        <div className="space-y-6">
            {error && <Alert tone="error">{getErrorMessage(error)}</Alert>}

            {/* Gallery */}
            <Card
                title="Photos"
                description={`Shoppers see these on the product page. Keep between ${MIN_IMAGES} and ${MAX_IMAGES}.`}
                actions={<Badge tone={images.length >= MIN_IMAGES ? "green" : "amber"}>{images.length} / {MAX_IMAGES}</Badge>}
            >
                {!images.length && (
                    <p className="text-sm text-slate-500">No photos yet. Upload at least {MIN_IMAGES} below.</p>
                )}

                <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
                    {images.map((image) => (
                        <li key={image.id} className="overflow-hidden rounded-2xl border border-green-200/60 bg-white">
                            <div className="relative aspect-square bg-green-50">
                                <img src={image.url} alt={`${image.view} view`} className="size-full object-contain" />
                                <span className="absolute left-2 top-2">
                                    <Badge>{image.view}</Badge>
                                </span>
                            </div>

                            <div className="flex justify-between gap-1 p-2">
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    icon={Star}
                                    disabled={setThumbnail.isPending}
                                    onClick={() => setThumbnail.mutate({ id: product.id, imageId: image.id })}
                                >
                                    Use as cover
                                </Button>

                                <Button
                                    variant="ghost"
                                    size="sm"
                                    icon={Trash2}
                                    aria-label="Delete photo"
                                    title={images.length <= MIN_IMAGES ? `A product needs at least ${MIN_IMAGES} photos` : "Delete photo"}
                                    disabled={images.length <= MIN_IMAGES || removeImage.isPending}
                                    onClick={() => handleDelete(image)}
                                    className="text-red-600 hover:bg-red-50"
                                />
                            </div>
                        </li>
                    ))}
                </ul>

                {/* Upload */}
                <form onSubmit={handleUpload} className="mt-6 space-y-4 border-t border-green-100 pt-6">
                    <h3 className="flex items-center gap-2 text-sm font-bold">
                        <ImagePlus size={17} aria-hidden="true" />
                        Add photos
                    </h3>

                    <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        multiple
                        aria-label="Choose photos"
                        onChange={handleFilesChange}
                        className={fileInputClass}
                    />

                    <p className="text-xs text-slate-500">JPG, PNG or WEBP, up to 5 MB each.</p>

                    {files.length > 0 && (
                        <ul className="grid gap-3 sm:grid-cols-2">
                            {files.map((file, index) => (
                                <li key={file.name + index} className="flex items-end gap-3 rounded-xl bg-green-50/60 p-3">
                                    <span className="min-w-0 flex-1 truncate pb-3 text-sm">{file.name}</span>
                                    <SelectField
                                        aria-label={`View for ${file.name}`}
                                        options={imageViews.map((view) => ({ value: view, label: view }))}
                                        value={views[index]}
                                        onChange={(event) => setViews(views.map((view, i) => (i === index ? event.target.value : view)))}
                                    />
                                </li>
                            ))}
                        </ul>
                    )}

                    {files.length > 0 && missing > 0 && (
                        <Alert tone="info">Choose {missing} more {missing === 1 ? "photo" : "photos"}: a product needs at least {MIN_IMAGES}.</Alert>
                    )}

                    {tooMany && (
                        <Alert tone="error">That's too many. A product can have at most {MAX_IMAGES} photos.</Alert>
                    )}

                    <Button
                        type="submit"
                        icon={Upload}
                        loading={upload.isPending}
                        disabled={!files.length || missing > 0 || tooMany}
                    >
                        Upload {files.length || ""} {files.length === 1 ? "photo" : "photos"}
                    </Button>
                </form>
            </Card>

            {/* Thumbnail */}
            <Card title="Cover image" description="The square picture shown in product lists. Pick a photo above, or set one here.">
                <div className="flex flex-wrap items-start gap-6">
                    <span className="flex size-32 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-green-200/60 bg-green-50 text-xs text-slate-400">
                        {product.thumbnail ? <img src={product.thumbnail} alt="Current cover" className="size-full object-cover" /> : "No cover yet"}
                    </span>

                    <form onSubmit={handleThumbnail} className="min-w-0 flex-1 space-y-3">
                        <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            aria-label="Upload a cover image"
                            onChange={(event) => setThumbnailFile(event.target.files?.[0] || null)}
                            className={fileInputClass}
                        />

                        <TextField
                            label="…or an image URL"
                            type="url"
                            placeholder="https://…"
                            value={thumbnailUrl}
                            disabled={Boolean(thumbnailFile)}
                            onChange={(event) => setThumbnailUrl(event.target.value)}
                        />

                        <Button
                            type="submit"
                            variant="secondary"
                            loading={setThumbnail.isPending}
                            disabled={!thumbnailFile && !thumbnailUrl.trim()}
                        >
                            Set cover image
                        </Button>
                    </form>
                </div>
            </Card>
        </div>
    );
}
