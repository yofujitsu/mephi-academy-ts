import type { Product } from '../types'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="flex min-w-0 flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
      <div className="min-w-0">
        <p className="text-xs font-medium tracking-wide text-slate-500 uppercase break-words">
          {product.category}
        </p>
        <h2 className="mt-1.5 text-lg font-semibold text-slate-900 break-words">
          {product.title}
        </h2>
      </div>
      <p className="mt-4 text-base font-bold text-slate-900">
        Цена: {product.price}
      </p>
    </article>
  )
}
