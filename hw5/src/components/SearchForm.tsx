import { useState, type FormEvent } from 'react'

interface SearchFormProps {
  onSearch: (query: string) => void
  onReset: () => void
  hasActiveSearch: boolean
}

export default function SearchForm({
  onSearch,
  onReset,
  hasActiveSearch,
}: SearchFormProps) {
  const [inputValue, setInputValue] = useState('')
  const [formError, setFormError] = useState<string | null>(null)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const trimmedQuery = inputValue.trim()

    if (trimmedQuery.length === 0) {
      setFormError('Введите название товара')
      return
    }

    if (trimmedQuery.length === 1) {
      setFormError('Введите минимум 2 символа')
      return
    }

    setFormError(null)
    onSearch(trimmedQuery)
  }

  function handleReset() {
    setInputValue('')
    setFormError(null)
    onReset()
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mb-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <label htmlFor="product-search" className="sr-only">
          Поиск товара по названию
        </label>
        <input
          id="product-search"
          type="text"
          value={inputValue}
          onChange={(event) => setInputValue(event.target.value)}
          placeholder="Поиск по названию товара"
          className="w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-slate-700 focus:outline-none sm:flex-1"
        />
        <div className="flex gap-2">
          <button
            type="submit"
            className="flex-1 cursor-pointer rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-800 sm:flex-none"
          >
            Найти
          </button>
          {hasActiveSearch && (
            <button
              type="button"
              onClick={handleReset}
              className="cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100"
            >
              Сбросить
            </button>
          )}
        </div>
      </div>
      {formError !== null && (
        <p role="alert" className="mt-2 text-sm font-medium text-red-600">
          {formError}
        </p>
      )}
    </form>
  )
}
