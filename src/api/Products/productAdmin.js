import request from '../config/config'

// Product Management: admins, or sellers for products in their own shop.
const ADMIN_PRODUCTS = '/admin/products'

export async function createProduct(body) {
  const { data } = await request.post(ADMIN_PRODUCTS, body)
  return data.data.product
}

export async function updateProduct({ id, ...body }) {
  const { data } = await request.patch(`${ADMIN_PRODUCTS}/${id}`, body)
  return data.data.product
}

export async function deleteProduct(id) {
  const { data } = await request.delete(`${ADMIN_PRODUCTS}/${id}`)
  return data
}

// images: File[], views: string[] (one per image), thumbnail: optional File
export async function uploadProductImages({ id, images, views, thumbnail }) {
  const form = new FormData()
  images.forEach(file => form.append('images', file))
  if (views?.length) form.append('views', views.join(','))
  if (thumbnail) form.append('thumbnail', thumbnail)

  const { data } = await request.post(`${ADMIN_PRODUCTS}/${id}/images`, form)
  return data.data.product
}

export async function deleteProductImage({ id, imageId }) {
  const { data } = await request.delete(`${ADMIN_PRODUCTS}/${id}/images/${imageId}`)
  return data.data.product
}

// Pass exactly one of: file, url or imageId.
export async function setProductThumbnail({ id, file, url, imageId }) {
  let body = { url, imageId }

  if (file) {
    body = new FormData()
    body.append('thumbnail', file)
  }

  const { data } = await request.patch(`${ADMIN_PRODUCTS}/${id}/thumbnail`, body)
  return data.data.product
}
