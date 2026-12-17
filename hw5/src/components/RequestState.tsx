interface RequestStateProps {
  status: 'loading' | 'error'
  message?: string
}

export default function RequestState({ status, message }: RequestStateProps) {
  if (status === 'loading') {
    return (
      <div
        role="status"
        className="rounded-xl border border-slate-200 bg-white p-8 text-center text-base text-slate-600 shadow-xs"
      >
        Загрузка товаров…
      </div>
    )
  }

  return (
    <div
      role="alert"
      className="rounded-xl border border-red-200 bg-red-50 p-8 text-center text-base font-medium text-red-700"
    >
      {message ?? 'Не удалось загрузить товары'}
    </div>
  )
}
