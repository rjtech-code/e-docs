import { Router } from 'express'

export default function contactRoutes(contactQueries) {
  const router = Router()
  router.post('/', async (req, res) => {
    const name = typeof req.body?.name === 'string' ? req.body.name.trim().slice(0, 100) : ''
    const email = typeof req.body?.email === 'string' ? req.body.email.trim().slice(0, 160).toLowerCase() : ''
    const subject = typeof req.body?.subject === 'string' ? req.body.subject.trim().slice(0, 140) : ''
    const message = typeof req.body?.message === 'string' ? req.body.message.trim().slice(0, 4000) : ''
    if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) {
      return res.status(400).json({ error: 'invalid_contact_form' })
    }
    const result = await contactQueries.insertOne({ name, email, subject, message, status: 'new', source: 'e-docs', createdAt: new Date() })
    return res.status(201).json({ ok: true, id: result.insertedId.toString() })
  })
  return router
}
