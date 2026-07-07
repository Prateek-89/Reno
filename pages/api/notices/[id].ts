import type { NextApiRequest, NextApiResponse } from 'next'
import prisma from '../../../lib/prisma'

const allowedCategories = ['Exam', 'Event', 'General']
const allowedPriorities = ['Normal', 'Urgent']

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query
  const noticeId = Number(id)
  if (isNaN(noticeId)) return res.status(400).json({ error: 'Invalid id' })

  try {
    if (req.method === 'GET') {
      const notice = await prisma.notice.findUnique({ where: { id: noticeId } })
      if (!notice) return res.status(404).json({ error: 'Not found' })
      return res.status(200).json(notice)
    }

    if (req.method === 'PUT' || req.method === 'PATCH') {
      const { title, body, category, priority, publishDate, image } = req.body

      if (!title || typeof title !== 'string' || title.trim() === '') {
        return res.status(400).json({ error: 'Title is required' })
      }
      if (!body || typeof body !== 'string' || body.trim() === '') {
        return res.status(400).json({ error: 'Body is required' })
      }
      if (!allowedCategories.includes(category)) {
        return res.status(400).json({ error: 'Invalid category' })
      }
      if (!allowedPriorities.includes(priority)) {
        return res.status(400).json({ error: 'Invalid priority' })
      }
      const parsedDate = new Date(publishDate)
      if (isNaN(parsedDate.getTime())) {
        return res.status(400).json({ error: 'Invalid publishDate' })
      }

      const updated = await prisma.notice.update({
        where: { id: noticeId },
        data: {
          title: title.trim(),
          body: body.trim(),
          category,
          priority,
          publishDate: parsedDate,
          image: image || null
        }
      })

      return res.status(200).json(updated)
    }

    if (req.method === 'DELETE') {
      await prisma.notice.delete({ where: { id: noticeId } })
      return res.status(204).end()
    }

    return res.setHeader('Allow', 'GET,PUT,PATCH,DELETE').status(405).end(`Method ${req.method} Not Allowed`)
  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: 'Server error' })
  }
}
