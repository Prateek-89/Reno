import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import NoticeCard from '../components/NoticeCard'
import ConfirmDialog from '../components/ConfirmDialog'

type Notice = {
  id: number
  title: string
  body: string
  category: string
  priority: string
  publishDate: string
}

export default function Home() {
  const [notices, setNotices] = useState<Notice[]>([])
  const [loading, setLoading] = useState(true)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [toDelete, setToDelete] = useState<number | null>(null)

  const fetchNotices = async () => {
    setLoading(true)
    const res = await fetch('/api/notices')
    const data = await res.json()
    setNotices(data)
    setLoading(false)
  }

  useEffect(()=>{ fetchNotices() }, [])

  const handleEdit = (id: number) => {
    window.location.href = `/notices/edit/${id}`
  }

  const handleDelete = (id: number) => {
    setToDelete(id)
    setConfirmOpen(true)
  }

  const confirmDelete = async () => {
    if (!toDelete) return
    const res = await fetch(`/api/notices/${toDelete}`, { method: 'DELETE' })
    setConfirmOpen(false)
    setToDelete(null)
    if (res.status === 204) fetchNotices()
    else alert('Failed to delete')
  }

  return (
    <main className="max-w-4xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Notice Board</h1>
        <Link href="/notices/new" className="bg-green-600 text-white px-4 py-2 rounded">Add Notice</Link>
      </div>

      {loading ? <p>Loading...</p> : (
        <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
          {notices.map(n=> (
            <NoticeCard key={n.id} notice={n} onDelete={handleDelete} />
          ))}
        </div>
      )}
      <ConfirmDialog open={confirmOpen} title="Delete notice" description="This action cannot be undone." onConfirm={confirmDelete} onCancel={()=>{ setConfirmOpen(false); setToDelete(null) }} />
    </main>
  )
}
