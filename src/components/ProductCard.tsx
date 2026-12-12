import { Link } from 'react-router-dom'
import type { Product } from '../types'

interface ProductCardProps {
  product: Product
  favorite: boolean
  onToggle: () => void
}

export function ProductCard({ product, favorite, onToggle }: ProductCardProps) {
  const action = favorite ? 'Убрать из избранного' : 'В избранное'

  return (
    <li className="flex min-w-0 flex-col items-start gap-3 rounded-2xl border border-slate-200 bg-white p-5">
      <p className="break-words text-sm text-slate-600">{product.category}</p>
      <h2 className="max-w-full break-words text-xl font-semibold">
        <Link to={'/products/' + product.id} className="underline decoration-slate-300 underline-offset-4 hover:decoration-teal-800">
          {product.title}
        </Link>
      </h2>
      <p className="text-lg font-semibold">{product.price}</p>
      <button
        type="button"
        onClick={onToggle}
        aria-label={action + ' — ' + product.title}
        className="mt-auto rounded-lg border border-teal-700 px-3 py-2 text-sm font-medium text-teal-900 hover:bg-teal-50"
      >
        {action}
      </button>
    </li>
  )
}
