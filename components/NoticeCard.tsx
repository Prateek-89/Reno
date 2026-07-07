import React from 'react'
import { useRouter } from 'next/router'

export type Notice = {
  id: number
  title: string
  body: string
  category: string
  priority: string
  publishDate: string
  image?: string | null
}

export default function NoticeCard({ notice, onDelete }: { notice: Notice; onDelete: (id: number)=>void }) {
  const router = useRouter()
  const isUrgent = notice.priority === 'Urgent'

  return (
    <div className="bg-white shadow rounded p-4 flex flex-col">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-semibold">{notice.title}</h3>
          <p className="text-sm text-gray-500">{notice.category} • {new Date(notice.publishDate).toLocaleDateString()}</p>
        </div>
        {isUrgent && <span className="bg-red-600 text-white text-xs px-2 py-1 rounded">Urgent</span>}
      </div>
      <p className="mt-3 text-sm text-gray-700 flex-1">{notice.body}</p>
      <div className="mt-4 flex gap-2">
        <button onClick={() => router.push(`/notice/${notice.id}`)} className="px-3 py-1 bg-blue-600 text-white rounded">Edit</button>
        <button onClick={()=>onDelete(notice.id)} className="px-3 py-1 bg-red-100 text-red-700 rounded">Delete</button>
      </div>
    </div>
  )
}
