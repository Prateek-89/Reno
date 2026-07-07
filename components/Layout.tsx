import React from 'react'
import Link from 'next/link'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white shadow">
        <div className="max-w-4xl mx-auto p-4 flex justify-between items-center">
          <Link href="/" className="text-xl font-bold">Notice Board</Link>
          <nav>
            <Link href="/notices/new" className="bg-green-600 text-white px-3 py-1 rounded">Add</Link>
          </nav>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="text-center text-sm text-gray-500 p-4">© Reno Assignment</footer>
    </div>
  )
}
