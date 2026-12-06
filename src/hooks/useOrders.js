import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  buyNow,
  cancelOrder,
  checkoutCart,
  getAllOrders,
  getMyOrders,
  getOrder,
  payOrder,
  updateOrderStatus,
} from '../api/Orders/order'

export function useMyOrders(params) {
  return useQuery({
    queryKey: ['orders', params],
    queryFn: ({ signal }) => getMyOrders(params, signal),
    placeholderData: keepPreviousData,
  })
}

export function useAllOrders(params) {
  return useQuery({
    queryKey: ['admin-orders', params],
    queryFn: ({ signal }) => getAllOrders(params, signal),
    placeholderData: keepPreviousData,
  })
}

export function useOrder(id) {
  return useQuery({
    queryKey: ['order', id],
    queryFn: ({ signal }) => getOrder(id, signal),
    retry: (attempt, error) => ![400, 404].includes(error.response?.status) && attempt < 2,
  })
}

// Orders change stock, carts and seller figures, so all of those are reloaded.
function useOrderMutation(mutationFn) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn,
    onSettled: () => {
      ['orders', 'order', 'admin-orders', 'cart', 'my-shop', 'my-shop-orders', 'public-product', 'public-products']
        .forEach(key => queryClient.invalidateQueries({ queryKey: [key] }))
    },
  })
}

export function useBuyNow() {
  return useOrderMutation(buyNow)
}

export function useCheckout() {
  return useOrderMutation(checkoutCart)
}

export function usePayOrder() {
  return useOrderMutation(payOrder)
}

export function useCancelOrder() {
  return useOrderMutation(cancelOrder)
}

export function useUpdateOrderStatus() {
  return useOrderMutation(updateOrderStatus)
}
