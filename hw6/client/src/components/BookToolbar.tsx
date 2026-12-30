import type { SortOrder } from '../types'

interface BookToolbarProps {
  totalCount: number
  visibleCount: number
  searchQuery: string
  onSearchChange: (value: string) => void
  sortOrder: SortOrder
  onSortChange: (value: SortOrder) => void
}

export default function BookToolbar({
  totalCount,
  visibleCount,
  searchQuery,
  onSearchChange,
  sortOrder,
  onSortChange,
}: BookToolbarProps) {
  const hasFilter = searchQuery.trim().length > 0

  return (
    <section
      aria-label="Поиск, сортировка и счётчик"
      className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <span className="text-sm font-medium text-slate-700">
          Всего книг: <strong className="text-slate-900">{totalCount}</strong>
        </span>
        {hasFilter && (
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
            Найдено: {visibleCount} из {totalCount}
          </span>
        )}
      </div>

      <div className="mt-3 flex flex-col gap-2.5 sm:flex-row sm:items-center">
        <div className="flex flex-1 gap-2">
          <label htmlFor="book-filter-input" className="sr-only">
            Поиск по списку книг
          </label>
          <input
            id="book-filter-input"
            type="text"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Поиск по загруженным книгам…"
            className="w-full min-w-0 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-700 focus:bg-white focus:outline-none"
          />
          {hasFilter && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100"
            >
              Сбросить
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <label
            htmlFor="book-sort-select"
            className="text-xs font-medium text-slate-600"
          >
            Сортировка:
          </label>
          <select
            id="book-sort-select"
            value={sortOrder}
            onChange={(event) => onSortChange(event.target.value as SortOrder)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-slate-700 focus:outline-none"
          >
            <option value="added">По добавлению</option>
            <option value="alphabetical">По алфавиту (А → Я)</option>
          </select>
        </div>
      </div>
    </section>
  )
}
