import { useEffect, useState } from 'react'
import BookForm from './components/BookForm'
import BookList from './components/BookList'
import BookToolbar from './components/BookToolbar'
import type { Book, SortOrder } from './types'

const BOOKS_API_PATH = '/api/books'

async function extractErrorMessage(
  response: Response,
  fallbackMessage: string,
): Promise<string> {
  try {
    const payload = (await response.json()) as {
      message?: string | string[]
    }
    if (Array.isArray(payload.message) && payload.message.length > 0) {
      return payload.message.join('. ')
    }
    if (typeof payload.message === 'string' && payload.message.length > 0) {
      return payload.message
    }
  } catch {
    // Тело ответа не является JSON (например, пустой 502 от Vite proxy)
  }
  return `${fallbackMessage} (HTTP ${response.status}). Проверьте, что сервер NestJS запущен.`
}

export default function App() {
  const [books, setBooks] = useState<Book[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortOrder, setSortOrder] = useState<SortOrder>('added')

  async function loadBooks() {
    setIsLoading(true)
    setLoadError(null)

    try {
      const response = await fetch(BOOKS_API_PATH)
      if (!response.ok) {
        const message = await extractErrorMessage(
          response,
          'Не удалось загрузить список книг',
        )
        setLoadError(message)
        return
      }
      const data = (await response.json()) as Book[]
      setBooks(data)
    } catch {
      setLoadError(
        'Ошибка сети: не удалось подключиться к серверу. Проверьте работу NestJS и Vite proxy.',
      )
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    void loadBooks()
  }, [])

  async function handleAddBook(title: string): Promise<string | null> {
    try {
      const response = await fetch(BOOKS_API_PATH, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title }),
      })

      if (!response.ok) {
        return await extractErrorMessage(
          response,
          'Не удалось добавить книгу',
        )
      }

      const createdBook = (await response.json()) as Book
      setBooks((currentBooks) => [...currentBooks, createdBook])
      return null
    } catch {
      return 'Ошибка сети: запрос не выполнен. Проверьте, что сервер NestJS запущен.'
    }
  }

  const normalizedSearch = searchQuery.trim().toLowerCase()
  const filteredBooks =
    normalizedSearch.length === 0
      ? books
      : books.filter((book) =>
          book.title.toLowerCase().includes(normalizedSearch),
        )

  const visibleBooks =
    sortOrder === 'alphabetical'
      ? [...filteredBooks].sort((a, b) => a.title.localeCompare(b.title, 'ru'))
      : filteredBooks

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="mx-auto max-w-3xl space-y-5 px-4 py-8">
        <header>
          <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
            ДЗ 6 · React + NestJS + TypeScript
          </p>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
            Список книг для чтения
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Коллекция книг в памяти сервера NestJS с добавлением, поиском и сортировкой
          </p>
        </header>

        <BookForm onAddBook={handleAddBook} />

        {!isLoading && loadError === null && books.length > 0 && (
          <BookToolbar
            totalCount={books.length}
            visibleCount={visibleBooks.length}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            sortOrder={sortOrder}
            onSortChange={setSortOrder}
          />
        )}

        <BookList
          books={visibleBooks}
          totalCount={books.length}
          isLoading={isLoading}
          loadError={loadError}
          onRetry={() => void loadBooks()}
        />
      </main>
    </div>
  )
}
