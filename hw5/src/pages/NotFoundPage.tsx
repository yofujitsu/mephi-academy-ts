import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-8 text-center shadow-xs">
      <p className="text-sm font-semibold tracking-wide text-slate-500 uppercase">
        Ошибка 404
      </p>
      <h1 className="mt-2 text-2xl font-bold text-slate-900">
        Маршрут не найден
      </h1>
      <p className="mt-2 text-base text-slate-600">
        Запрошенная страница не существует. Проверьте адрес или перейдите в каталог товаров.
      </p>
      <Link
        to="/"
        className="mt-5 inline-block rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-800"
      >
        Перейти в каталог
      </Link>
    </section>
  )
}
