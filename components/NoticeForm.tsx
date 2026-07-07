import React, { useState } from 'react'

const categories = ['Exam', 'Event', 'General']
const priorities = ['Normal', 'Urgent']

export default function NoticeForm({ onSubmit, initialValues }: { onSubmit: (v:any)=>void; initialValues: any }) {
  const [form, setForm] = useState(() => initialValues || {
    title: '', body: '', category: 'General', priority: 'Normal', publishDate: new Date().toISOString().slice(0,10), image: ''
  })

  const handle = (k: string, v: any) => setForm((s:any)=>({ ...s, [k]: v }))

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(form)
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium">Title</label>
        <input value={form.title} onChange={e=>handle('title', e.target.value)} className="mt-1 w-full rounded border px-2 py-1" />
      </div>

      <div>
        <label className="block text-sm font-medium">Body</label>
        <textarea value={form.body} onChange={e=>handle('body', e.target.value)} className="mt-1 w-full rounded border px-2 py-1 h-32" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium">Category</label>
          <select value={form.category} onChange={e=>handle('category', e.target.value)} className="mt-1 w-full rounded border px-2 py-1">
            {categories.map(c=> <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium">Priority</label>
          <select value={form.priority} onChange={e=>handle('priority', e.target.value)} className="mt-1 w-full rounded border px-2 py-1">
            {priorities.map(p=> <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium">Publish Date</label>
        <input type="date" value={form.publishDate} onChange={e=>handle('publishDate', e.target.value)} className="mt-1 rounded border px-2 py-1" />
      </div>

      <div>
        <label className="block text-sm font-medium">Image URL (optional)</label>
        <input value={form.image || ''} onChange={e=>handle('image', e.target.value)} className="mt-1 w-full rounded border px-2 py-1" />
      </div>

      <div className="flex gap-2">
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Save</button>
        <button type="button" onClick={()=>history.back()} className="bg-gray-100 px-4 py-2 rounded">Cancel</button>
      </div>
    </form>
  )
}
