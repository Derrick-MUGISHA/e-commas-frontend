import { useMutation, useQueryClient } from '@tanstack/react-query'
import {
  createProduct,
  deleteProduct,
  deleteProductImage,
  setProductThumbnail,
  updateProduct,
  uploadProductImages,
} from '../api/Products/productAdmin'

// Product lists and pages that may show the changed product.
const PRODUCT_QUERIES = ['public-products', 'public-product', 'category-products', 'shop-products', 'my-shop']

function useProductMutation(mutationFn) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn,
    onSuccess: () => {
      PRODUCT_QUERIES.forEach(key => queryClient.invalidateQueries({ queryKey: [key] }))
    },
  })
}

export function useCreateProduct() {
  return useProductMutation(createProduct)
}

export function useUpdateProduct() {
  return useProductMutation(updateProduct)
}

export function useDeleteProduct() {
  return useProductMutation(deleteProduct)
}

export function useUploadProductImages() {
  return useProductMutation(uploadProductImages)
}

export function useDeleteProductImage() {
  return useProductMutation(deleteProductImage)
}

export function useSetProductThumbnail() {
  return useProductMutation(setProductThumbnail)
}
