import { useState } from 'react'
import type { FormEvent } from 'react'

export function SearchForm({ onSearch }: { onSearch: (query: string) => void }) {
  const [draft, setDraft] = useState('')
  const [error, setError] = useState('')

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const query = draft.trim()
    if (!query) {
      setError('Введите название товара')
      return
    }
    if (query.length < 2) {
      setError('Введите минимум 2 символа')
      return
    }

    setError('')
    onSearch(query)
  }

  return (
    <form className="mb-8 max-w-xl" onSubmit={submit} role="search">
      <label htmlFor="product-query" className="mb-2 block font-medium">Название товара</label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id="product-query"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'search-error' : undefined}
          className="min-w-0 flex-1 rounded-xl border border-slate-400 bg-white px-4 py-2.5"
        />
        <button type="submit" className="rounded-xl bg-teal-900 px-5 py-2.5 font-semibold text-white hover:bg-teal-800">
          Найти
        </button>
      </div>
      {error && <p id="search-error" role="alert" className="mt-2 text-sm text-red-700">{error}</p>}
    </form>
  )
}
