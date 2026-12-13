import { MongoClient, GridFSBucket } from 'mongodb'
import bcrypt from 'bcryptjs'

const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/sikshapaper'
const client = new MongoClient(uri)

export const mongo = client
export const db = client.db() // uses the database named in the URI (sikshapaper)
export const users = db.collection('users')
export const history = db.collection('history')
export const analyticsEvents = db.collection('analyticsEvents')
export const contactQueries = db.collection('contactQueries')
/** GridFS bucket — every saved PDF/DOCX/... file's actual bytes live here, in MongoDB itself. */
export const bucket = new GridFSBucket(db, { bucketName: 'files' })

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/**
 * Connects to MongoDB with retries (instead of a blocking top-level await) so the HTTP
 * server can start — and Render/Vercel/etc. see an open port — even while MongoDB is
 * briefly unreachable (e.g. first-boot connectivity hiccups, IP allowlist propagating).
 * Resolves once connected; index.js only marks the API "ready" after this resolves.
 */
export async function connectDB({ retries = Infinity, delayMs = 5000 } = {}) {
  for (let attempt = 1; ; attempt++) {
    try {
      await client.connect()
      break
    } catch (err) {
      if (attempt >= retries) throw err
      console.error(`MongoDB connection attempt ${attempt} failed: ${err.message} — retrying in ${delayMs / 1000}s`)
      await sleep(delayMs)
    }
  }

  await users.createIndex({ email: 1 }, { unique: true })
  await history.createIndex({ userId: 1 })
  await history.createIndex({ userId: 1, toolId: 1 })
  await analyticsEvents.createIndex({ createdAt: 1 }, { expireAfterSeconds: 60 * 60 * 24 * 90 })
  await analyticsEvents.createIndex({ type: 1, page: 1, createdAt: -1 })
  await contactQueries.createIndex({ source: 1, createdAt: -1 })

  console.log(`Connected to MongoDB at ${uri}`)

  // Never ship a public default admin credential. Bootstrap the super-admin only
  // from deployment secrets; revoke the old repository sample account if it exists.
  await users.updateOne(
    { email: 'admin@sikshapaper.local', role: 'admin' },
    { $set: { role: 'user' } },
  )
  const adminEmail = String(process.env.ADMIN_EMAIL || '').trim().toLowerCase()
  const adminPassword = process.env.ADMIN_PASSWORD || ''
  if (adminEmail && adminPassword.length >= 16) {
    const passwordHash = bcrypt.hashSync(adminPassword, 12)
    await users.updateOne(
      { email: adminEmail },
      { $set: { name: 'Adligare Super Admin', email: adminEmail, passwordHash, role: 'admin', updatedAt: new Date() },
        $setOnInsert: { createdAt: new Date() } },
      { upsert: true },
    )
    console.log('Configured E-Docs super-admin account from deployment environment.')
  } else {
    console.warn('E-Docs super-admin bootstrap is not configured. Set ADMIN_EMAIL and ADMIN_PASSWORD (16+ characters).')
  }
}
