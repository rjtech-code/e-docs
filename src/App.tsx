import Contact from './pages/Contact'
import { Suspense, lazy, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Routes, Route, Navigate } from 'react-router-dom'
import AppShell from './components/AppShell'
import { Spinner } from './components/ToolShell'
import Home from './pages/Home'
import AllTools from './pages/AllTools'
import NotFound from './pages/NotFound'
import Login from './pages/Login'
import Signup from './pages/Signup'
import AppHome from './pages/AppHome'
import PdfSmartSearch from './pages/PdfSmartSearch'
import History from './pages/History'
import SettingsPage from './pages/Settings'
import AdminPanel from './pages/AdminPanel'
import Privacy from './pages/Privacy'
import AnalyticsConsent from './components/AnalyticsConsent'
import { ProtectedRoute } from './components/ProtectedRoute'
import { trackAnalytics } from './lib/analytics'

const MergePdf = lazy(() => import('./pages/tools/MergePdf'))
const SplitPdf = lazy(() => import('./pages/tools/SplitPdf'))
const CompressPdf = lazy(() => import('./pages/tools/CompressPdf'))
const PdfToWord = lazy(() => import('./pages/tools/PdfToWord'))
const PdfToPowerpoint = lazy(() => import('./pages/tools/PdfToPowerpoint'))
const PdfToExcel = lazy(() => import('./pages/tools/PdfToExcel'))
const WordToPdf = lazy(() => import('./pages/tools/WordToPdf'))
const PowerpointToPdf = lazy(() => import('./pages/tools/PowerpointToPdf'))
const ExcelToPdf = lazy(() => import('./pages/tools/ExcelToPdf'))
const EditPdf = lazy(() => import('./pages/tools/EditPdf'))
const PdfToJpg = lazy(() => import('./pages/tools/PdfToJpg'))
const JpgToPdf = lazy(() => import('./pages/tools/JpgToPdf'))
const SignPdf = lazy(() => import('./pages/tools/SignPdf'))
const WatermarkPdf = lazy(() => import('./pages/tools/WatermarkPdf'))
const RotatePdf = lazy(() => import('./pages/tools/RotatePdf'))
const HtmlToPdf = lazy(() => import('./pages/tools/HtmlToPdf'))
const UnlockPdf = lazy(() => import('./pages/tools/UnlockPdf'))
const ProtectPdf = lazy(() => import('./pages/tools/ProtectPdf'))
const OrganizePdf = lazy(() => import('./pages/tools/OrganizePdf'))
const PdfToPdfA = lazy(() => import('./pages/tools/PdfToPdfA'))
const RepairPdf = lazy(() => import('./pages/tools/RepairPdf'))
const PageNumbers = lazy(() => import('./pages/tools/PageNumbers'))
const ScanToPdf = lazy(() => import('./pages/tools/ScanToPdf'))
const OcrPdf = lazy(() => import('./pages/tools/OcrPdf'))
const ComparePdf = lazy(() => import('./pages/tools/ComparePdf'))
const RedactPdf = lazy(() => import('./pages/tools/RedactPdf'))
const CropPdf = lazy(() => import('./pages/tools/CropPdf'))
const Translate = lazy(() => import('./pages/tools/Translate'))


