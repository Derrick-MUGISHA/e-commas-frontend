import request from '../config/config'

// Users (Admin)
export async function getUsers(params, signal) {
  const { data } = await request.get('/admin/users', { params, signal })
  return { items: data.data, pagination: data.pagination }
}

export async function getUser(id, signal) {
  const { data } = await request.get(`/admin/users/${id}`, { signal })
  return data.data.user
}

export async function updateUserRole({ id, role }) {
  const { data } = await request.patch(`/admin/users/${id}/role`, { role })
  return data.data.user
}
