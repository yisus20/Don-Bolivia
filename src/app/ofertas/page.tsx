import type { Metadata } from 'next'
import { OffersLandingClient } from '@/components/OffersLandingClient'

export const metadata: Metadata = {
  title: '¡Descuentazoooo! Ofertas Sire & Donner hasta 29% OFF',
  description:
    'Especial de Diciembre en Don Bolivia: 45 modelos oficiales Sire (Marcus Miller & Larry Carlton) y Donner con hasta 29% OFF y ahorros de hasta $450 USD. Calibrados en Cochabamba con envíos asegurados a toda Bolivia.',
  alternates: {
    canonical: 'https://don-bolivia.com/ofertas/',
  },
  openGraph: {
    type: 'website',
    locale: 'es_BO',
    url: 'https://don-bolivia.com/ofertas/',
    siteName: 'Don Bolivia',
    title: '¡Descuentazoooo! Hasta 29% OFF en Sire & Donner — Don Bolivia',
    description:
      '45 instrumentos oficiales Sire y Donner en liquidación de Fin de Año. Ahorra hasta $450 USD. Stock limitado hasta el 25/12/2026.',
    images: [
      {
        url: 'https://don-bolivia.com/hero-instruments.jpg',
        width: 1200,
        height: 800,
        alt: 'Ofertas Fin de Año Don Bolivia — Sire y Donner hasta 29% OFF',
      },
    ],
  },
}

export default function OfertasLandingPage() {
  return <OffersLandingClient />
}
