import type { CatalogStatus } from '../types'

export function RequestState({ status }: { status: Exclude<CatalogStatus, 'loaded'> }) {
  return status === 'loading'
    ? <p role="status">Загрузка товаров…</p>
    : <p role="alert" className="text-red-700">Не удалось загрузить товары</p>
}
