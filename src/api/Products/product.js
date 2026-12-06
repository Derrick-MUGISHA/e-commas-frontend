import request from '../config/config'

export async function getPublicProducts(signal) {
  const products = []
  let page = 1

  while (true) {
    const { data } = await request.get('/public/products', {
      params: { page, limit: 100, sort: 'newest' },
      signal,
    })

    products.push(...data.data)
    if (!data.pagination.hasNextPage) return products
    page += 1
  }
}

// One page of products. params: page, limit, sort, search, categoryId, shopId, brand, minPrice, maxPrice, inStock
export async function browseProducts(params, signal) {
  const { data } = await request.get('/public/products', { params, signal })
  return { items: data.data, pagination: data.pagination }
}

export async function getProductsByCategory(categoryId, params, signal) {
  const { data } = await request.get(`/public/products/category/${encodeURIComponent(categoryId)}`, { params, signal })
  return { items: data.data, pagination: data.pagination }
}

export async function getPublicProduct(id, signal) {
  const { data } = await request.get(`/public/products/${encodeURIComponent(id)}`, { signal })
  return data.data.product
}
