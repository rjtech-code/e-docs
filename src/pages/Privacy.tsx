export default function Privacy() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-16 text-slate-800">
      <p className="text-sm font-semibold uppercase tracking-widest text-sky-700">Adligare Tech · Privacy</p>
      <h1 className="mt-3 text-4xl font-bold">E-Docs Privacy Policy</h1>
      <p className="mt-4 text-lg text-slate-600">This summary explains how E-Docs handles account data, documents and anonymous website analytics. The complete legal policy should be reviewed before production launch.</p>
      <section className="mt-10 space-y-3"><h2 className="text-2xl font-bold">Documents and account information</h2><p>E-Docs processes files locally in the browser for supported tools. If you create an account and choose to save output history, the service may store account details and saved-file metadata and files to provide those features. Do not upload documents unless you are authorised to use them.</p></section>
      <section className="mt-8 space-y-3"><h2 className="text-2xl font-bold">Anonymous website analytics</h2><p>Only after you choose “Allow analytics” in the website privacy prompt, we record page views and anonymous tab-session counts to understand which public pages and tools are useful. A random session identifier is held only in the current browser tab and is hashed before storage. Analytics records do not contain raw IP addresses, passwords, document contents or account credentials.</p><p>Analytics event records are automatically deleted after 90 days by the database retention index. You can reject analytics; in that case no page-view events are sent. Login, signup and admin pages are not included in page-view analytics.</p></section>
      <section className="mt-8 space-y-3"><h2 className="text-2xl font-bold">Downloads</h2><p>E-Docs does not currently distribute an APK or browser extension. Downloads created by PDF tools are handled by your browser; this website analytics feature does not count local file-save actions as application downloads.</p></section>
      <section className="mt-8 space-y-3"><h2 className="text-2xl font-bold">Contact and requests</h2><p>For privacy, access, correction or deletion requests, contact Adligare Tech through the company website. Do not send passwords or sensitive document contents by email.</p></section>
      <p className="mt-10 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">This policy summary is a draft for product disclosure and requires legal review before being treated as the complete privacy notice.</p>
    </div>
  )
}
