import { useState } from 'react'
import { novaData } from '../data/novaFitness'

const sizeClasses = {
  sm: 'h-11 w-11 sm:h-12 sm:w-12',
  md: 'h-14 w-14',
  hero: 'h-24 w-24 sm:h-28 sm:w-28',
}

export default function NovaLogo({ size = 'sm', className = '' }) {
  const { logoUrl, logoAlt } = novaData.marca
  const [imgError, setImgError] = useState(false)
  const dims = sizeClasses[size] || sizeClasses.sm

  if (logoUrl && !imgError) {
    return (
      <img
        src={logoUrl}
        alt={logoAlt}
        onError={() => setImgError(true)}
        loading="eager"
        className={`shrink-0 rounded-full bg-carbon-950 object-cover ring-2 ring-gold-nova/80 shadow-lg shadow-black/50 ${dims} ${className}`}
      />
    )
  }

  return (
    <div
      role="img"
      aria-label={logoAlt}
      className={`flex shrink-0 items-center justify-center rounded-full border-2 border-gold-nova bg-carbon-900 font-display text-sm font-black tracking-wider text-gold-bright shadow-lg ${dims} ${className}`}
    >
      NF
    </div>
  )
}
