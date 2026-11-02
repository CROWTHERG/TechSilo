// app/not-found.tsx
import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-4 py-32 text-center">
      <h2 className="text-3xl font-bold mb-4 text-white">Page Not Found</h2>
      <p className="text-silo-400 mb-8">Could not find the requested resource.</p>
      <Link href="/" className="bg-accent text-white px-6 py-3 rounded-lg font-medium">
        Return Home
      </Link>
    </div>
  )
}