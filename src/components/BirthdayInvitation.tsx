'use client'

import React, { useState, useEffect, useRef } from 'react'

// ============================================================================
// CONFIGURACIÓN DE LA INVITACIÓN (Cumple Yisus)
// ============================================================================
const TOTAL_HERO_FRAMES = 36
const getFrameSrc = (index: number) =>
  `/invitacion/frames/frame_${String(Math.min(TOTAL_HERO_FRAMES - 1, Math.max(0, index))).padStart(2, '0')}.jpg`

const INVITATION_DATA = {
  topWordmark: 'CUMPLE',
  bottomWordmark: 'YISUS',
  celebrantName: 'YISUS',
  dateShort: 'SÁB 28 NOV 2026 · 17:00H',
  dateFull: 'Sábado 28 de Noviembre de 2026 · 17:00 hrs',

  location: {
    venueName: 'CLUB HOUSE CONDOMINIO ALAMEDA',
    address: 'Condominio Alameda',
    dateValue: '28 de Noviembre de 2026',
    timeValue: '17:00 hrs',
    googleMapsUrl: 'https://maps.app.goo.gl/2Vh1w6huxHY4Bnxc7',
  },

  playlist: {
    title: 'CUMPLE YISUS — PLAYLIST',
    musicStyle: 'Una mezcla cool',
    subtitle: 'Música: Una mezcla cool · Spotify',
    spotifyUrl:
      'https://open.spotify.com/playlist/7sAs5cVEux8pu0ZlD3yq42?si=zKozzWHARVy75CRWmTcaAQ&utm_source=copy-link&pt=9e5416b3a93c9ec7c3a1e255594edde0&pi=JU0j6UEYSamGg',
    spotifyEmbedId: '7sAs5cVEux8pu0ZlD3yq42',
  },

  gifts: {
    message: 'Tranqui, tu presencia es el mejor regalo.',
  },

  dressCode: {
    message: 'Ven como quieras jaja',
  },

  rsvp: {
    deadline: 'Sábado 28 de Noviembre · 17:00 hrs · Club House Condominio Alameda',
    whatsappNumber: '59169423857',
    confirmMessage: 'Gracias! confirmo mi asistencia!',
    declineMessage: 'Gracias, no podre asistir en esta ocación',
  },

  after: {
    title: 'Midweekjam',
    url: 'https://www.midweekjam.xn--dimems-tta.com',
    buttonLabel: 'IR A MIDWEEKJAM',
  },
}

type SectionKey = 'ubicacion' | 'playlist' | 'regalos' | 'dresscode' | 'rsvp' | 'after'

interface MenuSection {
  key: SectionKey
  label: string
  subtitle: string
  image: string
}

const MENU_SECTIONS: MenuSection[] = [
  {
    key: 'ubicacion',
    label: 'UBICACIÓN',
    subtitle: 'Club House Condominio Alameda · 28 Nov · 17:00 hrs',
    image: '/invitacion/ubicacion.jpg',
  },
  {
    key: 'playlist',
    label: 'PLAYLIST',
    subtitle: 'Música: Una mezcla cool · Spotify',
    image: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=1920&q=85',
  },
  {
    key: 'regalos',
    label: 'MESA DE REGALOS',
    subtitle: 'Tranqui, tu presencia es el mejor regalo',
    image: '/invitacion/regalos-liminal-rojo.jpg',
  },
  {
    key: 'dresscode',
    label: 'DRESS CODE',
    subtitle: 'Ven como quieras jaja',
    image: '/invitacion/dresscode.jpg',
  },
  {
    key: 'rsvp',
    label: 'CONFIRMAR ASISTENCIA',
    subtitle: 'RSVP vía WhatsApp · +591 69423857',
    image: '/invitacion/rsvp.jpg',
  },
  {
    key: 'after',
    label: 'AFTER',
    subtitle: 'Midweekjam',
    image: '/invitacion/after-jazz.jpg',
  },
]

