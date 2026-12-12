export interface Product {
  id: number
  title: string
  category: string
  price: number
}

export type CatalogStatus = 'loading' | 'error' | 'loaded'

export interface ProductSelection {
  favorites: number[]
  toggleFavorite: (id: number) => void
}
