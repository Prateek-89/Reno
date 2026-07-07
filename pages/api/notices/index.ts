import type { NextApiRequest, NextApiResponse } from 'next'
import prisma from '../../../lib/prisma'

const allowedCategories = ['Exam', 'Event', 'General']
const allowedPriorities = ['Normal', 'Urgent']

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    if (req.method === 'GET') {
      const notices = await prisma.notice.findMany({
        orderBy: [{ priority: 'desc' }, { publishDate: 'desc' }]
      })
      return res.status(200).json(notices)
    }

    if (req.method === 'POST') {
      const { title, body, category, priority, publishDate, image } = req.body

      // Server-side validation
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

      const created = await prisma.notice.create({
        data: {
          title: title.trim(),
          body: body.trim(),
          category,
          priority,
          publishDate: parsedDate,
          image: image || null
        }
      })

      return res.status(201).json(created)
    }

    return res.setHeader('Allow', 'GET,POST').status(405).end(`Method ${req.method} Not Allowed`)
  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: 'Server error' })
  }
}
