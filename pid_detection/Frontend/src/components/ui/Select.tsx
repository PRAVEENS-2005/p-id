
import type { SelectHTMLAttributes } from 'react'
export default function Select(props: SelectHTMLAttributes<HTMLSelectElement>) {
  const { className = '', children, ...rest } = props
  return (
    <select className={`w-full rounded-xl border border-brand-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-300 ${className}`} {...rest}>
      {children}
    </select>
  )
}
