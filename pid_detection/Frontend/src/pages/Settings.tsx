
import Card from '@/components/ui/Card'
import Input from '@/components/ui/Input'
import Select from '@/components/ui/Select'

export default function Settings() {
  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <Card>
        <div className="font-semibold">General</div>
        <div className="mt-3 grid gap-3">
          <label className="text-sm">Project Name</label>
          <Input placeholder="My P&ID Project" />
          <label className="text-sm">Default Standard</label>
          <Select defaultValue="ISA">
            <option value="ISA">ISA 5.1</option>
            <option value="ISO">ISO 14617</option>
          </Select>
        </div>
      </Card>
      <Card>
        <div className="font-semibold">AI Inference</div>
        <div className="mt-3 grid gap-3">
          <label className="text-sm">OCR Engine</label>
          <Select defaultValue="tesseract">
            <option value="tesseract">Tesseract</option>
            <option value="custom">Custom</option>
          </Select>
          <label className="text-sm">Confidence Threshold</label>
          <Input type="number" defaultValue={0.7} step="0.05" />
        </div>
      </Card>
    </div>
  )
}
