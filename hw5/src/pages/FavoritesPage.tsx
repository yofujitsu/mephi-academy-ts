import { Link } from 'react-router-dom'
import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'
import type { Product } from '../types'

interface FavoritesPageProps {
  products: Product[]
  isLoading: boolean
  error: string | null
  favoriteIds: number[]
  onToggleFavorite: (productId: number) => void
}

export default function FavoritesPage({
  products,
  isLoading,
  error,
  favoriteIds,
  onToggleFavorite,
}: FavoritesPageProps) {
  const favoriteProducts = products.filter((product) =>
    favoriteIds.includes(product.id),
  )

  return (
    <section>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          Избранное
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Сохранённые товары текущей сессии
        </p>
      </div>

      {isLoading ? (
        <RequestState status="loading" />
      ) : error !== null ? (
        <RequestState status="error" message={error} />
      ) : favoriteProducts.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center shadow-xs">
          <p className="text-base text-slate-700">
            В избранном пока ничего нет
          </p>
          <Link
            to="/"
            className="mt-4 inline-block rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-800"
          >
            Перейти в каталог
          </Link>
        </div>
      ) : (
        <ProductList
          products={favoriteProducts}
          favoriteIds={favoriteIds}
          onToggleFavorite={onToggleFavorite}
        />
      )}
    </section>
  )
}
