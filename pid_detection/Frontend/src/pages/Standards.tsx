
import Card from '@/components/ui/Card'
import Select from '@/components/ui/Select'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'

export default function Standards() {
  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <Card>
        <div className="font-semibold">Choose Standard</div>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <div>
            <label className="text-sm">Standard</label>
            <Select defaultValue="ISA">
              <option value="ISA">ISA 5.1</option>
              <option value="ISO">ISO 14617</option>
            </Select>
          </div>
          <div>
            <label className="text-sm">Version</label>
            <Input placeholder="e.g., 2009" />
          </div>
        </div>
        <div className="mt-4">
          <Button>Validate Current Graph</Button>
        </div>
      </Card>
      <Card>
        <div className="font-semibold">Results</div>
        <ul className="mt-3 space-y-2 text-sm">
          <li className="flex items-center justify-between"><span>Instrument bubble uses ISA tag format</span><span className="badge badge-ok">ok</span></li>
          <li className="flex items-center justify-between"><span>Orphan pipe segment</span><span className="badge badge-err">error</span></li>
          <li className="flex items-center justify-between"><span>Deprecated symbol variant</span><span className="badge badge-warn">warn</span></li>
        </ul>
      </Card>
    </div>
  )
}
