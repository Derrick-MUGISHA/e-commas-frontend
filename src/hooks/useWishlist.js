import { useLocalStorage } from './useLocalStorage'

// Only what ProductCard needs, so the wishlist page works without asking the API.
function toSnapshot(product) {
  return {
    id: product.id,
    name: product.name,
    description: product.description,
    brand: product.brand,
    price: product.price,
    stock: product.stock,
    thumbnail: product.thumbnail,
    imageCount: product.imageCount,
    shop: product.shop ? { name: product.shop.name } : null,
    variants: (product.variants || []).map(variant => ({ id: variant.id, stock: variant.stock })),
  }
}

// Wishlist saved in this browser (the API has no wishlist).
export function useWishlist() {
  const [items, setItems] = useLocalStorage('e-commas:wishlist', [])

  const has = id => items.some(item => item.id === id)

  function toggle(product) {
    setItems(current => current.some(item => item.id === product.id)
      ? current.filter(item => item.id !== product.id)
      : [toSnapshot(product), ...current])
  }

  function remove(id) {
    setItems(current => current.filter(item => item.id !== id))
  }

  return { items, has, toggle, remove }
}
