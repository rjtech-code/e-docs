import { Router } from 'express'
import crypto from 'node:crypto'

export default function analyticsRoutes(events) {
  const router = Router()
  router.post('/track', async (req, res) => {
    const { visitorId, page, type, asset, version } = req.body ?? {}
    if (typeof visitorId !== 'string' || !/^[a-f0-9-]{32,36}$/i.test(visitorId)) return res.status(400).json({ error: 'invalid_visitor' })
    if (typeof page !== 'string' || page.length > 180 || !page.startsWith('/') || page.startsWith('/admin')) return res.status(400).json({ error: 'invalid_page' })
    if (!['page_view', 'download_click', 'download_served'].includes(type)) return res.status(400).json({ error: 'invalid_event' })
    if (type !== 'page_view' && (typeof asset !== 'string' || asset.length > 80)) return res.status(400).json({ error: 'invalid_asset' })
    const visitorHash = crypto.createHash('sha256').update(visitorId).digest('hex')
    await events.insertOne({
      visitorHash, page, type,
      ...(type === 'page_view' ? {} : { asset }),
      ...(typeof version === 'string' ? { version: version.slice(0, 40) } : {}),
      createdAt: new Date(),
    })
    res.status(202).json({ ok: true })
  })
  return router
}