const SEO_PAGES: Record<string, { title: string; description: string; keywords: string }> = {
  '/': { title: 'Free PDF Tools & Document Translation | E-Docs by Adligare Tech', description: 'Use 28 free PDF tools to merge, split, compress, convert, sign and protect documents. Translate PDF, Word and text into Hindi and 10 Indian languages.', keywords: 'free PDF tools, online PDF editor, PDF converter, Hindi PDF translation, merge PDF, compress PDF, E-Docs' },
  '/all-tools': { title: 'All 28 Free PDF Tools | E-Docs', description: 'Explore all 28 free E-Docs tools for merging, splitting, compressing, converting, editing, signing, scanning, OCR and translating PDF documents.', keywords: 'all PDF tools, free PDF utilities, online PDF tools, E-Docs tools' },
  '/pdf-smart-search': { title: 'Search Inside PDF Files | E-Docs PDF Smart Search', description: 'Find words and information inside PDF documents with E-Docs PDF Smart Search.', keywords: 'search PDF, find text in PDF, PDF smart search' },
  '/translate': { title: 'Translate PDF and Documents into Hindi | E-Docs', description: 'Translate PDF, DOCX and text documents between English, Hindi and 10 Indian languages. Download translated content as TXT, Word or PDF.', keywords: 'translate PDF to Hindi, document translation, Hindi translator, Indian language translation' },
  '/merge-pdf': { title: 'Merge PDF Files Online for Free | E-Docs', description: 'Combine multiple PDF files into one document online with the free E-Docs PDF merger.', keywords: 'merge PDF, combine PDF files, PDF merger free' },
  '/split-pdf': { title: 'Split PDF Pages Online for Free | E-Docs', description: 'Extract selected pages or split a PDF into smaller documents using E-Docs.', keywords: 'split PDF, extract PDF pages, separate PDF pages' },
  '/compress-pdf': { title: 'Compress PDF Online for Free | E-Docs', description: 'Reduce PDF file size with E-Docs and choose a compression level for easier sharing and uploading.', keywords: 'compress PDF, reduce PDF size, PDF compressor' },
  '/pdf-to-word': { title: 'Convert PDF to Word Online | E-Docs', description: 'Convert PDF documents into editable Word files with E-Docs.', keywords: 'PDF to Word, convert PDF DOCX, PDF converter' },
  '/pdf-to-powerpoint': { title: 'Convert PDF to PowerPoint | E-Docs', description: 'Turn PDF pages into a PowerPoint presentation using E-Docs.', keywords: 'PDF to PowerPoint, PDF to PPTX converter' },
  '/pdf-to-excel': { title: 'Convert PDF to Excel | E-Docs', description: 'Extract PDF tables and convert them into Excel spreadsheets with E-Docs.', keywords: 'PDF to Excel, convert PDF XLSX, PDF table converter' },
  '/word-to-pdf': { title: 'Convert Word to PDF Online | E-Docs', description: 'Convert DOCX Word documents into PDF files with the free E-Docs converter.', keywords: 'Word to PDF, DOCX to PDF, document converter' },
  '/powerpoint-to-pdf': { title: 'Convert PowerPoint to PDF | E-Docs', description: 'Convert PowerPoint presentations into PDF documents using E-Docs.', keywords: 'PowerPoint to PDF, PPTX to PDF' },
  '/excel-to-pdf': { title: 'Convert Excel to PDF | E-Docs', description: 'Convert Excel spreadsheets into shareable PDF documents with E-Docs.', keywords: 'Excel to PDF, XLSX to PDF, spreadsheet converter' },
  '/edit-pdf': { title: 'Edit PDF Online | E-Docs', description: 'Make changes to PDF documents with the free E-Docs online PDF editor.', keywords: 'edit PDF, online PDF editor, modify PDF' },
  '/pdf-to-jpg': { title: 'Convert PDF to JPG Images | E-Docs', description: 'Export PDF pages as JPG images with E-Docs.', keywords: 'PDF to JPG, convert PDF to image' },
  '/jpg-to-pdf': { title: 'Convert JPG Images to PDF | E-Docs', description: 'Combine JPG images into a PDF document using E-Docs.', keywords: 'JPG to PDF, image to PDF converter' },
  '/sign-pdf': { title: 'Sign PDF Online for Free | E-Docs', description: 'Add your drawn or typed signature to PDF documents with the E-Docs PDF signing tool.', keywords: 'sign PDF, electronic PDF signature, add signature to PDF' },
  '/watermark-pdf': { title: 'Add Watermark to PDF | E-Docs', description: 'Place text or image watermarks across PDF pages with E-Docs.', keywords: 'watermark PDF, add PDF watermark' },
  '/rotate-pdf': { title: 'Rotate PDF Pages Online | E-Docs', description: 'Rotate PDF pages to the correct orientation with the free E-Docs tool.', keywords: 'rotate PDF, change PDF page orientation' },
  '/html-to-pdf': { title: 'Convert HTML to PDF | E-Docs', description: 'Create a PDF document from an HTML webpage or markup with E-Docs.', keywords: 'HTML to PDF, webpage to PDF converter' },
  '/unlock-pdf': { title: 'Unlock PDF with Your Password | E-Docs', description: 'Remove PDF restrictions from a document when you know its password.', keywords: 'unlock PDF, remove PDF password' },
  '/protect-pdf': { title: 'Protect PDF with a Password | E-Docs', description: 'Add password protection to PDF documents with E-Docs.', keywords: 'protect PDF, password protect PDF, encrypt PDF' },
  '/organize-pdf': { title: 'Organize and Reorder PDF Pages | E-Docs', description: 'Reorder, arrange and organize pages in your PDF documents with E-Docs.', keywords: 'organize PDF, reorder PDF pages, arrange PDF' },
  '/pdf-to-pdfa': { title: 'Convert PDF to PDF/A | E-Docs', description: 'Convert PDF files to the PDF/A archival format with E-Docs.', keywords: 'PDF to PDF/A, archival PDF converter' },
  '/repair-pdf': { title: 'Repair PDF Files Online | E-Docs', description: 'Try to repair damaged or unreadable PDF files using E-Docs.', keywords: 'repair PDF, fix corrupted PDF' },
  '/page-numbers': { title: 'Add Page Numbers to PDF | E-Docs', description: 'Insert page numbers into PDF documents and customize their position and style.', keywords: 'add page numbers PDF, number PDF pages' },
  '/scan-to-pdf': { title: 'Scan Documents to PDF | E-Docs', description: 'Scan paper documents and images into PDF files with E-Docs.', keywords: 'scan to PDF, document scanner PDF' },
  '/ocr-pdf': { title: 'OCR PDF: Make Scanned PDFs Searchable | E-Docs', description: 'Run OCR on scanned PDF documents to make their text searchable and selectable.', keywords: 'OCR PDF, searchable PDF, extract text from scanned PDF' },
  '/compare-pdf': { title: 'Compare Two PDF Documents | E-Docs', description: 'Compare two PDF versions and review text differences with E-Docs.', keywords: 'compare PDF, PDF comparison, compare document versions' },
  '/redact-pdf': { title: 'Redact Sensitive Information in PDF | E-Docs', description: 'Permanently cover sensitive text in PDF documents using the E-Docs redaction tool.', keywords: 'redact PDF, remove sensitive information PDF' },
  '/crop-pdf': { title: 'Crop PDF Pages Online | E-Docs', description: 'Crop PDF page margins and adjust the visible page area with E-Docs.', keywords: 'crop PDF, trim PDF pages' },
  '/contact': { title: 'Contact E-Docs Support | Adligare Tech', description: 'Contact the E-Docs support team for help with PDF tools, document conversion, accounts and technical issues.', keywords: 'E-Docs contact, E-Docs support, PDF tools help, Adligare Tech support' },
  '/privacy': { title: 'E-Docs Privacy Policy | Adligare Tech', description: 'Learn how E-Docs handles documents, account information and anonymous website analytics. Page-view session data is hashed and retained for up to 90 days.', keywords: 'E-Docs privacy policy, Adligare Tech privacy, PDF tools data privacy, anonymous analytics' },
  '/home': { title: 'E-Docs Workspace | Browse Free PDF Tools Without Signing In', description: 'Explore E-Docs tools and start working with PDF files. Browse converters, editors, OCR, signing and document translation. Sign in only when you want account features.', keywords: 'E-Docs workspace, free PDF tools, online document tools, no signup PDF tools' },
  '/login': { title: 'Sign In to E-Docs | Adligare Tech', description: 'Sign in to your E-Docs account to access saved files, usage history and personal settings.', keywords: 'E-Docs login, sign in E-Docs, Adligare Tech account' },
  '/signup': { title: 'Create a Free E-Docs Account | Adligare Tech', description: 'Create an E-Docs account to save documents, review your file history and manage your personal workspace.', keywords: 'E-Docs signup, create E-Docs account, free PDF account' },
};
const PRIVATE_PATHS = new Set(['/dashboard', '/history', '/settings', '/admin']);
const NOINDEX_PATHS = new Set(['/login', '/signup']);