export function BirthdayInvitation() {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const framesRef = useRef<(HTMLImageElement | null)[]>(new Array(TOTAL_HERO_FRAMES).fill(null))
  const drawnFrameIdxRef = useRef<number>(-1)
  const targetFrameRef = useRef<number>(0)
  const smoothFrameRef = useRef<number>(0)
  const programmaticTargetIdxRef = useRef<number | null>(null)
  const programmaticScrollTimerRef = useRef<number | null>(null)

  // Scroll & Layout State
  const [expandProgress, setExpandProgress] = useState(0) // 0 = postal, 1 = 100vw x 100dvh
  const [photoLayerOpacity, setPhotoLayerOpacity] = useState(0) // 0 = video canvas, 0->1 = desvanecido suave hacia la foto de Ubicación
  const [scrollHighlightIdx, setScrollHighlightIdx] = useState(0)
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)
  const [viewport, setViewport] = useState({ w: 1440, h: 900, isMobile: false })

  // Interactive UI State
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [activeModal, setActiveModal] = useState<SectionKey | null>(null)

  // Medir viewport real
  useEffect(() => {
    const updateViewport = () => {
      setViewport({
        w: window.innerWidth,
        h: window.innerHeight,
        isMobile: window.innerWidth <= 768,
      })
    }
    updateViewport()
    window.addEventListener('resize', updateViewport)
    return () => window.removeEventListener('resize', updateViewport)
  }, [])

  // Función para pintar un fotograma en el <canvas>
  const drawFrameToCanvas = (frameIdx: number) => {
    const canvas = canvasRef.current
    if (!canvas) return

    // Buscar el fotograma solicitado o el más cercano ya cargado en RAM
    let img = framesRef.current[frameIdx]
    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let offset = 1; offset < TOTAL_HERO_FRAMES; offset++) {
        const prev = frameIdx - offset
        const next = frameIdx + offset
        if (prev >= 0 && framesRef.current[prev]?.complete && framesRef.current[prev]!.naturalWidth > 0) {
          img = framesRef.current[prev]
          break
        }
        if (
          next < TOTAL_HERO_FRAMES &&
          framesRef.current[next]?.complete &&
          framesRef.current[next]!.naturalWidth > 0
        ) {
          img = framesRef.current[next]
          break
        }
      }
    }

    if (!img || !img.complete || img.naturalWidth === 0) return

    if (canvas.width !== img.naturalWidth || canvas.height !== img.naturalHeight) {
      canvas.width = img.naturalWidth
      canvas.height = img.naturalHeight
    }

    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
    drawnFrameIdxRef.current = frameIdx
  }

  // Precarga inteligente por oleadas (Frame 0 instantáneo -> Frames clave -> Todos los 36 frames)
  useEffect(() => {
    let isCancelled = false

    const loadSingleFrame = (idx: number): Promise<void> =>
      new Promise((resolve) => {
        if (framesRef.current[idx]) {
          resolve()
          return
        }
        const img = new Image()
        img.decoding = 'async'
        img.src = getFrameSrc(idx)
        img.onload = () => {
          if (isCancelled) return
          framesRef.current[idx] = img
          if (idx === 0 || drawnFrameIdxRef.current === -1) {
            drawFrameToCanvas(Math.round(smoothFrameRef.current))
          }
          resolve()
        }
        img.onerror = () => resolve()
      })

    const preloadAll = async () => {
      // 1. Frame 0 de inmediato (<20ms)
      await loadSingleFrame(0)
      if (isCancelled) return

      // 2. Oleada rápida de keyframes cada 4 fotogramas para cubrir todo el rango al instante
      const keyIndices = [4, 8, 12, 16, 20, 24, 28, 32, 35]
      await Promise.all(keyIndices.map((idx) => loadSingleFrame(idx)))
      if (isCancelled) return

      // 3. Cargar los fotogramas intermedios restantes para fluidez 60fps
      const remaining: number[] = []
      for (let i = 1; i < TOTAL_HERO_FRAMES; i++) {
        if (!framesRef.current[i]) remaining.push(i)
      }
      await Promise.all(remaining.map((idx) => loadSingleFrame(idx)))
    }

    preloadAll()

    // Loop de interpolación suave de fotogramas en <canvas>
    let rafId = 0
    const renderLoop = () => {
      const target = targetFrameRef.current
      const current = smoothFrameRef.current
      const next = current + (target - current) * 0.28
      smoothFrameRef.current = Math.abs(target - next) < 0.05 ? target : next

      const desiredIdx = Math.min(
        TOTAL_HERO_FRAMES - 1,
        Math.max(0, Math.round(smoothFrameRef.current))
      )

      if (desiredIdx !== drawnFrameIdxRef.current) {
        drawFrameToCanvas(desiredIdx)
      }

      rafId = requestAnimationFrame(renderLoop)
    }

    rafId = requestAnimationFrame(renderLoop)

    return () => {
      isCancelled = true
      cancelAnimationFrame(rafId)
    }
  }, [])

  // Cinemática de scroll en 2 Fases con desvanecido progresivo (crossfade):
  // Fase 1 (0.00 -> 0.34): La postal se expande a pantalla completa mientras el <canvas> avanza los 36 frames del video.
  // Transición (0.33 -> 0.43): Desvanecido progresivo (fade) entre el último frame del video y la foto de UBICACIÓN.
  // Fase 2 (0.38 -> 1.00): A medida que deslizas en móvil/desktop, se va seleccionando cada opción del menú y cambia su foto con desvanecido.
  useEffect(() => {
    let rafId = 0

    const onScroll = () => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => {
        if (!wrapperRef.current) return
        const rect = wrapperRef.current.getBoundingClientRect()
        const maxScroll = wrapperRef.current.offsetHeight - window.innerHeight
        if (maxScroll <= 0) return

        const rawProgress = Math.min(Math.max(-rect.top / maxScroll, 0), 1)

        // Al hacer scroll, el scroll toma siempre el control de la selección y del cambio de foto
        setHoveredIdx(null)

        // Expansión de la caja central (completa en el primer 34% del recorrido)
        const exp = Math.min(Math.max(rawProgress / 0.34, 0), 1)
        setExpandProgress(exp)

        // El video en <canvas> avanza del frame 0 al 35 mientras la postal se expande (0% -> 32%)
        const videoPhaseProgress = Math.min(Math.max(rawProgress / 0.32, 0), 1)
        targetFrameRef.current = videoPhaseProgress * (TOTAL_HERO_FRAMES - 1)

        // En cuanto aparece el menú (exp >= 0.96) con UBICACIÓN marcada,
        // cambia a la foto de UBICACIÓN y luego a cada opción sucesiva conforme avanza el scroll
        if (programmaticTargetIdxRef.current !== null) {
          setPhotoLayerOpacity(1)
          setScrollHighlightIdx(programmaticTargetIdxRef.current)
        } else if (exp >= 0.96) {
          setPhotoLayerOpacity(1)
          const menuScrollPhase = Math.min(Math.max((rawProgress - 0.33) / 0.67, 0), 0.9999)
          const idx = Math.min(
            MENU_SECTIONS.length - 1,
            Math.floor(menuScrollPhase * MENU_SECTIONS.length)
          )
          setScrollHighlightIdx(idx)
        } else {
          setPhotoLayerOpacity(0)
          setScrollHighlightIdx(0)
        }
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true, capture: true })
    window.addEventListener('touchmove', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    onScroll()
    return () => {
      window.removeEventListener('scroll', onScroll, { capture: true } as EventListenerOptions)
      window.removeEventListener('touchmove', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(rafId)
    }
  }, [])

  // Cerrar con tecla Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveModal(null)
        setDrawerOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Dimensiones iniciales de la postal adaptadas a móvil y desktop
  const startW = viewport.isMobile ? Math.min(205, Math.round(viewport.w * 0.54)) : 260
  const startH = viewport.isMobile ? Math.min(290, Math.round(viewport.h * 0.36)) : 370

  const isExpanded = expandProgress >= 0.96
  const activeIdx = !viewport.isMobile && hoveredIdx !== null ? hoveredIdx : scrollHighlightIdx
  const effectivePhotoOpacity = isExpanded ? 1 : photoLayerOpacity

  const handleSelectOption = (key: SectionKey, idx: number) => {
    programmaticTargetIdxRef.current = idx
    if (programmaticScrollTimerRef.current) {
      window.clearTimeout(programmaticScrollTimerRef.current)
    }
    programmaticScrollTimerRef.current = window.setTimeout(() => {
      programmaticTargetIdxRef.current = null
    }, 680)

    setHoveredIdx(null)
    setExpandProgress(1)
    setPhotoLayerOpacity(1)
    setScrollHighlightIdx(idx)
    setDrawerOpen(false)
    setActiveModal(key)

    if (wrapperRef.current) {
      const rect = wrapperRef.current.getBoundingClientRect()
      const wrapperTop = rect.top + window.scrollY
      const maxScroll = wrapperRef.current.offsetHeight - window.innerHeight
      if (maxScroll > 0) {
        const targetMenuPhase = (idx + 0.5) / MENU_SECTIONS.length
        const targetRawProgress = 0.33 + targetMenuPhase * 0.67
        const targetScrollY = Math.round(wrapperTop + targetRawProgress * maxScroll)
        window.scrollTo({
          top: targetScrollY,
          behavior: 'smooth',
        })
      }
    }
  }

  const confirmWhatsAppUrl = `https://wa.me/${INVITATION_DATA.rsvp.whatsappNumber}?text=${encodeURIComponent(
    INVITATION_DATA.rsvp.confirmMessage
  )}`
  const declineWhatsAppUrl = `https://wa.me/${INVITATION_DATA.rsvp.whatsappNumber}?text=${encodeURIComponent(
    INVITATION_DATA.rsvp.declineMessage
  )}`

  return (
    <div className="dd-invitation-root">
      <style>{`
        .dd-invitation-root,
        .dd-invitation-root * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
          -webkit-font-smoothing: antialiased;
        }

        .dd-invitation-root {
          background-color: #fefffa;
          color: #222223;
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif;
          min-height: 100vh;
          min-height: 100dvh;
          position: relative;
        }

        /* ── NAVBAR & MACRO WORDMARKS (DOUBLE DIMANCHE ARCHITECTURE) ── */
        .dd-navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100vh;
          height: 100dvh;
          z-index: 250;
          pointer-events: none;
        }

        .dd-navbar.dd-expanded {
          mix-blend-mode: difference;
        }

        .dd-top-wordmark {
          position: absolute;
          top: max(10px, env(safe-area-inset-top, 10px));
          left: 50%;
          transform: translateX(-50%);
          width: 100%;
          padding: 0 12px;
          text-align: center;
          pointer-events: none;
          user-select: none;
          transition: color 0.35s ease, opacity 0.4s ease;
        }

        .dd-bottom-wordmark {
          position: absolute;
          bottom: max(10px, env(safe-area-inset-bottom, 10px));
          left: 50%;
          transform: translateX(-50%);
          width: 100%;
          padding: 0 12px;
          text-align: center;
          pointer-events: none;
          user-select: none;
          transition: color 0.35s ease, opacity 0.4s ease;
        }

        .dd-macro-title {
          font-family: 'Space Grotesk', 'Plus Jakarta Sans', Arial, sans-serif;
          font-size: clamp(3.4rem, 13.5vw, 12.2rem);
          font-weight: 800;
          letter-spacing: -0.045em;
          line-height: 0.84;
          text-transform: uppercase;
          color: #222223;
          white-space: nowrap;
        }

        .dd-navbar.dd-expanded .dd-macro-title {
          color: #fefffa;
        }

        /* ── TOP RIGHT CONTROLS (HAMBURGER) ── */
        .dd-top-bar {
          position: fixed;
          top: max(16px, env(safe-area-inset-top, 16px));
          right: 20px;
          z-index: 270;
          display: flex;
          align-items: center;
          pointer-events: auto;
        }

        .dd-burger {
          width: 42px;
          height: 42px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 6px;
          cursor: pointer;
          padding: 8px;
          background: transparent;
          border: none;
          -webkit-tap-highlight-color: transparent;
        }

        .dd-burger span {
          display: block;
          width: 26px;
          height: 1.4px;
          background: #222223;
          transition: background 0.25s ease;
        }

        .dd-top-bar.is-expanded .dd-burger span {
          background: #fefffa;
        }

        /* ── STICKY SCROLL CONTAINER ── */
        .dd-wrapper {
          position: relative;
          height: 380vh;
          width: 100%;
        }

        .dd-sticky {
          position: sticky;
          top: 0;
          height: 100vh;
          height: 100dvh;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          background: #fefffa;
        }

        /* ── CENTRAL EXPANDING IMAGE CARD ── */
        .dd-image-box {
          position: relative;
          overflow: hidden;
          z-index: 1;
          border-radius: 0;
          will-change: width, height;
          background: #222223;
        }

        .dd-img {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0;
          transition: opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .dd-img.dd-active {
          opacity: 1;
        }

        .dd-photos-layer {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 2;
          pointer-events: none;
          transition: opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .dd-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(34, 34, 35, 0);
          pointer-events: none;
          z-index: 3;
        }

        /* ── SCROLL DOWN CHEVRON INDICATOR ── */
        .dd-arrow {
          position: absolute;
          z-index: 3;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 5px;
          pointer-events: none;
        }

        .dd-arrow svg {
          width: 14px;
          height: 14px;
          animation: dd-bounce 1.5s ease infinite;
        }

        .dd-arrow-text {
          font-size: 0.56rem;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: #222223;
          opacity: 0.6;
          text-align: center;
          line-height: 1.25;
          font-weight: 500;
        }

        @keyframes dd-bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(5px); }
        }

        /* ── CENTRAL MENU LIST (APPEARS WHEN EXPANDED) ── */
        .dd-locations {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          padding: 96px 16px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.4s ease;
          z-index: 5;
        }

        .dd-locations.dd-visible {
          opacity: 1;
          pointer-events: auto;
        }

        .dd-loc {
          font-size: clamp(1.45rem, 4.3vw, 3.25rem);
          text-transform: uppercase;
          letter-spacing: -0.02em;
          cursor: pointer;
          padding: 5px 16px;
          line-height: 1.14;
          user-select: none;
          font-weight: 300;
          text-decoration: none;
          display: block;
          background: none;
          border: none;
          transition: opacity 0.32s ease, transform 0.32s ease;
          color: #fefffa;
          opacity: 0.32;
          mix-blend-mode: normal;
          -webkit-tap-highlight-color: transparent;
        }

        .dd-loc:hover,
        .dd-loc.dd-highlighted {
          color: #fefffa;
          opacity: 1;
          mix-blend-mode: difference;
        }

        .dd-loc-sub {
          margin-top: 16px;
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.14em;
          color: rgba(254, 255, 250, 0.8);
          font-weight: 400;
          text-align: center;
          max-width: 88vw;
          line-height: 1.4;
          pointer-events: none;
        }

        .dd-loc-hint {
          margin-top: 6px;
          font-size: 9.5px;
          text-transform: uppercase;
          letter-spacing: 0.14em;
          color: rgba(254, 255, 250, 0.48);
          text-align: center;
          pointer-events: none;
        }

        /* ── SLIDE-OVER RIGHT DRAWER ── */
        .dd-menu-overlay {
          position: fixed;
          inset: 0;
          background: rgba(34, 34, 35, 0.38);
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.35s ease-out;
          z-index: 300;
        }

        .dd-menu-overlay.is-active {
          opacity: 1;
          pointer-events: auto;
        }

        .dd-menu-panel {
          position: fixed;
          top: 1vh;
          right: 1vh;
          width: min(760px, 50vw);
          height: 98vh;
          height: 98dvh;
          background: #fefffa;
          border-radius: 4px;
          transform: translateX(104%);
          opacity: 0;
          pointer-events: none;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 56px 50px 40px;
          transition: transform 0.55s cubic-bezier(0.19, 1, 0.22, 1), opacity 0.35s ease-out;
          z-index: 310;
          box-shadow: -12px 0 40px rgba(34, 34, 35, 0.12);
        }

        .dd-menu-panel.is-open {
          transform: translateX(0);
          opacity: 1;
          pointer-events: auto;
        }

        .dd-menu-close {
          position: absolute;
          top: max(22px, env(safe-area-inset-top, 22px));
          right: 24px;
          width: 44px;
          height: 44px;
          background: none;
          border: none;
          cursor: pointer;
          color: #222223;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0.75;
          transition: opacity 0.2s ease, transform 0.2s ease;
          -webkit-tap-highlight-color: transparent;
        }

        .dd-menu-close:hover {
          opacity: 1;
          transform: rotate(90deg);
        }

        .dd-drawer-list {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 14px;
          margin-top: 20px;
        }

        .dd-big-menu-item {
          font-size: clamp(1.5rem, 2.8vw, 2.35rem);
          font-weight: 400;
          text-transform: uppercase;
          letter-spacing: -0.01em;
          color: #222223;
          background: none;
          border: none;
          cursor: pointer;
          text-align: left;
          line-height: 1.15;
          padding: 4px 0;
          transition: opacity 0.25s ease, transform 0.25s ease;
          -webkit-tap-highlight-color: transparent;
        }

        .dd-big-menu-item:hover {
          opacity: 0.45;
          transform: translateX(6px);
        }

        .dd-drawer-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 8px;
          font-size: 13px;
          text-transform: uppercase;
          letter-spacing: 0.04em;
          color: #222223;
          border-top: 1px solid rgba(34, 34, 35, 0.1);
          padding-top: 18px;
          padding-bottom: env(safe-area-inset-bottom, 0px);
        }

        /* ── MINIMALIST MODALS / CAJONES (#fefffa WHITE & #222223 BLACK) ── */
        .dd-booking-overlay {
          display: none;
          position: fixed;
          inset: 0;
          background: rgba(34, 34, 35, 0.6);
          backdrop-filter: blur(5px);
          -webkit-backdrop-filter: blur(5px);
          z-index: 400;
          align-items: center;
          justify-content: center;
          padding: 16px;
        }

        .dd-booking-overlay.is-open {
          display: flex;
        }

        .dd-booking-modal {
          background: #fefffa;
          color: #222223;
          border-radius: 6px;
          width: 100%;
          max-width: 540px;
          max-height: 88vh;
          max-height: 88dvh;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          box-shadow: 0 24px 60px rgba(34, 34, 35, 0.28);
          animation: dd-modal-in 0.28s cubic-bezier(0.19, 1, 0.22, 1);
        }

        .dd-modal-drag-bar {
          display: none;
        }

        @keyframes dd-modal-in {
          from {
            opacity: 0;
            transform: translateY(16px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .dd-modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 15px 18px;
          border-bottom: 1px solid rgba(34, 34, 35, 0.1);
          background: #fefffa;
          flex-shrink: 0;
        }

        .dd-modal-title {
          flex: 1;
          font-size: 13px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          text-align: center;
          color: #222223;
          margin-left: 34px;
        }

        .dd-modal-close-btn {
          background: none;
          border: none;
          cursor: pointer;
          width: 34px;
          height: 34px;
          border-radius: 5px;
          color: rgba(34, 34, 35, 0.6);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.15s ease, color 0.15s ease;
          -webkit-tap-highlight-color: transparent;
        }

        .dd-modal-close-btn:hover {
          background: rgba(34, 34, 35, 0.06);
          color: #222223;
        }

        .dd-modal-body {
          padding: 22px 22px max(26px, env(safe-area-inset-bottom, 26px));
          display: flex;
          flex-direction: column;
          gap: 16px;
          overflow-y: auto;
          background: #fefffa;
        }

        /* ── EDITORIAL MINIMALIST CENTERED STATEMENT (REGALOS, DRESS CODE, AFTER) ── */
        .dd-minimal-editorial {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: #fefffa;
          min-height: 230px;
          padding: 58px 28px max(64px, env(safe-area-inset-bottom, 58px));
          text-align: center;
        }

        .dd-minimal-quote {
          font-size: clamp(1.3rem, 2.5vw, 1.7rem);
          font-weight: 300;
          color: #222223;
          letter-spacing: -0.01em;
          line-height: 1.42;
          max-width: 400px;
          margin: 0 auto;
          text-align: center;
        }

        .dd-modal-intro {
          font-size: 12px;
          color: rgba(34, 34, 35, 0.6);
          text-align: center;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          line-height: 1.5;
        }

        .dd-venue-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .dd-venue-btn {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          min-height: 48px;
          padding: 15px 18px;
          border: 1.5px solid rgba(34, 34, 35, 0.16);
          border-radius: 5px;
          background: #fefffa;
          cursor: pointer;
          font-size: 12.5px;
          font-weight: 500;
          color: #222223;
          text-align: left;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          text-decoration: none;
          transition: border-color 0.15s ease, background 0.15s ease;
        }

        .dd-venue-btn:hover {
          border-color: #222223;
          background: rgba(34, 34, 35, 0.03);
        }

        .dd-info-card {
          border: 1.5px solid rgba(34, 34, 35, 0.12);
          border-radius: 5px;
          padding: 16px 18px;
          background: #fefffa;
          display: flex;
          flex-direction: column;
          gap: 11px;
        }

        .dd-info-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 14px;
          font-size: 13px;
          border-bottom: 1px solid rgba(34, 34, 35, 0.08);
          padding-bottom: 9px;
        }

        .dd-info-row:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }

        .dd-info-label {
          color: rgba(34, 34, 35, 0.55);
          text-transform: uppercase;
          font-size: 11px;
          letter-spacing: 0.05em;
          flex-shrink: 0;
        }

        .dd-info-val {
          color: #222223;
          font-weight: 500;
          text-align: right;
          line-height: 1.35;
        }

        .dd-submit-btn {
          width: 100%;
          min-height: 48px;
          padding: 15px 18px;
          background: #222223;
          color: #fefffa;
          border: 1.5px solid #222223;
          border-radius: 5px;
          font-size: 12px;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          cursor: pointer;
          transition: opacity 0.15s ease, background 0.15s ease, color 0.15s ease;
          text-align: center;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .dd-submit-btn:hover {
          opacity: 0.88;
        }

        .dd-outline-btn {
          width: 100%;
          min-height: 48px;
          padding: 15px 18px;
          background: #fefffa;
          color: #222223;
          border: 1.5px solid #222223;
          border-radius: 5px;
          font-size: 12px;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          cursor: pointer;
          transition: background 0.15s ease, color 0.15s ease;
          text-align: center;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .dd-outline-btn:hover {
          background: #222223;
          color: #fefffa;
        }

        .dd-rsvp-actions {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          padding-top: 6px;
        }

        /* ── OPTIMIZACIÓN MÓVIL (CELULARES) ── */
        @media (max-width: 991px) {
          .dd-menu-panel {
            width: 100vw;
            height: 100vh;
            height: 100dvh;
            top: 0;
            right: 0;
            border-radius: 0;
            padding: 64px 28px 30px;
          }
        }

        @media (max-width: 768px) {
          .dd-wrapper {
            height: 450vh;
          }

          .dd-macro-title {
            font-size: clamp(3.15rem, 18.2vw, 5.2rem);
            line-height: 0.86;
          }

          .dd-top-wordmark {
            top: max(14px, env(safe-area-inset-top, 14px));
          }

          .dd-bottom-wordmark {
            bottom: max(14px, env(safe-area-inset-bottom, 14px));
          }

          .dd-top-bar {
            top: max(12px, env(safe-area-inset-top, 12px));
            right: 12px;
          }

          .dd-locations {
            padding: 84px 14px;
            gap: 2px;
          }

          .dd-loc {
            font-size: clamp(1.3rem, 6.2vw, 2.05rem);
            padding: 6px 12px;
            line-height: 1.15;
          }

          .dd-loc-sub {
            margin-top: 12px;
            font-size: 10px;
            letter-spacing: 0.11em;
          }

          .dd-drawer-list {
            gap: 16px;
          }

          .dd-big-menu-item {
            font-size: clamp(1.45rem, 6.5vw, 2rem);
          }

          /* Cajones inferiores tipo Bottom Sheet nativo en celular */
          .dd-booking-overlay {
            align-items: flex-end;
            padding: 0;
          }

          .dd-booking-modal {
            max-width: 100%;
            border-radius: 16px 16px 0 0;
            max-height: 86dvh;
            animation: dd-sheet-up 0.32s cubic-bezier(0.19, 1, 0.22, 1);
          }

          .dd-modal-drag-bar {
            display: block;
            width: 38px;
            height: 4px;
            border-radius: 999px;
            background: rgba(34, 34, 35, 0.18);
            margin: 10px auto 2px;
            flex-shrink: 0;
          }

          @keyframes dd-sheet-up {
            from {
              transform: translateY(100%);
            }
            to {
              transform: translateY(0);
            }
          }

          .dd-modal-header {
            padding: 12px 16px 14px;
          }

          .dd-modal-body {
            padding: 18px 18px max(28px, env(safe-area-inset-bottom, 26px));
          }

          .dd-minimal-editorial {
            min-height: 210px;
            padding: 46px 22px max(54px, env(safe-area-inset-bottom, 48px));
          }

          .dd-rsvp-actions {
            grid-template-columns: 1fr;
            gap: 10px;
          }
        }
      `}</style>

      {/* ── MACRO WORDMARKS (TOP: CUMPLE / BOTTOM: YISUS) ── */}
      <section className={`dd-navbar ${isExpanded ? 'dd-expanded' : ''}`}>
        <div className="dd-top-wordmark">
          <h1 className="dd-macro-title">{INVITATION_DATA.topWordmark}</h1>
        </div>

        <div className="dd-bottom-wordmark">
          <h2 className="dd-macro-title">{INVITATION_DATA.bottomWordmark}</h2>
        </div>
      </section>

      {/* ── TOP-RIGHT HAMBURGER MENU ── */}
      <div className={`dd-top-bar ${isExpanded ? 'is-expanded' : ''}`}>
        <button
          type="button"
          className="dd-burger"
          aria-label="Abrir menú de la invitación"
          onClick={() => setDrawerOpen(true)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* ── STICKY SCROLL STAGE ── */}
      <div ref={wrapperRef} className="dd-wrapper">
        <div className="dd-sticky">
          {/* Indicador "SCROLL DOWN" debajo de la postal inicial */}
          <div
            className="dd-arrow"
            style={{
              top: `calc(50% + ${startH / 2 + (viewport.isMobile ? 14 : 22)}px)`,
              left: '50%',
              transform: 'translateX(-50%)',
              opacity: Math.max(0, 1 - expandProgress * 3.2),
            }}
          >
            <svg viewBox="0 0 20 20" fill="none" stroke="#222223" strokeWidth="1.5">
              <path d="M5 8 L10 13 L15 8" />
            </svg>
            <span className="dd-arrow-text">
              SCROLL
              <br />
              DOWN
            </span>
          </div>

          {/* Tarjeta central que se expande a 100vw x 100dvh al hacer scroll */}
          <div
            className="dd-image-box"
            style={{
              width: isExpanded
                ? '100%'
                : `calc(${startW}px + (100% - ${startW}px) * ${expandProgress.toFixed(4)})`,
              height: isExpanded
                ? '100%'
                : `calc(${startH}px + (100% - ${startH}px) * ${expandProgress.toFixed(4)})`,
            }}
          >
            {/* Capa base: Poster Frame 0 instantáneo + Secuencia de 36 fotogramas en <canvas> (se desvanece cuando aparece el menú) */}
            <img
              src="/invitacion/frames/frame_00.jpg"
              alt="Cumple Yisus"
              fetchPriority="high"
              className={`dd-img ${!isExpanded ? 'dd-active' : ''}`}
            />
            <canvas
              ref={canvasRef}
              width={461}
              height={820}
              className={`dd-img ${!isExpanded ? 'dd-active' : ''}`}
            />

            {/* Capa superior con desvanecido suave (crossfade) hacia la foto de Ubicación y las demás opciones conforme avanza el scroll */}
            <div
              className="dd-photos-layer"
              style={{
                opacity: Number(effectivePhotoOpacity.toFixed(3)),
              }}
            >
              {MENU_SECTIONS.map((sec, idx) => (
                <img
                  key={sec.key}
                  src={sec.image}
                  alt={sec.label}
                  className={`dd-img ${isExpanded && activeIdx === idx ? 'dd-active' : ''}`}
                />
              ))}
            </div>

            {/* Velo oscuro progresivo */}
            <div
              className="dd-overlay"
              style={{
                background: `rgba(34, 34, 35, ${(0.32 * expandProgress).toFixed(3)})`,
              }}
            />

            {/* Menú central de 6 opciones que aparece al expandirse la imagen */}
            <div className={`dd-locations ${isExpanded ? 'dd-visible' : ''}`}>
              {MENU_SECTIONS.map((sec, idx) => (
                <button
                  key={sec.key}
                  type="button"
                  className={`dd-loc ${activeIdx === idx ? 'dd-highlighted' : ''}`}
                  onPointerMove={(e) => {
                    if (e.pointerType === 'mouse' && !viewport.isMobile) {
                      setHoveredIdx(idx)
                    }
                  }}
                  onPointerLeave={(e) => {
                    if (e.pointerType === 'mouse') {
                      setHoveredIdx(null)
                    }
                  }}
                  onClick={() => handleSelectOption(sec.key, idx)}
                >
                  {sec.label}
                </button>
              ))}

              <div className="dd-loc-sub">
                {MENU_SECTIONS[activeIdx]?.subtitle}
              </div>
              <div className="dd-loc-hint">
                Toca una opción para abrir · Desliza para recorrer
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── SLIDE-OVER RIGHT DRAWER ── */}
      <div
        className={`dd-menu-overlay ${drawerOpen ? 'is-active' : ''}`}
        onClick={() => setDrawerOpen(false)}
      />
      <aside className={`dd-menu-panel ${drawerOpen ? 'is-open' : ''}`}>
        <button
          type="button"
          className="dd-menu-close"
          aria-label="Cerrar menú"
          onClick={() => setDrawerOpen(false)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div className="dd-drawer-list">
          {MENU_SECTIONS.map((sec, idx) => (
            <button
              key={sec.key}
              type="button"
              className="dd-big-menu-item"
              onClick={() => handleSelectOption(sec.key, idx)}
            >
              {sec.label}
            </button>
          ))}
        </div>

        <div className="dd-drawer-footer">
          <span>{INVITATION_DATA.celebrantName} · {INVITATION_DATA.topWordmark}</span>
          <span style={{ opacity: 0.55 }}>{INVITATION_DATA.dateShort}</span>
        </div>
      </aside>

      {/* ── MODALES / CAJONES MINIMALISTAS (#fefffa & #222223) ── */}
      <div
        className={`dd-booking-overlay ${activeModal ? 'is-open' : ''}`}
        onClick={() => setActiveModal(null)}
      >
        {activeModal && (
          <div
            className="dd-booking-modal"
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="dd-modal-drag-bar" />

            {/* Header del Modal */}
            <div className="dd-modal-header">
              <p className="dd-modal-title">
                {activeModal === 'ubicacion' && 'CUÁNDO Y DÓNDE'}
                {activeModal === 'playlist' && 'PLAYLIST DE LA FIESTA'}
                {activeModal === 'regalos' && 'MESA DE REGALOS'}
                {activeModal === 'dresscode' && 'DRESS CODE'}
                {activeModal === 'rsvp' && 'CONFIRMAR ASISTENCIA'}
                {activeModal === 'after' && 'MIDWEEKJAM'}
              </p>
              <button
                type="button"
                className="dd-modal-close-btn"
                aria-label="Cerrar"
                onClick={() => setActiveModal(null)}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* 1. CONTENIDO MODAL: UBICACIÓN */}
            {activeModal === 'ubicacion' && (
              <div className="dd-modal-body">
                <p className="dd-modal-intro">{INVITATION_DATA.dateFull}</p>

                <div className="dd-info-card">
                  <div className="dd-info-row">
                    <span className="dd-info-label">Lugar</span>
                    <span className="dd-info-val">{INVITATION_DATA.location.venueName}</span>
                  </div>
                  <div className="dd-info-row">
                    <span className="dd-info-label">Fecha</span>
                    <span className="dd-info-val">{INVITATION_DATA.location.dateValue}</span>
                  </div>
                  <div className="dd-info-row">
                    <span className="dd-info-label">Hora</span>
                    <span className="dd-info-val">{INVITATION_DATA.location.timeValue}</span>
                  </div>
                </div>

                <div className="dd-venue-list">
                  <a
                    href={INVITATION_DATA.location.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dd-venue-btn"
                  >
                    <span>VER UBICACIÓN EN GOOGLE MAPS</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </a>
                </div>
              </div>
            )}

            {/* 2. CONTENIDO MODAL: PLAYLIST */}
            {activeModal === 'playlist' && (
              <div className="dd-modal-body">
                <p className="dd-modal-intro">ESTILO: {INVITATION_DATA.playlist.musicStyle}</p>

                <div className="dd-info-card">
                  <div className="dd-info-row">
                    <span className="dd-info-label">Estilo</span>
                    <span className="dd-info-val">{INVITATION_DATA.playlist.musicStyle}</span>
                  </div>
                  <div className="dd-info-row">
                    <span className="dd-info-label">Plataforma</span>
                    <span className="dd-info-val">Spotify (Colaborativa)</span>
                  </div>
                </div>

                <div style={{ borderRadius: '5px', overflow: 'hidden', border: '1px solid rgba(34,34,35,0.12)' }}>
                  <iframe
                    src={`https://open.spotify.com/embed/playlist/${INVITATION_DATA.playlist.spotifyEmbedId}?utm_source=generator&theme=0`}
                    width="100%"
                    height="152"
                    frameBorder="0"
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                    loading="lazy"
                    title="Spotify Playlist"
                  />
                </div>

                <a
                  href={INVITATION_DATA.playlist.spotifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dd-submit-btn"
                >
                  ABRIR PLAYLIST COLABORATIVA EN SPOTIFY
                </a>
              </div>
            )}

            {/* 3. CONTENIDO MODAL: MESA DE REGALOS (SOLO TEXTO CENTRADO) */}
            {activeModal === 'regalos' && (
              <div className="dd-minimal-editorial">
                <p className="dd-minimal-quote">{INVITATION_DATA.gifts.message}</p>
              </div>
            )}

            {/* 4. CONTENIDO MODAL: DRESS CODE (SOLO TEXTO CENTRADO) */}
            {activeModal === 'dresscode' && (
              <div className="dd-minimal-editorial">
                <p className="dd-minimal-quote">{INVITATION_DATA.dressCode.message}</p>
              </div>
            )}

            {/* 5. CONTENIDO MODAL: CONFIRMAR ASISTENCIA (2 BOTONES DIRECTOS A WHATSAPP) */}
            {activeModal === 'rsvp' && (
              <div className="dd-modal-body">
                <p className="dd-modal-intro">{INVITATION_DATA.rsvp.deadline}</p>

                <div className="dd-rsvp-actions">
                  <a
                    href={confirmWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dd-submit-btn"
                  >
                    CONFIRMO
                  </a>

                  <a
                    href={declineWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dd-outline-btn"
                  >
                    NO PODRÉ
                  </a>
                </div>
              </div>
            )}

            {/* 6. CONTENIDO MODAL: AFTER (MIDWEEKJAM) */}
            {activeModal === 'after' && (
              <div className="dd-modal-body" style={{ paddingTop: '28px', paddingBottom: '32px', gap: '22px' }}>
                <p className="dd-minimal-quote">{INVITATION_DATA.after.title}</p>

                <a
                  href={INVITATION_DATA.after.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dd-submit-btn"
                >
                  {INVITATION_DATA.after.buttonLabel}
                </a>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
