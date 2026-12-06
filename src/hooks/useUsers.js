import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { getUser, getUsers, updateUserRole } from '../api/Users/user'

export function useUsers(params) {
  return useQuery({
    queryKey: ['admin-users', params],
    queryFn: ({ signal }) => getUsers(params, signal),
    placeholderData: keepPreviousData,
  })
}

export function useUser(id) {
  return useQuery({
    queryKey: ['admin-user', id],
    queryFn: ({ signal }) => getUser(id, signal),
    retry: (attempt, error) => ![400, 404].includes(error.response?.status) && attempt < 2,
  })
}

export function useUpdateUserRole() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: updateUserRole,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-users'] })
      queryClient.invalidateQueries({ queryKey: ['admin-user'] })
    },
  })
}