function RouteSeo() {
  const { pathname } = useLocation();
  useEffect(() => {
    trackAnalytics('page_view', pathname);
    const page = SEO_PAGES[pathname];
    const isPrivate = PRIVATE_PATHS.has(pathname) || !page;
    const noIndex = isPrivate || NOINDEX_PATHS.has(pathname);
    const title = isPrivate ? 'Private Account | E-Docs' : page!.title;
    const description = isPrivate ? 'Sign in to access your private E-Docs account and saved documents.' : page!.description;
    document.title = title;
    const setMeta = (selector: string, attr: string, key: string, value: string) => {
      let node = document.head.querySelector<HTMLMetaElement>(selector);
      if (!node) { node = document.createElement('meta'); node.setAttribute(attr, key); document.head.appendChild(node); }
      node.setAttribute('content', value);
    };
    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[name="keywords"]', 'name', 'keywords', isPrivate ? 'E-Docs account' : page!.keywords);
    setMeta('meta[name="robots"]', 'name', 'robots', noIndex ? 'noindex,follow' : 'index,follow,max-image-preview:large');
    setMeta('meta[property="og:title"]', 'property', 'og:title', title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    setMeta('meta[name="author"]', 'name', 'author', 'Adligare Tech · Developed by RJTechForce');
    setMeta('meta[property="og:site_name"]', 'property', 'og:site_name', 'E-Docs by Adligare Tech');
    setMeta('meta[property="og:type"]', 'property', 'og:type', 'website');
    setMeta('meta[property="og:url"]', 'property', 'og:url', window.location.origin + pathname);
    setMeta('meta[property="og:image"]', 'property', 'og:image', window.location.origin + '/adligare-logo.png');
    setMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (noIndex) { canonical?.remove(); }
    else {
      if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical); }
      canonical.href = window.location.origin + pathname;
    }
  }, [pathname]);
  return null;
}

