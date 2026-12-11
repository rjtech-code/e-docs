import { useState } from 'react'
import { trackAnalytics } from '../lib/analytics'

export default function AnalyticsConsent() {
  const [choice, setChoice] = useState(() => { try { return localStorage.getItem('edocs_analytics_consent') || 'unset' } catch { return 'rejected' } })
  if (window.location.pathname.startsWith('/admin')) return null
  if (choice !== 'unset') return <button onClick={() => setChoice('unset')} className="fixed bottom-3 right-3 z-[100] rounded-full border border-sky-200 bg-white px-3 py-2 text-xs font-semibold text-sky-700 shadow-lg">Analytics settings</button>
  const choose = (value: 'granted' | 'rejected') => {
    try { localStorage.setItem('edocs_analytics_consent', value) } catch { /* analytics stays disabled if storage is unavailable */ }
    setChoice(value)
    if (value === 'granted') trackAnalytics('page_view', window.location.pathname)
  }
  return <aside role="dialog" aria-label="Analytics privacy choices" className="fixed inset-x-4 bottom-4 z-[100] mx-auto max-w-2xl rounded-2xl border border-sky-100 bg-white p-4 shadow-2xl sm:flex sm:items-center sm:gap-4">
    <div className="min-w-0 flex-1"><p className="font-semibold text-slate-900">Help us improve E-Docs</p><p className="mt-1 text-sm text-slate-600">Allow anonymous page-visit analytics? We use a random tab-session ID, hash it before storage and never collect raw IP addresses or document contents.</p></div>
    <div className="mt-3 flex shrink-0 gap-2 sm:mt-0"><button onClick={() => choose('rejected')} className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700">Reject</button><button onClick={() => choose('granted')} className="rounded-lg bg-sky-600 px-3 py-2 text-sm font-semibold text-white">Allow analytics</button></div>
  </aside>
}
