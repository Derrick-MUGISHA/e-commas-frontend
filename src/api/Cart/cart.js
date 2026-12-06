import request from '../config/config'

export async function getCart(signal) {
  const { data } = await request.get('/auth/cart', { signal })
  return data.data.cart
}

export async function addCartItem({ productId, variantId, quantity }) {
  const { data } = await request.post('/auth/cart/items', { productId, variantId, quantity })
  return data.data.cart
}

export async function updateCartItem({ itemId, quantity }) {
  const { data } = await request.patch(`/auth/cart/items/${itemId}`, { quantity })
  return data.data.cart
}

export async function removeCartItem(itemId) {
  const { data } = await request.delete(`/auth/cart/items/${itemId}`)
  return data.data.cart
}

export async function clearCart() {
  const { data } = await request.delete('/auth/cart')
  return data
}
