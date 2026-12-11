import React, { useMemo } from 'react'
import { EVENT_DATA } from '../data/eventData'

interface BarcodeProps {
  value?: string
  color?: string
  height?: number
  showLabel?: boolean
  labelClassName?: string
  className?: string
}

export const BarcodeSVG: React.FC<BarcodeProps> = ({
  value = EVENT_DATA.receiptNumber,
  color = '#0F172A',
  height = 58,
  showLabel = true,
  labelClassName = 'text-[10px] tracking-[0.26em] font-mono text-slate-500 mt-1.5 text-center w-full',
  className = '',
}) => {
  const bars = useMemo(() => {
    const modules: { x: number; w: number }[] = []
    let cursor = 0

    const pushPattern = (widths: number[]) => {
      widths.forEach((w, idx) => {
        if (idx % 2 === 0) {
          modules.push({ x: cursor, w })
        }
        cursor += w
      })
    }

    pushPattern([2, 1, 1, 2, 3, 2])
    for (let i = 0; i < value.length; i++) {
      const code = value.charCodeAt(i)
      const b1 = ((code * 7 + i * 3) % 3) + 1
      const s1 = ((code * 5 + i * 2) % 2) + 1
      const b2 = ((code * 11 + i * 5) % 3) + 1
      const s2 = ((code * 3 + i * 7) % 2) + 1
      const b3 = ((code * 13 + i) % 2) + 1
      const s3 = ((code * 2 + i * 3) % 2) + 1
      pushPattern([b1, s1, b2, s2, b3, s3])
    }
    pushPattern([2, 3, 1, 1, 1, 2, 2])

    return { modules, totalWidth: cursor }
  }, [value])

  return (
    <div className={`flex flex-col items-center w-full ${className}`}>
      <svg
        viewBox={`0 0 ${bars.totalWidth} ${height}`}
        className="w-full"
        style={{ height: `${height}px` }}
        preserveAspectRatio="none"
        aria-label={`Штрихкод ${value}`}
        role="img"
      >
        {bars.modules.map((bar, i) => (
          <rect key={i} x={bar.x} y={0} width={bar.w} height={height} fill={color} />
        ))}
      </svg>
      {showLabel && <span className={labelClassName}>{value}</span>}
    </div>
  )
}
