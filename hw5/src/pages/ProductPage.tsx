import { Link, useParams } from 'react-router-dom'
import RequestState from '../components/RequestState'
import type { Product } from '../types'

interface ProductPageProps {
  products: Product[]
  isLoading: boolean
  error: string | null
  favoriteIds: number[]
  onToggleFavorite: (productId: number) => void
}

export default function ProductPage({
  products,
  isLoading,
  error,
  favoriteIds,
  onToggleFavorite,
}: ProductPageProps) {
  const { id } = useParams<{ id: string }>()

  if (isLoading) {
    return <RequestState status="loading" />
  }

  if (error !== null) {
    return <RequestState status="error" message={error} />
  }

  const parsedId = id !== undefined && /^\d+$/.test(id) ? Number(id) : null
  const product =
    parsedId !== null
      ? products.find((item) => item.id === parsedId)
      : undefined

  if (product === undefined) {
    return (
      <section className="rounded-xl border border-slate-200 bg-white p-8 text-center shadow-xs">
        <h1 className="text-2xl font-bold text-slate-900">Товар не найден</h1>
        <p className="mt-2 text-base text-slate-600">
          Товар с указанным идентификатором отсутствует в загруженном каталоге.
        </p>
        <Link
          to="/"
          className="mt-5 inline-block rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-800"
        >
          Вернуться в каталог
        </Link>
      </section>
    )
  }

  const isFavorite = favoriteIds.includes(product.id)

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
      <Link
        to="/"
        className="inline-block text-sm font-medium text-slate-600 underline underline-offset-4 transition-colors hover:text-slate-900"
      >
        ← Назад в каталог
      </Link>

      <div className="mt-4">
        <p className="text-sm text-slate-600 break-words">
          Категория:{' '}
          <span className="font-medium text-slate-800">{product.category}</span>
        </p>
        <h1 className="mt-2 text-2xl font-bold text-slate-900 break-words sm:text-3xl">
          {product.title}
        </h1>
        <p className="mt-4 text-base text-slate-600">
          Цена:{' '}
          <span className="text-xl font-bold text-slate-900">
            {product.price}
          </span>
        </p>
      </div>

      <div className="mt-6 border-t border-slate-100 pt-6">
        <button
          type="button"
          onClick={() => onToggleFavorite(product.id)}
          aria-pressed={isFavorite}
          className={
            isFavorite
              ? 'cursor-pointer rounded-lg border border-amber-300 bg-amber-100 px-4 py-2 text-sm font-medium text-amber-950 transition-colors hover:bg-amber-200'
              : 'cursor-pointer rounded-lg border border-slate-300 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-100'
          }
        >
          {isFavorite ? 'Удалить из избранного' : 'В избранное'}
        </button>
      </div>
    </section>
  )
}
