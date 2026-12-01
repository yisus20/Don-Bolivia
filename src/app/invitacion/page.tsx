import type { Metadata } from 'next'
import { BirthdayInvitation } from '@/components/BirthdayInvitation'

export const metadata: Metadata = {
  title: {
    absolute: 'Cumple Yisus — Invitación',
  },
  description:
    'Estás invitado/a a celebrar el cumple de Yisus. Ubicación, playlist, mesa de regalos, dress code y confirmación de asistencia.',
}

export default function InvitacionPage() {
  return <BirthdayInvitation />
}
