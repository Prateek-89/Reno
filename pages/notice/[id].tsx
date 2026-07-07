import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import NoticeForm from '../../components/NoticeForm'

export default function EditNotice() {
  const router = useRouter()
  const { id } = router.query
  const [initial, setInitial] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    if (!id) return
    ;(async ()=>{
      const res = await fetch(`/api/notices/${id}`)
      if (res.ok) {
        const data = await res.json()
        setInitial({
          title: data.title,
          body: data.body,
          category: data.category,
          priority: data.priority,
          publishDate: new Date(data.publishDate).toISOString().slice(0,10),
          image: data.image
        })
      }
      setLoading(false)
    })()
  }, [id])

  const onSubmit = async (values: any) => {
    const res = await fetch(`/api/notices/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(values) })
    if (res.ok) router.push('/')
    else {
      const err = await res.json()
      alert(err.error || 'Failed')
    }
  }

  if (loading) return <main className="p-6">Loading...</main>
  return (
    <main className="max-w-2xl mx-auto p-6">
      <h1 className="text-xl font-bold mb-4">Edit Notice</h1>
      <NoticeForm onSubmit={onSubmit} initialValues={initial} />
    </main>
  )
}
