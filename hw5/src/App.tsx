import { useEffect, useState } from 'react'
import type { Product } from './types'
import type { ProductsResponse } from './types'
import ProductList from './components/ProductList'
import RequestState from './components/RequestState'
import SearchForm from './components/SearchForm'

const PRODUCTS_API_URL = 'https://dummyjson.com/products?limit=30'

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [appliedQuery, setAppliedQuery] = useState('')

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

  const normalizedQuery = appliedQuery.toLowerCase()
  const filteredProducts =
    normalizedQuery === ''
      ? products
      : products.filter((product) =>
          product.title.toLowerCase().includes(normalizedQuery),
        )

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="mx-auto max-w-5xl px-4 py-8">
        <h1 className="mb-6 text-2xl font-bold text-slate-900 sm:text-3xl">
          Каталог товаров
        </h1>

        <SearchForm
          onSearch={setAppliedQuery}
          onReset={() => setAppliedQuery('')}
          hasActiveSearch={appliedQuery !== ''}
        />

        {isLoading ? (
          <RequestState status="loading" />
        ) : error !== null ? (
          <RequestState status="error" message={error} />
        ) : filteredProducts.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-base text-slate-600 shadow-xs">
            Ничего не найдено
          </div>
        ) : (
          <ProductList products={filteredProducts} />
        )}
      </main>
    </div>
  )
}
