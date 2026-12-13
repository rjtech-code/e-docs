import { useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../lib/api'

export default function Contact() {
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState('')
  const [error, setError] = useState(false)
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    setBusy(true); setStatus(''); setError(false)
    try {
      await api.submitContact({ name: String(form.get('name')), email: String(form.get('email')), subject: String(form.get('subject')), message: String(form.get('message')) })
      e.currentTarget.reset()
      setStatus('Your enquiry has been sent to the E-Docs team.')
    } catch (err) {
      setError(true); setStatus(err instanceof Error ? err.message : 'Could not send your enquiry. Please try again.')
    } finally { setBusy(false) }
  }
  return <main className="mx-auto max-w-3xl px-5 py-12">
    <Link to="/" className="text-sm font-semibold text-primary">← Back to E-Docs</Link>
    <div className="mt-6"><p className="text-sm font-bold uppercase tracking-widest text-primary">Adligare Tech support</p><h1 className="mt-2 font-display text-3xl font-bold">Contact E-Docs</h1><p className="mt-3 text-muted-foreground">Send a question about PDF tools, accounts, documents or technical support. Never include passwords or private document contents.</p></div>
    <form onSubmit={submit} className="mt-8 grid gap-4 rounded-3xl border border-border bg-white p-6 shadow-sm">
      <label className="grid gap-2 text-sm font-semibold">Name<input name="name" required minLength={2} maxLength={100} className="rounded-xl border border-border px-4 py-3 font-normal"/></label>
      <label className="grid gap-2 text-sm font-semibold">Email<input name="email" type="email" required maxLength={160} className="rounded-xl border border-border px-4 py-3 font-normal"/></label>
      <label className="grid gap-2 text-sm font-semibold">Subject<input name="subject" maxLength={140} className="rounded-xl border border-border px-4 py-3 font-normal"/></label>
      <label className="grid gap-2 text-sm font-semibold">Message<textarea name="message" required minLength={10} maxLength={4000} rows={6} className="rounded-xl border border-border px-4 py-3 font-normal"/></label>
      <button disabled={busy} className="rounded-xl bg-primary px-5 py-3 font-semibold text-white disabled:opacity-60">{busy ? 'Sending…' : 'Send enquiry'}</button>
      {status && <p role="status" className={error ? 'text-sm text-destructive' : 'text-sm text-primary'}>{status}</p>}
    </form>
  </main>
}
