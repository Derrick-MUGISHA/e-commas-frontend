import request from '../config/config'

// Buy one product now (skips the cart) and pay with the card in the same request.
export async function buyNow(body) {
  const { data } = await request.post('/auth/orders/buy', body)
  return data.data
}

// Turn the cart into an order and pay for it.
export async function checkoutCart(body) {
  const { data } = await request.post('/auth/orders', body)
  return data.data
}

export async function getMyOrders(params, signal) {
  const { data } = await request.get('/auth/orders', { params, signal })
  return { items: data.data, pagination: data.pagination }
}

export async function getAllOrders(params, signal) {
  const { data } = await request.get('/auth/orders/admin/all', { params, signal })
  return { items: data.data, pagination: data.pagination }
}

export async function getOrder(id, signal) {
  const { data } = await request.get(`/auth/orders/${id}`, { signal })
  return data.data.order
}

export async function payOrder({ id, card }) {
  const { data } = await request.post(`/auth/orders/${id}/pay`, { card })
  return data.data
}

export async function cancelOrder(id) {
  const { data } = await request.post(`/auth/orders/${id}/cancel`)
  return data.data
}

export async function updateOrderStatus({ id, status }) {
  const { data } = await request.patch(`/auth/orders/${id}/status`, { status })
  return data.data.order
}
