import { useState, useEffect } from "react"

interface ComponentRow {
  serial_number: number
  component_name: string
  component_id: string
}

export default function DataTable() {
  const [data, setData] = useState<ComponentRow[]>([])
  const [filter, setFilter] = useState("")

  // ✅ Poll backend every 3 seconds for latest.json
  useEffect(() => {
    const fetchLatest = async () => {
      try {
        const res = await fetch("http://127.0.0.1:8000/results/latest.json", { cache: "no-store" })
        if (!res.ok) return
        const json = await res.json()
        if (json.components_list) setData(json.components_list)
      } catch (err) {
        console.log("Error fetching latest.json", err)
      }
    }

    fetchLatest() // initial load
    const interval = setInterval(fetchLatest, 3000) // poll every 3s
    return () => clearInterval(interval)
  }, [])

  const filteredData = data.filter(
    (row) =>
      row.component_name.toLowerCase().includes(filter.toLowerCase()) ||
      row.component_id.toLowerCase().includes(filter.toLowerCase())
  )

  return (
    <div className="space-y-4">
      <input
        type="text"
        placeholder="Filter by name or ID"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="border px-3 py-2 w-full max-w-sm"
      />
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200 text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="border px-3 py-2 text-left">Serial #</th>
              <th className="border px-3 py-2 text-left">Component Name</th>
              <th className="border px-3 py-2 text-left">Component ID</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((row) => (
              <tr key={row.serial_number}>
                <td className="border px-3 py-2">{row.serial_number}</td>
                <td className="border px-3 py-2">{row.component_name}</td>
                <td className="border px-3 py-2">{row.component_id}</td>
              </tr>
            ))}
            {filteredData.length === 0 && (
              <tr>
                <td colSpan={3} className="text-center border px-3 py-2 text-gray-500">
                  No components found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

