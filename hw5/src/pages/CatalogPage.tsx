import { useState } from 'react'
import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'
import SearchForm from '../components/SearchForm'
import type { Product } from '../types'

interface CatalogPageProps {
  products: Product[]
  isLoading: boolean
  error: string | null
  favoriteIds: number[]
  onToggleFavorite: (productId: number) => void
}

export default function CatalogPage({
  products,
  isLoading,
  error,
  favoriteIds,
  onToggleFavorite,
}: CatalogPageProps) {
  const [appliedQuery, setAppliedQuery] = useState('')

  const normalizedQuery = appliedQuery.toLowerCase()
  const filteredProducts =
    normalizedQuery === ''
      ? products
      : products.filter((product) =>
          product.title.toLowerCase().includes(normalizedQuery),
        )

  return (
    <section>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          Каталог товаров
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Список товаров из публичного API с поиском по названию
        </p>
      </div>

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
        <ProductList
          products={filteredProducts}
          favoriteIds={favoriteIds}
          onToggleFavorite={onToggleFavorite}
        />
      )}
    </section>
  )
}
