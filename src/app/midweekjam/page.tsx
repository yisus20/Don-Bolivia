import type { Metadata } from 'next'
import { MidweekJamInvitation } from '@/components/MidweekJamInvitation'

export const metadata: Metadata = {
  title: {
    absolute: 'ÚLTIMA JAM DEL 2026 — MIDWEEKJAM',
  },
  description:
    'Invitación oficial a la ÚLTIMA JAM DEL 2026 (MIDWEEKJAM) · 20:00 hrs en Club House Condominio Alameda. Ubicación, Traje, Confirmación en tiempo real, Calendario, Historia para IG y Galería de Recuerdos.',
}

export default function MidweekJamPage() {
  return <MidweekJamInvitation />
}
