import { useState, useEffect } from 'react'
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch'

export default function Review() {
  const [file, setFile] = useState(null)
  const [boxedImageUrl, setBoxedImageUrl] = useState(null)
  const [status, setStatus] = useState('')
  const [resultData, setResultData] = useState(null)

  // ✅ Auto-load last backend result on mount
  useEffect(() => {
    const loadLastResult = async () => {
      try {
        const res = await fetch("http://127.0.0.1:8000/results/latest.json")
        if (!res.ok) return
        const data = await res.json()

        const boxedPath =
          data.analysis_info?.image_name?.replace(/\.[^/.]+$/, "") + "_boxed.png"
        const boxedUrl = `http://127.0.0.1:8000/results/${boxedPath}`

        setBoxedImageUrl(boxedUrl)
        setResultData(data)
        setStatus("Loaded latest analysis")
      } catch {
        console.log("No previous results found")
      }
    }
    loadLastResult()
  }, []) // runs fresh on every reload

  // ✅ Manual JSON chooser
  const handleJsonUpload = (event) => {
    const jsonFile = event.target.files?.[0]
    if (!jsonFile) return
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string)
        setResultData(data)

        const boxedPath =
          data.analysis_info?.image_name?.replace(/\.[^/.]+$/, "") + "_boxed.png"
        setBoxedImageUrl(`http://127.0.0.1:8000/results/${boxedPath}`)
        setStatus(`Loaded from ${jsonFile.name}`)
      } catch {
        alert("Invalid JSON file")
      }
    }
    reader.readAsText(jsonFile)
  }

  // ✅ Handle image selection
  const handleFileChange = (event) => {
    const selectedFile = event.target.files?.[0]
    if (selectedFile) setFile(selectedFile)
  }

  // ✅ Upload new image
  const handleUpload = async () => {
    if (!file) return
    setStatus('Uploading...')
    const formData = new FormData()
    formData.append('file', file)

    try {
      const res = await fetch('http://127.0.0.1:8000/analyze', {
        method: 'POST',
        body: formData,
      })

      const data = await res.json()
      const boxedPath = data.boxed_image
      const boxedUrl = `http://127.0.0.1:8000/results/${boxedPath}`

      setBoxedImageUrl(boxedUrl)
      setResultData(data.result_json)
      setStatus(`Processed: ${file.name}`)

      // Save as latest.json in backend
      await fetch("http://127.0.0.1:8000/save_latest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data.result_json),
      })
    } catch {
      setStatus('Upload failed')
    }
  }

  return (
    <div className="flex flex-col items-center">
      <div className="bg-white rounded-lg border border-slate-200 shadow-sm w-full max-w-6xl">

        {/* File chooser + Upload */}
        <div className="flex items-center gap-3 p-4 border-b border-slate-200">
          <label className="inline-block bg-purple-600 text-white px-4 py-2 rounded-lg cursor-pointer hover:bg-purple-700 transition-colors">
            {file ? file.name : 'Choose Image'}
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />
          </label>
          <button
            className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={handleUpload}
            disabled={!file}
          >
            Upload & Analyze
          </button>

          {/* Manual JSON selector */}
          <label className="inline-block ml-4 bg-blue-600 text-white px-4 py-2 rounded-lg cursor-pointer hover:bg-blue-700 transition-colors">
            Load JSON
            <input
              type="file"
              accept=".json"
              className="hidden"
              onChange={handleJsonUpload}
            />
          </label>

          <span className="ml-auto text-sm text-slate-600">{status}</span>
        </div>

        {/* Image viewer */}
        <div className="p-4">
          {boxedImageUrl && (
            <img
              src={boxedImageUrl}
              alt="Boxed P&ID"
              className="max-w-full h-auto select-none rounded-lg shadow-md mx-auto"
              style={{ maxHeight: '70vh' }}
            />
          )}
        </div>

        {/* JSON Output Table */}
        {resultData && (
          <div className="p-4 border-t border-slate-200">
            <h3 className="text-lg font-semibold mb-2">Component Summary</h3>
            <table className="w-full border border-slate-300 mb-6">
              <thead className="bg-slate-100">
                <tr>
                  <th className="border px-2 py-1">Component</th>
                  <th className="border px-2 py-1">Quantity</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(resultData.component_summary).map(([name, qty], idx) => (
                  <tr key={idx}>
                    <td className="border px-2 py-1">{name}</td>
                    <td className="border px-2 py-1">{qty}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <h3 className="text-lg font-semibold mb-2">Detailed Components</h3>
            <table className="w-full border border-slate-300">
              <thead className="bg-slate-100">
                <tr>
                  <th className="border px-2 py-1">Serial #</th>
                  <th className="border px-2 py-1">Name</th>
                  <th className="border px-2 py-1">ID</th>
                </tr>
              </thead>
              <tbody>
                {resultData.components_list.map((comp, idx) => (
                  <tr key={idx}>
                    <td className="border px-2 py-1">{comp.serial_number}</td>
                    <td className="border px-2 py-1">{comp.component_name}</td>
                    <td className="border px-2 py-1">{comp.component_id}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

