import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <>
      <h1 className="mb-4 text-3xl font-semibold">Маршрут не найден</h1>
      <Link to="/" className="font-medium text-teal-900 underline">В каталог</Link>
    </>
  )
}
