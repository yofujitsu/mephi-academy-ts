import { Link } from 'react-router-dom'
import type { Product } from '../types'

interface ProductCardProps {
  product: Product
  isFavorite: boolean
  onToggleFavorite: (productId: number) => void
}

export default function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
}: ProductCardProps) {
  return (
    <article className="flex min-w-0 flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
      <div className="min-w-0">
        <p className="text-xs text-slate-500 break-words">
          Категория:{' '}
          <span className="font-medium text-slate-700">{product.category}</span>
        </p>
        <h2 className="mt-1.5 text-lg font-semibold text-slate-900 break-words">
          <Link
            to={`/products/${product.id}`}
            className="transition-colors hover:text-slate-600 hover:underline"
          >
            {product.title}
          </Link>
        </h2>
      </div>

      <div className="mt-4 border-t border-slate-100 pt-4">
        <p className="text-sm text-slate-600">
          Цена:{' '}
          <span className="text-base font-bold text-slate-900">
            {product.price}
          </span>
        </p>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <Link
            to={`/products/${product.id}`}
            className="text-sm font-medium text-slate-700 underline underline-offset-4 transition-colors hover:text-slate-900"
          >
            Открыть товар
          </Link>

          <button
            type="button"
            onClick={() => onToggleFavorite(product.id)}
            aria-pressed={isFavorite}
            className={
              isFavorite
                ? 'cursor-pointer rounded-lg border border-amber-300 bg-amber-100 px-3 py-1.5 text-sm font-medium text-amber-950 transition-colors hover:bg-amber-200'
                : 'cursor-pointer rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-100'
            }
          >
            {isFavorite ? 'Удалить из избранного' : 'В избранное'}
          </button>
        </div>
      </div>
    </article>
  )
}
