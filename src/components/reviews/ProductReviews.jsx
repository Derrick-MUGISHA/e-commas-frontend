
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { MessageSquare } from "lucide-react";

import ReviewItem from "./ReviewItem";
import { StarInput, Stars } from "./StarRating";
import Alert from "../ui/Alert";
import Button from "../ui/Button";
import { TextAreaField } from "../ui/FormField";
import { QueryError } from "../ui/QueryState";
import { ReviewListSkeleton } from "../ui/Skeleton";
import { useMe } from "../../hooks/useAuth";
import { useComments, useCreateComment } from "../../hooks/useComments";
import { getErrorMessage, getFieldErrors } from "../../utils/format";

// Reviews tab on the product page: average rating, write a review, list of reviews.
export default function ProductReviews({ product }) {

    const location = useLocation();
    const { data: user } = useMe();
    const { data: comments = [], isPending, isError, error, refetch } = useComments(product.id);
    const createComment = useCreateComment(product.id);

    const [rating, setRating] = useState(0);
    const [content, setContent] = useState("");
    const errors = getFieldErrors(createComment.error);

    function handleSubmit(event) {
        event.preventDefault();

        createComment.mutate(
            { productId: product.id, content: content.trim(), rating: rating || undefined },
            {
                onSuccess: () => {
                    setRating(0);
                    setContent("");
                }
            }
        );
    }

    return (
        <div className="grid gap-8 lg:grid-cols-[18rem_1fr]">

            {/* Summary and Form */}
            <div className="space-y-5">
                <div className="rounded-2xl border border-green-200/60 bg-green-50/60 p-5">
                    <p className="text-xs font-medium uppercase tracking-widest text-emerald-700/70">
                        Average rating
                    </p>

                    <p className="mt-1 text-4xl font-extrabold text-emerald-800">
                        {product.avgRating ?? "—"}
                        <span className="text-base font-semibold text-emerald-700/70"> / 5</span>
                    </p>

                    <Stars value={Number(product.avgRating) || 0} size={18} />

                    <p className="mt-2 text-xs text-slate-500">
                        {product.ratingCount || 0} {product.ratingCount === 1 ? "rating" : "ratings"}
                    </p>
                </div>

                {user ? (
                    <form onSubmit={handleSubmit} className="space-y-3">
                        <h3 className="text-sm font-bold">Write a review</h3>

                        <StarInput value={rating} onChange={setRating} />

                        <TextAreaField
                            aria-label="Your review"
                            placeholder="What did you like or dislike?"
                            value={content}
                            onChange={(event) => setContent(event.target.value)}
                            error={errors.content || errors.rating}
                        />

                        {createComment.isError && !Object.keys(errors).length && (
                            <Alert tone="error">{getErrorMessage(createComment.error)}</Alert>
                        )}

                        <Button
                            type="submit"
                            loading={createComment.isPending}
                            disabled={!content.trim()}
                            className="w-full"
                        >
                            Post review
                        </Button>
                    </form>
                ) : (
                    <p className="text-sm text-slate-600">
                        <Link
                            to="/login"
                            state={{ from: location }}
                            className="font-semibold text-emerald-700 hover:underline"
                        >
                            Log in
                        </Link>{" "}
                        to write a review or reply.
                    </p>
                )}
            </div>

            {/* Review List */}
            <div className="min-w-0">
                {isPending && <ReviewListSkeleton />}

                {isError && <QueryError error={error} onRetry={refetch} />}

                {!isPending && !isError && !comments.length && (
                    <div className="flex flex-col items-center py-10 text-center text-slate-500">
                        <MessageSquare size={32} strokeWidth={1.5} className="text-emerald-600/60" />
                        <p className="mt-3 text-sm">No reviews yet. Be the first to share your thoughts.</p>
                    </div>
                )}

                <ul>
                    {comments.map((comment) => (
                        <ReviewItem
                            key={comment.id}
                            productId={product.id}
                            comment={comment}
                            user={user}
                        />
                    ))}
                </ul>
            </div>
        </div>
    );
}
