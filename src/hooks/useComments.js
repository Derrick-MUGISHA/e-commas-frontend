import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createComment, deleteComment, getComments, reactToComment, replyToComment } from '../api/Comments/comment'

export function useComments(productId) {
  return useQuery({
    queryKey: ['comments', productId],
    queryFn: ({ signal }) => getComments(productId, signal),
  })
}

// After any change, reload the reviews and the product (its average rating may have moved).
function useCommentMutation(productId, mutationFn) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['comments', productId] })
      queryClient.invalidateQueries({ queryKey: ['public-product', productId] })
    },
  })
}

export function useCreateComment(productId) {
  return useCommentMutation(productId, createComment)
}

export function useReactToComment(productId) {
  return useCommentMutation(productId, reactToComment)
}

export function useReplyToComment(productId) {
  return useCommentMutation(productId, replyToComment)
}

export function useDeleteComment(productId) {
  return useCommentMutation(productId, deleteComment)
}
