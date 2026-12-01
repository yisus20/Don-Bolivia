'use client'

import React from 'react'
import { usePathname } from 'next/navigation'
import { NavBar } from '@/components/NavBar'
import { Footer } from '@/components/Footer'
import { WhatsAppFloat } from '@/components/WhatsAppFloat'
import { StoreInteractiveProvider } from '@/components/StoreInteractiveProvider'
import { HolidaySnowfall, HolidayRibbon } from '@/components/HolidayAmbience'

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isStandalone =
    pathname.startsWith('/admin') ||
    pathname.startsWith('/invitacion') ||
    pathname.startsWith('/midweekjam')

  if (isStandalone) {
    return <>{children}</>
  }

  return (
    <StoreInteractiveProvider>
      <div className="lux-site-shell">
        <div className="db-grain-overlay" />
        <HolidaySnowfall />
        <HolidayRibbon />
        <NavBar />
        <main className="db-main-content">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </StoreInteractiveProvider>
  )
}
