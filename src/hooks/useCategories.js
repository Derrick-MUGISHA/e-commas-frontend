import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createCategory, deleteCategory, getCategories, updateCategory } from '../api/Categories/category'

export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: ({ signal }) => getCategories(signal),
    staleTime: 5 * 60 * 1000,
  })
}

function useCategoryMutation(mutationFn) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['categories'] }),
  })
}

export function useCreateCategory() {
  return useCategoryMutation(createCategory)
}

export function useUpdateCategory() {
  return useCategoryMutation(updateCategory)
}

export function useDeleteCategory() {
  return useCategoryMutation(deleteCategory)
}
