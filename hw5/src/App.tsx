import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import type { Product } from './types'
import type { ProductsResponse } from './types'
import Navigation from './components/Navigation'
import CatalogPage from './pages/CatalogPage'
import FavoritesPage from './pages/FavoritesPage'
import NotFoundPage from './pages/NotFoundPage'
import ProductPage from './pages/ProductPage'

const PRODUCTS_API_URL = 'https://dummyjson.com/products?limit=30'

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [favoriteIds, setFavoriteIds] = useState<number[]>([])

  useEffect(() => {
    async function loadProducts() {
      setIsLoading(true)
      setError(null)

      try {
        const response = await fetch(PRODUCTS_API_URL)
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`)
        }
        const data: ProductsResponse = await response.json()
        setProducts(data.products)
      } catch {
        setError('Не удалось загрузить товары')
      } finally {
        setIsLoading(false)
      }
    }

    void loadProducts()
  }, [])

  function handleToggleFavorite(productId: number) {
    setFavoriteIds((prevIds) =>
      prevIds.includes(productId)
        ? prevIds.filter((id) => id !== productId)
        : [...prevIds, productId],
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navigation favoritesCount={favoriteIds.length} />

      <main className="mx-auto max-w-5xl px-4 py-8">
        <Routes>
          <Route
            path="/"
            element={
              <CatalogPage
                products={products}
                isLoading={isLoading}
                error={error}
                favoriteIds={favoriteIds}
                onToggleFavorite={handleToggleFavorite}
              />
            }
          />
          <Route
            path="/favorites"
            element={
              <FavoritesPage
                products={products}
                isLoading={isLoading}
                error={error}
                favoriteIds={favoriteIds}
                onToggleFavorite={handleToggleFavorite}
              />
            }
          />
          <Route
            path="/products/:id"
            element={
              <ProductPage
                products={products}
                isLoading={isLoading}
                error={error}
                favoriteIds={favoriteIds}
                onToggleFavorite={handleToggleFavorite}
              />
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  )
}
