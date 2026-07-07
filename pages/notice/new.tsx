import React from 'react'
import NoticeForm from '../../components/NoticeForm'
import { useRouter } from 'next/router'

export default function NewNotice() {
  const router = useRouter()

  const onSubmit = async (data: any) => {
    const res = await fetch('/api/notices', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
    if (res.status === 201) router.push('/')
    else {
      const err = await res.json()
      alert(err.error || 'Failed')
    }
  }

  return (
    <main className="max-w-2xl mx-auto p-6">
      <h1 className="text-xl font-bold mb-4">Add Notice</h1>
      <NoticeForm onSubmit={onSubmit} initialValues={null} />
    </main>
  )
}
