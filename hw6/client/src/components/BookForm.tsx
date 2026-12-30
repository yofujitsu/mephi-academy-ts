import { useState, type FormEvent } from 'react'

interface BookFormProps {
  onAddBook: (title: string) => Promise<string | null>
}

export default function BookForm({ onAddBook }: BookFormProps) {
  const [title, setTitle] = useState('')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const trimmedTitle = title.trim()
    if (trimmedTitle.length === 0) {
      setErrorMessage('Введите непустое название книги.')
      return
    }

    setIsSubmitting(true)
    setErrorMessage(null)

    try {
      const serverError = await onAddBook(trimmedTitle)
      if (serverError !== null) {
        setErrorMessage(serverError)
        return
      }
      setTitle('')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form
      onSubmit={(event) => void handleSubmit(event)}
      noValidate
      className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
    >
      <label
        htmlFor="book-title-input"
        className="block text-sm font-semibold text-slate-800"
      >
        Добавить книгу в список
      </label>

      <div className="mt-2 flex flex-col gap-2.5 sm:flex-row">
        <input
          id="book-title-input"
          type="text"
          value={title}
          onChange={(event) => {
            setTitle(event.target.value)
            if (errorMessage !== null) {
              setErrorMessage(null)
            }
          }}
          placeholder="Например: Два капитана"
          disabled={isSubmitting}
          className="w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-slate-700 focus:outline-none disabled:bg-slate-100 sm:flex-1"
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="cursor-pointer rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? 'Добавление…' : 'Добавить'}
        </button>
      </div>

      {errorMessage !== null && (
        <p role="alert" className="mt-2.5 text-sm font-medium text-red-600">
          {errorMessage}
        </p>
      )}
    </form>
  )
}
