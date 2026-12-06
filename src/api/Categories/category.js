import request from '../config/config'

export async function getCategories(signal) {
  const { data } = await request.get('/categories', { params: { page: 1, limit: 100 }, signal })
  return data.data
}

export async function createCategory(body) {
  const { data } = await request.post('/categories', body)
  return data.data.category
}

export async function updateCategory({ id, ...body }) {
  const { data } = await request.put(`/categories/${id}`, body)
  return data.data.category
}

export async function deleteCategory(id) {
  const { data } = await request.delete(`/categories/${id}`)
  return data
}
