import type { Book } from '../types'

interface BookListProps {
  books: Book[]
  totalCount: number
  isLoading: boolean
  loadError: string | null
  onRetry: () => void
}

export default function BookList({
  books,
  totalCount,
  isLoading,
  loadError,
  onRetry,
}: BookListProps) {
  if (isLoading) {
    return (
      <div
        role="status"
        className="rounded-xl border border-slate-200 bg-white p-8 text-center text-base text-slate-600 shadow-xs"
      >
        Загрузка списка книг…
      </div>
    )
  }

  if (loadError !== null) {
    return (
      <div
        role="alert"
        className="rounded-xl border border-red-200 bg-red-50 p-6 text-center shadow-xs"
      >
        <p className="text-base font-medium text-red-700">{loadError}</p>
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 cursor-pointer rounded-lg bg-red-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-800"
        >
          Повторить загрузку
        </button>
      </div>
    )
  }

  if (totalCount === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-base text-slate-600">
        Список книг пока пуст. Добавьте первую книгу через форму выше.
      </div>
    )
  }

  if (books.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-base text-slate-600 shadow-xs">
        По вашему поисковому запросу книг не найдено.
      </div>
    )
  }

  return (
    <ul className="space-y-2.5">
      {books.map((book) => (
        <li
          key={book.id}
          className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3.5 shadow-xs"
        >
          <span className="min-w-0 text-base font-medium text-slate-900 break-words">
            {book.title}
          </span>
          <span className="shrink-0 rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs font-semibold text-slate-600">
            #{book.id}
          </span>
        </li>
      ))}
    </ul>
  )
}
