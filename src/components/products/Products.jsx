import { useSearchParams } from 'react-router-dom'
import { useProducts } from '../../hooks/useProducts'
import SortDropdown from '../ui/SortDropdown'
import ProductCard from './ProductCard'
import { ProductGridSkeleton } from '../ui/Skeleton'

export default function Products() {
  const { data: products = [], isPending, isError, refetch } = useProducts()
  const [params, setParams] = useSearchParams()
  const requestedSort = params.get('sort')
  const sort = ['highest', 'lowest'].includes(requestedSort) ? requestedSort : 'newest'
  const listedProducts = sort === 'newest' ? products : [...products].sort((a, b) =>
    sort === 'lowest' ? a.price - b.price : b.price - a.price
  )

  function changeSort(value) {
    setParams(previous => {
      const next = new URLSearchParams(previous)
      if (value === 'newest') next.delete('sort')
      else next.set('sort', value)
      return next
    }, { replace: true })
  }

  return (
    <section id="product-collection" aria-labelledby="catalog-title" className="mx-auto min-h-screen max-w-[96rem] px-4 py-8 text-emerald-950 sm:px-8">
      <header className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b border-emerald-900/15 pb-5">
        <div>
          <h1 id="catalog-title" className="text-4xl font-semibold tracking-tight sm:text-5xl">All products</h1>
          {!isPending && !isError && <p className="mt-2 text-sm text-stone-600">{products.length} {products.length === 1 ? 'product' : 'products'}</p>}
        </div>
        {products.length > 1 && <SortDropdown value={sort} onChange={changeSort} />}
      </header>
      {isPending && <ProductGridSkeleton count={10} className="grid gap-4 min-[380px]:grid-cols-2 sm:grid-cols-3 md:gap-5 lg:grid-cols-4 xl:grid-cols-5" />}
      {isError && <p role="alert" className="py-12 text-center">Couldn’t load products. <button className="underline" onClick={() => refetch()}>Try again</button></p>}
      {!isPending && !isError && !products.length && <p className="py-12 text-center">No products available.</p>}
      <ul className="grid gap-4 min-[380px]:grid-cols-2 sm:grid-cols-3 md:gap-5 lg:grid-cols-4 xl:grid-cols-5">
        {listedProducts.map(product => <li key={product.id} className="min-w-0"><ProductCard product={product} /></li>)}
      </ul>
    </section>
  )
}
