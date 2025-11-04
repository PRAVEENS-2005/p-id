
import Card from '@/components/ui/Card'
import { Upload, ScanEye, Network, FileText, CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Dashboard() {
  return (
    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
      <Card>
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-brand-600 text-white grid place-items-center"><Upload className="h-5 w-5" /></div>
          <div>
            <div className="font-semibold">Upload & OCR</div>
            <div className="text-sm text-brand-700">Ingest scanned, PDF, or CAD exports</div>
          </div>
        </div>
        <div className="mt-4">
          <Link to="/upload" className="btn btn-primary">Start</Link>
        </div>
      </Card>
      <Card>
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-brand-600 text-white grid place-items-center"><ScanEye className="h-5 w-5" /></div>
          <div>
            <div className="font-semibold">Vision & Symbols</div>
            <div className="text-sm text-brand-700">Detect ISA/ISO symbols across styles</div>
          </div>
        </div>
        <div className="mt-4 text-sm text-brand-700">Model-ready previews and overlays</div>
      </Card>
      <Card>
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-brand-600 text-white grid place-items-center"><Network className="h-5 w-5" /></div>
          <div>
            <div className="font-semibold">Connectivity Graph</div>
            <div className="text-sm text-brand-700">Map lines, loops, and flow direction</div>
          </div>
        </div>
      </Card>
      <Card>
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-brand-600 text-white grid place-items-center"><FileText className="h-5 w-5" /></div>
          <div>
            <div className="font-semibold">Structured Output</div>
            <div className="text-sm text-brand-700">Export JSON / XML / CSV</div>
          </div>
        </div>
      </Card>
      <Card>
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-brand-600 text-white grid place-items-center"><CheckCircle2 className="h-5 w-5" /></div>
          <div>
            <div className="font-semibold">Validation</div>
            <div className="text-sm text-brand-700">Flag missing labels and ambiguities</div>
          </div>
        </div>
      </Card>
    </div>
  )
}
