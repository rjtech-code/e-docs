import { API_BASE } from './api'

const SESSION_KEY = 'edocs_analytics_session'

function sessionId(): string {
  try {
    let id = sessionStorage.getItem(SESSION_KEY)
    if (!id) { id = crypto.randomUUID(); sessionStorage.setItem(SESSION_KEY, id) }
    return id
  } catch {
    return crypto.randomUUID()
  }
}

function analyticsAllowed() { try { return localStorage.getItem('edocs_analytics_consent') === 'granted' } catch { return false } }

export function trackAnalytics(type: 'page_view' | 'download_click' | 'download_served', page: string, asset?: string, version?: string) {
  if (page.startsWith('/admin') || !analyticsAllowed()) return
  void fetch(`${API_BASE}/api/analytics/track`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ visitorId: sessionId(), page, type, asset, version }),
    keepalive: true,
  }).catch(() => {})
}
