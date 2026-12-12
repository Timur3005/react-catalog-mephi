import { ProductList } from '../components/ProductList'
import type { Product, ProductSelection } from '../types'

export function FavoritesPage({ products, favorites, toggleFavorite }: ProductSelection & { products: Product[] }) {
  const selected = products.filter(({ id }) => favorites.includes(id))

  return (
    <>
      <h1 className="mb-6 text-4xl font-semibold">Избранное</h1>
      {selected.length === 0
        ? <p>В избранном пока ничего нет</p>
        : <ProductList products={selected} favorites={favorites} toggleFavorite={toggleFavorite} />}
    </>
  )
}
