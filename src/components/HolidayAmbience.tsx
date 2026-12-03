'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Sparkles, X } from 'lucide-react'

// Deterministic lightweight snow & warm champagne-gold starlight particles (pure CSS transform/opacity)
const SNOW_FLAKES = [
  { id: 1, left: '4%', size: 5, duration: 13, delay: -2, drift: '18px', kind: 'snow' },
  { id: 2, left: '10%', size: 4, duration: 16, delay: -9, drift: '-14px', kind: 'gold' },
  { id: 3, left: '17%', size: 6, duration: 11.5, delay: -4, drift: '22px', kind: 'snow' },
  { id: 4, left: '24%', size: 3.5, duration: 15, delay: -11, drift: '-18px', kind: 'snow' },
  { id: 5, left: '31%', size: 5, duration: 12.5, delay: -6, drift: '15px', kind: 'gold' },
  { id: 6, left: '39%', size: 6, duration: 14.5, delay: -1, drift: '-20px', kind: 'snow' },
  { id: 7, left: '46%', size: 4, duration: 17, delay: -13, drift: '16px', kind: 'snow' },
  { id: 8, left: '53%', size: 5.5, duration: 12, delay: -5, drift: '-15px', kind: 'gold' },
  { id: 9, left: '61%', size: 4.5, duration: 15.5, delay: -8, drift: '20px', kind: 'snow' },
  { id: 10, left: '68%', size: 6.5, duration: 13.5, delay: -3, drift: '-22px', kind: 'snow' },
  { id: 11, left: '75%', size: 4, duration: 16.5, delay: -12, drift: '14px', kind: 'gold' },
  { id: 12, left: '82%', size: 5.5, duration: 11, delay: -7, drift: '-16px', kind: 'snow' },
  { id: 13, left: '89%', size: 4, duration: 14, delay: -10, drift: '18px', kind: 'snow' },
  { id: 14, left: '95%', size: 5, duration: 12.8, delay: -2.5, drift: '-14px', kind: 'gold' },
  { id: 15, left: '14%', size: 3.5, duration: 18, delay: -15, drift: '12px', kind: 'snow' },
  { id: 16, left: '42%', size: 3.5, duration: 19, delay: -16, drift: '-12px', kind: 'gold' },
  { id: 17, left: '71%', size: 3.5, duration: 17.5, delay: -14, drift: '14px', kind: 'snow' },
  { id: 18, left: '86%', size: 4.5, duration: 15.2, delay: -6.5, drift: '-18px', kind: 'snow' },
]

export function HolidaySnowfall() {
  return (
    <div className="xmas-snow-layer" aria-hidden="true">
      {SNOW_FLAKES.map(f => (
        <span
          key={f.id}
          className={`xmas-flake ${f.kind === 'gold' ? 'xmas-flake--gold' : ''}`}
          style={{
            left: f.left,
            width: `${f.size}px`,
            height: `${f.size}px`,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
            // @ts-expect-error custom CSS var per particle
            '--xmas-drift': f.drift,
          }}
        />
      ))}
    </div>
  )
}

export function HolidayRibbon() {
  const [dismissed, setDismissed] = useState(false)
  if (dismissed) return null

  return (
    <div className="xmas-ribbon" role="region" aria-label="Promoción navideña de Fin de Año">
      <div className="xmas-ribbon__inner">
        <Link href="/catalogo?descuentos=1" className="xmas-ribbon__link">
          <Sparkles size={13} className="xmas-ribbon__icon" aria-hidden="true" />
          <span className="xmas-ribbon__text">
            <strong>ESPECIAL FIN DE AÑO</strong> · ¡Descuentazoooo de hasta <strong>29% OFF</strong> en instrumentos Sire y Donner! Stock limitado
          </span>
          <span className="xmas-ribbon__cta">Ver ofertas →</span>
        </Link>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          className="xmas-ribbon__close"
          aria-label="Cerrar aviso de ofertas"
        >
          <X size={13} />
        </button>
      </div>
    </div>
  )
}

export function HolidayLightsGarland() {
  const bulbs = Array.from({ length: 18 }, (_, i) => i)
  return (
    <div className="xmas-garland" aria-hidden="true">
      <div className="xmas-garland__wire" />
      <div className="xmas-garland__bulbs">
        {bulbs.map(idx => (
          <span
            key={idx}
            className={`xmas-bulb xmas-bulb--${idx % 3}`}
            style={{ animationDelay: `${(idx % 6) * 0.45}s` }}
          />
        ))}
      </div>
    </div>
  )
}

export function HolidayOrnamentBadge() {
  return (
    <svg
      className="xmas-ornament-svg"
      width="32"
      height="42"
      viewBox="0 0 32 42"
      fill="none"
      aria-hidden="true"
    >
      <line x1="16" y1="0" x2="16" y2="10" stroke="#D4AF37" strokeWidth="1.4" />
      <rect x="12.5" y="9" width="7" height="4" rx="1.2" fill="#D4AF37" />
      <circle cx="16" cy="25" r="12.5" fill="url(#xmasBaubleGrad)" stroke="#E6C767" strokeWidth="1.2" />
      <path
        d="M8.5 22.5C11.5 25.5 20.5 25.5 23.5 22.5"
        stroke="#F6E2A3"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M16 17.5L17.1 20.4L20.1 20.6L17.8 22.4L18.5 25.3L16 23.7L13.5 25.3L14.2 22.4L11.9 20.6L14.9 20.4L16 17.5Z"
        fill="#FAF3D3"
      />
      <circle cx="12" cy="19" r="2" fill="rgba(255,255,255,0.38)" />
      <defs>
        <radialGradient id="xmasBaubleGrad" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(12 19) rotate(45) scale(19)">
          <stop stopColor="#B8242E" />
          <stop offset="0.65" stopColor="#7C1320" />
          <stop offset="1" stopColor="#3F0810" />
        </radialGradient>
      </defs>
    </svg>
  )
}
