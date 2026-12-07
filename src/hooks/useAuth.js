import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  changePassword,
  forgotPassword,
  getMe,
  getSessions,
  loginUser,
  logoutAllDevices,
  logoutUser,
  registerUser,
  resendVerification,
  resetPassword,
  verifyEmail,
} from '../api/Auth/auth'
import { productsQuery } from './useProducts'

const meQuery = {
  queryKey: ['me'],
  queryFn: ({ signal }) => getMe(signal),
  staleTime: 5 * 60 * 1000,
  retry: false,
}

// Cached data that belongs to one account and must go when the user signs out.
const PRIVATE_QUERIES = ['cart', 'orders', 'order', 'sessions', 'my-shop', 'my-shop-orders', 'admin-orders', 'admin-users', 'admin-user']

// Reload the profile right after the session changes, so protected pages see the new user.
function useReloadMe() {
  const queryClient = useQueryClient()
  return () => queryClient.fetchQuery({ ...meQuery, staleTime: 0 })
}

function useForgetSession() {
  const queryClient = useQueryClient()
  return () => {
    queryClient.removeQueries({ predicate: query => PRIVATE_QUERIES.includes(query.queryKey[0]) })
    queryClient.setQueryData(['me'], null)
  }
}

// The signed-in user, or null.
export function useMe() {
  return useQuery(meQuery)
}

export function useRegister() {
  return useMutation({ mutationFn: registerUser })
}

export function useVerifyEmail() {
  const reloadMe = useReloadMe()
  return useMutation({ mutationFn: verifyEmail, onSuccess: reloadMe })
}

export function useResendVerification() {
  return useMutation({ mutationFn: resendVerification })
}

export function useLogin() {
  const queryClient = useQueryClient()
  const reloadMe = useReloadMe()
  return useMutation({
    mutationFn: loginUser,
    onSuccess: () => {
      // Warm the catalogue while the profile loads, so the store is ready after the redirect.
      queryClient.prefetchQuery(productsQuery)
      return reloadMe()
    },
  })
}

export function useLogout() {
  const forgetSession = useForgetSession()
  return useMutation({ mutationFn: logoutUser, onSettled: forgetSession })
}

export function useLogoutAll() {
  const forgetSession = useForgetSession()
  return useMutation({ mutationFn: logoutAllDevices, onSuccess: forgetSession })
}

export function useForgotPassword() {
  return useMutation({ mutationFn: forgotPassword })
}

export function useResetPassword() {
  const forgetSession = useForgetSession()
  return useMutation({ mutationFn: resetPassword, onSuccess: forgetSession })
}

export function useChangePassword() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: changePassword,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['sessions'] }),
  })
}

export function useSessions() {
  return useQuery({
    queryKey: ['sessions'],
    queryFn: ({ signal }) => getSessions(signal),
  })
}
