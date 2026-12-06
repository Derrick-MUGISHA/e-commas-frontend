import request from '../config/config'

export async function getComments(productId, signal) {
  const { data } = await request.get('/public/comments', { params: { productId }, signal })
  return data.data.comments
}

export async function createComment({ productId, content, rating }) {
  const { data } = await request.post('/public/comments', { productId, content, rating })
  return data.data.comment
}

export async function reactToComment({ commentId, type }) {
  const { data } = await request.post(`/public/comments/${commentId}/react`, { type })
  return data.data
}

export async function replyToComment({ commentId, content }) {
  const { data } = await request.post(`/public/comments/${commentId}/replies`, { content })
  return data.data.reply
}

export async function deleteComment(commentId) {
  const { data } = await request.delete(`/public/comments/${commentId}`)
  return data
}
