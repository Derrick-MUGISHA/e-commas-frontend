
import { useState } from "react";
import { MessageSquareReply, ThumbsDown, ThumbsUp, Trash2 } from "lucide-react";

import { Stars } from "./StarRating";
import Alert from "../ui/Alert";
import Button from "../ui/Button";
import { TextAreaField } from "../ui/FormField";
import { useDeleteComment, useReactToComment, useReplyToComment } from "../../hooks/useComments";
import { formatDate, getErrorMessage } from "../../utils/format";

// One review with its likes, replies and actions.
export default function ReviewItem({ productId, comment, user }) {

    const [replying, setReplying] = useState(false);
    const [reply, setReply] = useState("");

    const react = useReactToComment(productId);
    const sendReply = useReplyToComment(productId);
    const remove = useDeleteComment(productId);

    const canDelete = user && (user.role === "ADMIN" || user.id === comment.author?.id);
    const error = react.error || sendReply.error || remove.error;

    function handleReply(event) {
        event.preventDefault();

        sendReply.mutate(
            { commentId: comment.id, content: reply.trim() },
            {
                onSuccess: () => {
                    setReply("");
                    setReplying(false);
                }
            }
        );
    }

    function handleDelete() {
        if (window.confirm("Delete this review and its replies?")) {
            remove.mutate(comment.id);
        }
    }

    return (
        <li className="border-b border-green-100 py-5 last:border-b-0">

            {/* Author and Rating */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="
                    flex size-9 items-center justify-center rounded-full
                    bg-green-100 text-sm font-bold uppercase text-emerald-700
                ">
                    {comment.author?.name?.charAt(0) || "?"}
                </span>

                <span className="text-sm font-semibold">{comment.author?.name || "Customer"}</span>

                {comment.rating && <Stars value={comment.rating} />}

                <span className="text-xs text-slate-400">{formatDate(comment.createdAt)}</span>
            </div>

            <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-700">
                {comment.content}
            </p>

            {/* Actions */}
            <div className="mt-3 flex flex-wrap items-center gap-1">
                <Button
                    variant="ghost"
                    size="sm"
                    icon={ThumbsUp}
                    disabled={!user}
                    onClick={() => react.mutate({ commentId: comment.id, type: "LIKE" })}
                    aria-label={`Like (${comment.likes})`}
                >
                    {comment.likes}
                </Button>

                <Button
                    variant="ghost"
                    size="sm"
                    icon={ThumbsDown}
                    disabled={!user}
                    onClick={() => react.mutate({ commentId: comment.id, type: "DISLIKE" })}
                    aria-label={`Dislike (${comment.dislikes})`}
                >
                    {comment.dislikes}
                </Button>

                {user && (
                    <Button
                        variant="ghost"
                        size="sm"
                        icon={MessageSquareReply}
                        aria-expanded={replying}
                        onClick={() => setReplying(!replying)}
                    >
                        Reply
                    </Button>
                )}

                {canDelete && (
                    <Button
                        variant="ghost"
                        size="sm"
                        icon={Trash2}
                        loading={remove.isPending}
                        onClick={handleDelete}
                        className="text-red-600 hover:bg-red-50"
                    >
                        Delete
                    </Button>
                )}
            </div>

            {error && (
                <Alert tone="error" className="mt-3">{getErrorMessage(error)}</Alert>
            )}

            {/* Reply Form */}
            {replying && (
                <form onSubmit={handleReply} className="mt-3 space-y-2 pl-4 sm:pl-12">
                    <TextAreaField
                        aria-label="Your reply"
                        rows={2}
                        placeholder="Write a reply"
                        value={reply}
                        onChange={(event) => setReply(event.target.value)}
                    />

                    <div className="flex gap-2">
                        <Button type="submit" size="sm" loading={sendReply.isPending} disabled={!reply.trim()}>
                            Post reply
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => setReplying(false)}>
                            Cancel
                        </Button>
                    </div>
                </form>
            )}

            {/* Replies */}
            {comment.replies?.length > 0 && (
                <ul className="mt-4 space-y-3 border-l-2 border-green-100 pl-4 sm:ml-12">
                    {comment.replies.map((item) => (
                        <li key={item.id}>
                            <p className="text-xs">
                                <span className="font-semibold text-emerald-800">{item.author?.name || "Customer"}</span>
                                <span className="ml-2 text-slate-400">{formatDate(item.createdAt)}</span>
                            </p>
                            <p className="mt-1 whitespace-pre-line text-sm text-slate-700">{item.content}</p>
                        </li>
                    ))}
                </ul>
            )}
        </li>
    );
}
