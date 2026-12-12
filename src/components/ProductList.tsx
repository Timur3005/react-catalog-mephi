import type { Product, ProductSelection } from '../types'
import { ProductCard } from './ProductCard'

export function ProductList({ products, favorites, toggleFavorite }: ProductSelection & { products: Product[] }) {
  return (
    <ul aria-label="Товары" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          favorite={favorites.includes(product.id)}
          onToggle={() => toggleFavorite(product.id)}
        />
      ))}
    </ul>
  )
}
