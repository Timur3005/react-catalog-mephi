import { Link, useParams } from 'react-router-dom'
import { RequestState } from '../components/RequestState'
import type { CatalogStatus, Product } from '../types'

export function ProductPage({ products, status }: { products: Product[]; status: CatalogStatus }) {
  const { id } = useParams()
  if (status !== 'loaded') return <RequestState status={status} />

  const product = products.find((item) => String(item.id) === id)

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6">
      <h1 className="mb-4 break-words text-3xl font-semibold">{product ? product.title : 'Товар не найден'}</h1>
      {product && (
        <dl className="mb-6 space-y-3">
          <div><dt className="text-slate-600">Категория</dt><dd>{product.category}</dd></div>
          <div><dt className="text-slate-600">Цена</dt><dd className="text-xl font-semibold">{product.price}</dd></div>
        </dl>
      )}
      <Link to="/" className="font-medium text-teal-900 underline">В каталог</Link>
    </section>
  )
}
