
export type ComponentNode = {
  id: string
  type: 'pump' | 'valve' | 'sensor' | 'vessel' | 'other'
  label: string
  position: { x: number; y: number }
  meta?: Record<string, any>
}

export type Connection = {
  id: string
  source: string
  target: string
  label?: string
}