function Loading() {
  return (
    <div className="flex items-center justify-center py-32">
      <Spinner />
    </div>
  )
}

export default function App() {
  return (
    <AppShell>
        <RouteSeo />
        <AnalyticsConsent />
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/all-tools" element={<AllTools />} />
            <Route path="/pdf-smart-search" element={<PdfSmartSearch />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/home" element={<AppHome />} />
            <Route path="/dashboard" element={<Navigate to="/home" replace />} />
            <Route
              path="/history"
              element={
                <ProtectedRoute>
                  <History />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin"
              element={
                <ProtectedRoute adminOnly>
                  <AdminPanel />
                </ProtectedRoute>
              }
            />
            <Route
              path="/settings"
              element={
                <ProtectedRoute>
                  <SettingsPage />
                </ProtectedRoute>
              }
            />
            <Route path="/translate" element={<Translate />} />
            <Route path="/merge-pdf" element={<MergePdf />} />
            <Route path="/split-pdf" element={<SplitPdf />} />
            <Route path="/compress-pdf" element={<CompressPdf />} />
            <Route path="/pdf-to-word" element={<PdfToWord />} />
            <Route path="/pdf-to-powerpoint" element={<PdfToPowerpoint />} />
            <Route path="/pdf-to-excel" element={<PdfToExcel />} />
            <Route path="/word-to-pdf" element={<WordToPdf />} />
            <Route path="/powerpoint-to-pdf" element={<PowerpointToPdf />} />
            <Route path="/excel-to-pdf" element={<ExcelToPdf />} />
            <Route path="/edit-pdf" element={<EditPdf />} />
            <Route path="/pdf-to-jpg" element={<PdfToJpg />} />
            <Route path="/jpg-to-pdf" element={<JpgToPdf />} />
            <Route path="/sign-pdf" element={<SignPdf />} />
            <Route path="/watermark-pdf" element={<WatermarkPdf />} />
            <Route path="/rotate-pdf" element={<RotatePdf />} />
            <Route path="/html-to-pdf" element={<HtmlToPdf />} />
            <Route path="/unlock-pdf" element={<UnlockPdf />} />
            <Route path="/protect-pdf" element={<ProtectPdf />} />
            <Route path="/organize-pdf" element={<OrganizePdf />} />
            <Route path="/pdf-to-pdfa" element={<PdfToPdfA />} />
            <Route path="/repair-pdf" element={<RepairPdf />} />
            <Route path="/page-numbers" element={<PageNumbers />} />
            <Route path="/scan-to-pdf" element={<ScanToPdf />} />
            <Route path="/ocr-pdf" element={<OcrPdf />} />
            <Route path="/compare-pdf" element={<ComparePdf />} />
            <Route path="/redact-pdf" element={<RedactPdf />} />
            <Route path="/crop-pdf" element={<CropPdf />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
    </AppShell>
  )
}
