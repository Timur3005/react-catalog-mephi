import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Navigation } from './components/Navigation'
import { CatalogPage } from './pages/CatalogPage'
import { FavoritesPage } from './pages/FavoritesPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { ProductPage } from './pages/ProductPage'
import type { CatalogStatus, Product } from './types'

const productsUrl = 'https://dummyjson.com/products?limit=30'

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [status, setStatus] = useState<CatalogStatus>('loading')
  const [favorites, setFavorites] = useState<number[]>([])

  useEffect(() => {
    const controller = new AbortController()

    async function loadProducts() {
      try {
        const response = await fetch(productsUrl, { signal: controller.signal })
        if (!response.ok) throw new Error('Не удалось загрузить товары')

        const data: { products: Product[] } = await response.json()
        if (!Array.isArray(data.products)) throw new Error('Некорректный ответ')
        if (controller.signal.aborted) return
        setProducts(data.products.slice(0, 30))
        setStatus('loaded')
      } catch {
        if (!controller.signal.aborted) setStatus('error')
      }
    }

    void loadProducts()
    return () => controller.abort()
  }, [])

  function toggleFavorite(id: number) {
    setFavorites((current) =>
      current.includes(id) ? current.filter((value) => value !== id) : [...current, id],
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">
      <Navigation favoriteCount={favorites.length} />
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-12">
        <Routes>
          <Route path="/" element={<CatalogPage {...{ products, status, favorites, toggleFavorite }} />} />
          <Route path="/favorites" element={<FavoritesPage {...{ products, favorites, toggleFavorite }} />} />
          <Route path="/products/:id" element={<ProductPage products={products} status={status} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  )
}
