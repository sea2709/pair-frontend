import type { CSSProperties } from 'react'

interface PHProps {
  tone?: string
  label?: string
  price?: string
  id?: string
  soft?: boolean
  style?: CSSProperties
  className?: string
  children?: React.ReactNode
}

export default function PH({ tone = '#d8c9b6', label, price, id, soft = false, style, className, children }: PHProps) {
  return (
    <div
      className={'ph' + (soft ? ' ph-soft' : '') + (className ? ' ' + className : '')}
      style={{ '--ph-tone': tone, ...style } as CSSProperties}
    >
      {id && <div className="ph-id">{id}</div>}
      {(label || price) && (
        <div className="ph-tag">
          <span>{label}</span>
          {price && <span className="price">{price}</span>}
        </div>
      )}
      {children}
    </div>
  )
}
