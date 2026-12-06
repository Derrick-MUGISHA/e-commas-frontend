import request from '../config/config'

export async function getShops(params, signal) {
  const { data } = await request.get('/shops', { params, signal })
  return { items: data.data, pagination: data.pagination }
}

export async function getShop(idOrSlug, signal) {
  const { data } = await request.get(`/shops/${encodeURIComponent(idOrSlug)}`, { signal })
  return data.data.shop
}

export async function getShopProducts(idOrSlug, params, signal) {
  const { data } = await request.get(`/shops/${encodeURIComponent(idOrSlug)}/products`, { params, signal })
  return { items: data.data, pagination: data.pagination }
}

export async function openShop(body) {
  const { data } = await request.post('/shops', body)
  return data.data.shop
}

// Returns { shop, stats } for the signed-in seller.
export async function getMyShop(signal) {
  const { data } = await request.get('/shops/me', { signal })
  return data.data
}

export async function updateMyShop(body) {
  const { data } = await request.patch('/shops/me', body)
  return data.data.shop
}

export async function getMyShopOrders(params, signal) {
  const { data } = await request.get('/shops/me/orders', { params, signal })
  return { items: data.data, pagination: data.pagination }
}

export async function setShopStatus({ id, status }) {
  const { data } = await request.patch(`/shops/${id}/status`, { status })
  return data.data.shop
}
