import { Link } from 'react-router-dom'
import { HeartPulse } from 'lucide-react'
import useDocumentTitle from '../hooks/useDocumentTitle.js'

export default function NotFound() {
  useDocumentTitle('Page Not Found')

  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <HeartPulse className="mb-6 h-16 w-16 text-primary-600" />
      <h1 className="text-4xl font-bold text-gray-900">404</h1>
      <p className="mt-2 text-lg text-gray-500">Sorry, we couldn't find the page you're looking for.</p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-primary-700"
      >
        Back To Home
      </Link>
    </section>
  )
}
