
// Hook your backend here. Endpoints are intentionally empty.
export async function uploadPnid(_: File): Promise<{ jobId: string }> {
  // TODO: call your backend
  return Promise.resolve({ jobId: 'demo-job-123' })
}

export async function getExtraction(jobId: string): Promise<any> {
  // TODO: call your backend
  return Promise.resolve({ jobId, status: 'completed', components: [], connections: [] })
}

export async function validateAgainstStandard(_: 'ISA'|'ISO', __: any): Promise<{ warnings: any[]; errors: any[] }> {
  // TODO: call your backend
  return Promise.resolve({ warnings: [], errors: [] })
}
