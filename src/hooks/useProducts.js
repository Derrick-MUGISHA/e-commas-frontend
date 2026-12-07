import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { browseProducts, getProductsByCategory, getPublicProduct, getPublicProducts } from '../api/Products/product'

export const productsQuery = {
  queryKey: ['public-products', 'all'],
  queryFn: ({ signal }) => getPublicProducts(signal),
  staleTime: 60 * 1000,
}

export function useProducts() {
  return useQuery(productsQuery)
}

// One page of products with filters (search, category, shop, price, stock, sort).
export function useBrowseProducts(params, options = {}) {
  return useQuery({
    queryKey: ['public-products', params],
    queryFn: ({ signal }) => browseProducts(params, signal),
    placeholderData: keepPreviousData,
    ...options,
  })
}

export function useCategoryProducts(categoryId, params) {
  return useQuery({
    queryKey: ['category-products', categoryId, params],
    queryFn: ({ signal }) => getProductsByCategory(categoryId, params, signal),
    placeholderData: keepPreviousData,
  })
}

export function useProduct(id) {
  return useQuery({
    queryKey: ['public-product', id],
    queryFn: ({ signal }) => getPublicProduct(id, signal),
    retry: (attempt, error) => ![400, 404].includes(error.response?.status) && attempt < 2,
  })
}
