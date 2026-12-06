import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  getMyShop,
  getMyShopOrders,
  getShop,
  getShopProducts,
  getShops,
  openShop,
  setShopStatus,
  updateMyShop,
} from '../api/Shops/shop'

const notFound = (attempt, error) => ![400, 404].includes(error.response?.status) && attempt < 2

export function useShops(params, options = {}) {
  return useQuery({
    queryKey: ['shops', params],
    queryFn: ({ signal }) => getShops(params, signal),
    placeholderData: keepPreviousData,
    ...options,
  })
}

export function useShop(idOrSlug) {
  return useQuery({
    queryKey: ['shop', idOrSlug],
    queryFn: ({ signal }) => getShop(idOrSlug, signal),
    retry: notFound,
  })
}

export function useShopProducts(idOrSlug, params) {
  return useQuery({
    queryKey: ['shop-products', idOrSlug, params],
    queryFn: ({ signal }) => getShopProducts(idOrSlug, params, signal),
    placeholderData: keepPreviousData,
    retry: notFound,
  })
}

// Opening a shop turns the customer into a SELLER, so the profile is reloaded.
export function useOpenShop() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: openShop,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['shops'] })
      return queryClient.invalidateQueries({ queryKey: ['me'] })
    },
  })
}

export function useMyShop() {
  return useQuery({
    queryKey: ['my-shop'],
    queryFn: ({ signal }) => getMyShop(signal),
    retry: notFound,
  })
}

export function useUpdateMyShop() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: updateMyShop,
    onSuccess: () => {
      ['my-shop', 'me', 'shops', 'shop'].forEach(key => queryClient.invalidateQueries({ queryKey: [key] }))
    },
  })
}

export function useMyShopOrders(params) {
  return useQuery({
    queryKey: ['my-shop-orders', params],
    queryFn: ({ signal }) => getMyShopOrders(params, signal),
    placeholderData: keepPreviousData,
  })
}

export function useSetShopStatus() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: setShopStatus,
    onSuccess: () => {
      ['admin-user', 'admin-users', 'shops', 'shop', 'public-products']
        .forEach(key => queryClient.invalidateQueries({ queryKey: [key] }))
    },
  })
}
