import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { addCartItem, clearCart, getCart, removeCartItem, updateCartItem } from '../api/Cart/cart'
import { useMe } from './useAuth'

export function useCart() {
  const { data: user } = useMe()

  return useQuery({
    queryKey: ['cart'],
    queryFn: ({ signal }) => getCart(signal),
    enabled: Boolean(user),
  })
}

// Every cart change answers with the updated cart, so it is written straight into the cache.
function useCartMutation(mutationFn) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn,
    onSuccess: cart => queryClient.setQueryData(['cart'], cart),
  })
}

export function useAddToCart() {
  return useCartMutation(addCartItem)
}

export function useUpdateCartItem() {
  return useCartMutation(updateCartItem)
}

export function useRemoveCartItem() {
  return useCartMutation(removeCartItem)
}

export function useClearCart() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: clearCart,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['cart'] }),
  })
}
