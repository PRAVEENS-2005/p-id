import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { CloudUpload } from 'lucide-react'
import axios from 'axios'

export default function Upload() {
  const [file, setFile] = useState<File | null>(null)
  const [status, setStatus] = useState<string>('')

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles[0]) setFile(acceptedFiles[0])
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 
      'application/pdf': ['.pdf'], 
      'image/*': ['.png', '.jpg', '.jpeg', '.tiff'] 
    }
  })

  async function handleUpload() {
    if (!file) return
    setStatus('Uploading…')

    try {
      const formData = new FormData()
      formData.append('file', file)

      const res = await axios.post('http://127.0.0.1:8000/analyze', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })

      if (file.type === 'application/pdf') {
        setStatus(`PDF uploaded successfully: ${file.name}`)
      } else {
        // For images, optionally display returned boxed image
        const boxedPath = res.data.boxed_image
        setStatus(`Uploaded image: ${file.name}`)
        // you can set boxedImageUrl state here if needed for preview
        // setBoxedImageUrl(`http://127.0.0.1:8000/results/${boxedPath}`)
      }
    } catch (err) {
      console.error(err)
      setStatus('Upload failed')
    }
  }

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <Card className="p-8">
        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer ${
            isDragActive ? 'border-brand-600 bg-brand-50' : 'border-brand-200'
          }`}
        >
          <input {...getInputProps()} />
          <CloudUpload className="mx-auto h-10 w-10 text-brand-600" />
          <p className="mt-3 font-semibold">Drop a P&ID here</p>
          <p className="text-sm text-brand-700">PDF, PNG, JPG, TIFF</p>
          {file && (
            <div className="mt-4 text-sm">
              Selected: <span className="font-medium">{file.name}</span>
            </div>
          )}
        </div>

        <div className="mt-6 flex items-center gap-3">
          <Button onClick={handleUpload} disabled={!file}>
            Upload
          </Button>
          <div className="text-sm text-brand-700">{status}</div>
        </div>
      </Card>

      <Card>
        <div className="font-semibold text-brand-900">Pipeline</div>
        <ol className="mt-4 space-y-3 text-sm text-brand-800">
          <li>
            <span className="badge badge-ok">1</span> OCR text & tags
          </li>
          <li>
            <span className="badge badge-ok">2</span> Detect symbols (CV, PSV, TT, FT…)
          </li>
          <li>
            <span className="badge badge-ok">3</span> Trace lines & connectivity
          </li>
          <li>
            <span className="badge badge-ok">4</span> Build equipment & loop graph
          </li>
          <li>
            <span className="badge badge-ok">5</span> Validate ISA/ISO and flag issues
          </li>
          <li>
            <span className="badge badge-ok">6</span> Export JSON/XML/CSV
          </li>
        </ol>
      </Card>
    </div>
  )
}
