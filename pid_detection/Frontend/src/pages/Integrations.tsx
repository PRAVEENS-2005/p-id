
import Card from '@/components/ui/Card'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'

export default function Integrations() {
  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <Card>
        <div className="font-semibold">REST API</div>
        <div className="mt-3 grid gap-3">
          <Input placeholder="Base URL e.g., http://localhost:8080/api" />
          <Input placeholder="API Key (optional)" />
          <div className="flex gap-2">
            <Button>Test Connection</Button>
            <button className="btn btn-outline">Save</button>
          </div>
        </div>
      </Card>
      <Card>
        <div className="font-semibold">Export Destinations</div>
        <div className="mt-3 grid gap-3">
          <label className="flex items-center gap-2"><input type="checkbox" defaultChecked /> JSON</label>
          <label className="flex items-center gap-2"><input type="checkbox" /> XML</label>
          <label className="flex items-center gap-2"><input type="checkbox" /> CSV</label>
        </div>
      </Card>
    </div>
  )
}
