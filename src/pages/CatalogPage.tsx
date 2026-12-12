import { useState } from 'react'
import { ProductList } from '../components/ProductList'
import { RequestState } from '../components/RequestState'
import { SearchForm } from '../components/SearchForm'
import type { CatalogStatus, Product, ProductSelection } from '../types'

export function CatalogPage({ products, status, favorites, toggleFavorite }: ProductSelection & {
  products: Product[]
  status: CatalogStatus
}) {
  const [query, setQuery] = useState('')
  const visibleProducts = products.filter(({ title }) => title.toLowerCase().includes(query.toLowerCase()))

  return (
    <>
      <h1 className="mb-6 text-4xl font-semibold">Каталог товаров</h1>
      {status === 'loaded' ? (
        <>
          <SearchForm onSearch={setQuery} />
          {visibleProducts.length === 0
            ? <p role="status">Ничего не найдено</p>
            : <ProductList products={visibleProducts} favorites={favorites} toggleFavorite={toggleFavorite} />}
        </>
      ) : <RequestState status={status} />}
    </>
  )
}
