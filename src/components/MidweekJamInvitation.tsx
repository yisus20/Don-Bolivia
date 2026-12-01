'use client'

import React, { useState, useEffect, useRef } from 'react'

// ============================================================================
// CONFIGURACIÓN DE LA INVITACIÓN (ULTIMA JAM / MIDWEEKJAM)
// ============================================================================
const TOTAL_HERO_FRAMES = 36
const getFrameSrc = (index: number) =>
  `/midweekjam/frames/frame_${String(Math.min(TOTAL_HERO_FRAMES - 1, Math.max(0, index))).padStart(2, '0')}.jpg`

const JAM_DATA = {
  topWordmark: 'ÚLTIMA JAM',
  bottomWordmark: 'MIDWEEKJAM',
  eventName: 'ÚLTIMA JAM DEL 2026 · MIDWEEKJAM',
  dateShort: '28 NOV 2026 · 20:00H',
  dateFull: '28 de Noviembre de 2026 · 20:00 hrs',

  // Datos ISO para Google Calendar & archivo .ics (20:00 a 23:59, hora Bolivia GMT-4)
  calendar: {
    title: 'ÚLTIMA JAM DEL 2026 — MIDWEEKJAM',
    description:
      'Invitación oficial a la ÚLTIMA JAM DEL 2026 (MIDWEEKJAM). Traje: cada quien es libre de llevar las bebidas que quiera tomar o compartir.',
    location: 'Club House Condominio Alameda (https://maps.app.goo.gl/2Vh1w6huxHY4Bnxc7)',
    // 2026-11-28 20:00:00 GMT-4 = 2026-11-29T00:00:00Z
    startUtc: '20261129T000000Z',
    endUtc: '20261129T040000Z',
  },

  location: {
    venueName: 'CLUB HOUSE CONDOMINIO ALAMEDA',
    address: 'Condominio Alameda',
    dateValue: '28 de Noviembre de 2026',
    timeValue: '20:00 hrs',
    googleMapsUrl: 'https://maps.app.goo.gl/2Vh1w6huxHY4Bnxc7',
  },

  traje: {
    headline: 'TRAE ALGO PARA COMPARTIR',
    message:
      'Cada quien es libre de llevar las bebidas que quiera tomar o compartir. ¡Trae algo para compartir con todos en la Jam!',
  },

  rsvp: {
    deadline: '28 de Noviembre · 20:00 hrs · Club House Condominio Alameda',
    // CounterAPI v2 (público): https://api.counterapi.dev/v2/yisus20s-team-6309/asistire
    counterBaseUrl: 'https://api.counterapi.dev/v2/yisus20s-team-6309/asistire',
    initialBaseCount: 11,
    confirmedStorageKey: 'midweekjam_rsvp_confirmed_v2',
    cachedCountStorageKey: 'midweekjam_rsvp_cached_count_v2',
  },
}

// Lee el valor del contador de la respuesta de CounterAPI v2 (up_count - down_count)
const parseCounterValue = (json: unknown): number | null => {
  if (!json || typeof json !== 'object') return null
  const root = json as Record<string, unknown>
  const data = (root['data'] && typeof root['data'] === 'object' ? root['data'] : root) as Record<
    string,
    unknown
  >
  if (typeof data['count'] === 'number') return data['count']
  const up = data['up_count']
  const down = data['down_count']
  if (typeof up === 'number') return up - (typeof down === 'number' ? down : 0)
  return null
}

type SectionKey =
  | 'ubicacion'
  | 'traje'
  | 'rsvp'
  | 'calendario'
  | 'compartir'
  | 'ig_story'
  | 'recuerdos'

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
    subtitle: 'Club House Condominio Alameda · 20:00 hrs',
    image: '/midweekjam/gallery/jam_00.jpg',
  },
  {
    key: 'traje',
    label: 'TRAJE',
    subtitle: 'Libre de llevar bebidas para tomar o compartir',
    image: '/midweekjam/gallery/jam_09.jpg',
  },
  {
    key: 'rsvp',
    label: 'CONFIRMAR ASISTENCIA',
    subtitle: 'Confirma con un toque · Contador en tiempo real',
    image: '/midweekjam/gallery/jam_14.jpg',
  },
  {
    key: 'calendario',
    label: 'AGREGAR A CALENDARIO',
    subtitle: 'Guarda fecha y hora en Google Calendar o tu teléfono',
    image: '/midweekjam/gallery/jam_16.jpg',
  },
  {
    key: 'compartir',
    label: 'COMPARTIR INVITACIÓN',
    subtitle: 'Envía el link oficial de la página a tus amigos',
    image: '/midweekjam/gallery/jam_28.jpg',
  },
  {
    key: 'ig_story',
    label: 'DESCARGAR INVITACIÓN PARA IG',
    subtitle: 'Arte vertical listo para subir a tus historias de Instagram',
    image: '/midweekjam/gallery/jam_34.jpg',
  },
  {
    key: 'recuerdos',
    label: 'VER RECUERDOS',
    subtitle: 'Archivo visual de la Jam · 46 fotos en exploración infinita',
    image: '/midweekjam/gallery/jam_38.jpg',
  },
]

// ============================================================================
// RECUERDOS DE LA JAM (46 FOTOS REALES EN LIENZO INFINITO ESTILO COSMOS.SO)
// ============================================================================
interface MemoryCard {
  id: string
  src: string
  thumb: string
  title: string
  tag: string
  x: number
  y: number
  w: number
  h: number
}

const TOTAL_GALLERY_PHOTOS = 46
const GRID_COLS = 8
const GRID_ROWS = 6
const PHOTO_GAP = 10
const CARD_W = 280
const CARD_H = 355
const CELL_X = CARD_W + PHOTO_GAP
const CELL_Y = CARD_H + PHOTO_GAP
const TILE_W = GRID_COLS * CELL_X
const TILE_H = GRID_ROWS * CELL_Y

const MEMORY_TAGS = [
  'LIVE SESSION',
  'IMPROVISATION',
  'GROOVE',
  'BACKSTAGE',
  'CROWD VIBES',
  'LATE NIGHT',
  'SOUNDCHECK',
  'COLLECTIVE',
]

// 48 celdas (8x6) con las 46 fotos reales de la Jam y separación mínima (10px) entre foto y foto
const JAM_MEMORIES: MemoryCard[] = Array.from({ length: GRID_COLS * GRID_ROWS }, (_, idx) => {
  const photoIdx = idx % TOTAL_GALLERY_PHOTOS
  const col = idx % GRID_COLS
  const row = Math.floor(idx / GRID_COLS)
  const staggerY = (col % 2) * 18
  const numStr = String(photoIdx + 1).padStart(2, '0')
  return {
    id: `${idx}-${numStr}`,
    src: `/midweekjam/gallery/jam_${String(photoIdx).padStart(2, '0')}.jpg`,
    thumb: `/midweekjam/thumbs/jam_${String(photoIdx).padStart(2, '0')}.jpg`,
    title: `MIDWEEKJAM #${numStr}`,
    tag: MEMORY_TAGS[idx % MEMORY_TAGS.length] ?? 'LIVE SESSION',
    x: col * CELL_X,
    y: row * CELL_Y + staggerY,
    w: CARD_W,
    h: CARD_H,
  }
})

export function MidweekJamInvitation() {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const framesRef = useRef<(HTMLImageElement | null)[]>(new Array(TOTAL_HERO_FRAMES).fill(null))
  const drawnFrameIdxRef = useRef<number>(-1)
  const targetFrameRef = useRef<number>(0)
  const smoothFrameRef = useRef<number>(0)
  const programmaticTargetIdxRef = useRef<number | null>(null)
  const programmaticScrollTimerRef = useRef<number | null>(null)

  // Scroll & Layout State
  const [expandProgress, setExpandProgress] = useState(0)
  const [photoLayerOpacity, setPhotoLayerOpacity] = useState(0)
  const [scrollHighlightIdx, setScrollHighlightIdx] = useState(0)
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)
  const [viewport, setViewport] = useState({ w: 1440, h: 900, isMobile: false })

  // Interactive UI State
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [activeModal, setActiveModal] = useState<SectionKey | null>(null)

  // RSVP Live Counter State
  const [attendeeCount, setAttendeeCount] = useState<number>(JAM_DATA.rsvp.initialBaseCount)
  const [hasConfirmedRsvp, setHasConfirmedRsvp] = useState<boolean>(false)
  const [isIncrementingRsvp, setIsIncrementingRsvp] = useState<boolean>(false)
  const [counterPulse, setCounterPulse] = useState<boolean>(false)
  const lastConfirmAtRef = useRef<number>(0)

  // Share State
  const [copiedLink, setCopiedLink] = useState<boolean>(false)

  // IG Story Download State
  const [isDownloadingStory, setIsDownloadingStory] = useState<boolean>(false)

  // Cosmos Infinite Gallery State (mutación directa de transform para 60fps sin re-renders de React)
  const cosmosViewportRef = useRef<HTMLDivElement>(null)
  const cosmosTileRefs = useRef<Record<string, HTMLDivElement | null>>({})
  const cosmosPosRef = useRef<{ x: number; y: number }>({ x: -320, y: -180 })
  const cosmosTargetRef = useRef<{ x: number; y: number }>({ x: -320, y: -180 })
  const cosmosDraggingRef = useRef<boolean>(false)
  const cosmosDragStartRef = useRef<{ x: number; y: number; ox: number; oy: number }>({
    x: 0,
    y: 0,
    ox: 0,
    oy: 0,
  })
  const [cosmosZoom, setCosmosZoom] = useState<number>(1)
  const [selectedMemory, setSelectedMemory] = useState<MemoryCard | null>(null)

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

  // Cargar contador de asistencia en tiempo real + polling cada 8s
  useEffect(() => {
    const savedLocal = window.localStorage.getItem(JAM_DATA.rsvp.confirmedStorageKey)
    if (savedLocal === 'true') {
      setHasConfirmedRsvp(true)
    }
    const savedCount = window.localStorage.getItem(JAM_DATA.rsvp.cachedCountStorageKey)
    if (savedCount && !Number.isNaN(Number(savedCount))) {
      setAttendeeCount(Number(savedCount))
    }

    let isMounted = true

    const fetchLiveCounter = async () => {
      try {
        // ?t= evita la caché de 4h que manda la API (cache-control: max-age=14400)
        const res = await fetch(`${JAM_DATA.rsvp.counterBaseUrl}?t=${Date.now()}`, {
          cache: 'no-store',
        })
        if (!res.ok) return
        const value = parseCounterValue(await res.json())
        if (isMounted && value !== null) {
          const total = JAM_DATA.rsvp.initialBaseCount + value
          // La API procesa los +1 en lotes: durante 60s tras confirmar no dejamos que el número baje
          const recentlyConfirmed = Date.now() - lastConfirmAtRef.current < 60000
          setAttendeeCount((prev) => {
            const next = recentlyConfirmed ? Math.max(prev, total) : total
            window.localStorage.setItem(JAM_DATA.rsvp.cachedCountStorageKey, String(next))
            return next
          })
        }
      } catch {
        // Fallback silencioso a localStorage si está offline
      }
    }

    fetchLiveCounter()
    const intervalId = window.setInterval(fetchLiveCounter, 8000)
    return () => {
      isMounted = false
      window.clearInterval(intervalId)
    }
  }, [])

  // Acción: Confirmar asistencia ("ASISTIRÉ") y sumar +1 en tiempo real
  const handleConfirmAttendance = async () => {
    // Solo 1 confirmación por dispositivo: si ya confirmó (estado o localStorage), no suma de nuevo
    if (isIncrementingRsvp || hasConfirmedRsvp) return
    if (window.localStorage.getItem(JAM_DATA.rsvp.confirmedStorageKey) === 'true') {
      setHasConfirmedRsvp(true)
      return
    }
    // Se marca como confirmado ANTES de llamar a la API para bloquear dobles toques rápidos
    window.localStorage.setItem(JAM_DATA.rsvp.confirmedStorageKey, 'true')
    lastConfirmAtRef.current = Date.now()
    setHasConfirmedRsvp(true)
    setIsIncrementingRsvp(true)

    // Optimistic UI update inmediato
    setAttendeeCount((prev) => {
      const next = prev + 1
      window.localStorage.setItem(JAM_DATA.rsvp.cachedCountStorageKey, String(next))
      return next
    })
    setCounterPulse(true)
    window.setTimeout(() => setCounterPulse(false), 650)

    try {
      const res = await fetch(`${JAM_DATA.rsvp.counterBaseUrl}/up?t=${Date.now()}`, {
        cache: 'no-store',
      })
      if (res.ok) {
        const value = parseCounterValue(await res.json())
        // La API v2 procesa los +1 en lotes; solo aceptamos valores que no bajen el número optimista
        if (value !== null) {
          const total = JAM_DATA.rsvp.initialBaseCount + value
          setAttendeeCount((prev) => {
            const next = Math.max(prev, total)
            window.localStorage.setItem(JAM_DATA.rsvp.cachedCountStorageKey, String(next))
            return next
          })
        }
      }
    } catch {
      // Mantiene el incremento optimista guardado en localStorage
    } finally {
      setIsIncrementingRsvp(false)
    }
  }

  // Función para pintar un fotograma en el <canvas>
  const drawFrameToCanvas = (frameIdx: number) => {
    const canvas = canvasRef.current
    if (!canvas) return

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

    // Si la foto tiene proporción distinta al canvas, pintarla tipo object-fit: cover
    const canvasW = 540
    const canvasH = 720
    if (canvas.width !== canvasW || canvas.height !== canvasH) {
      canvas.width = canvasW
      canvas.height = canvasH
    }

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const imgRatio = img.naturalWidth / img.naturalHeight
    const boxRatio = canvasW / canvasH
    let drawW = canvasW
    let drawH = canvasH
    let drawX = 0
    let drawY = 0
    if (imgRatio > boxRatio) {
      drawW = canvasH * imgRatio
      drawX = -(drawW - canvasW) / 2
    } else {
      drawH = canvasW / imgRatio
      drawY = -(drawH - canvasH) / 2
    }

    ctx.clearRect(0, 0, canvasW, canvasH)
    ctx.drawImage(img, drawX, drawY, drawW, drawH)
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
        img.onload = async () => {
          if (isCancelled) return
          // Pre-decodificar la imagen en RAM antes de asignarla para que el scroll en <canvas> sea instantáneo
          if (typeof img.decode === 'function') {
            try {
              await img.decode()
            } catch {
              // Ignorar si ya fue decodificada
            }
          }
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
      await loadSingleFrame(0)
      if (isCancelled) return

      const keyIndices = [4, 8, 12, 16, 20, 24, 28, 32, 35]
      await Promise.all(keyIndices.map((idx) => loadSingleFrame(idx)))
      if (isCancelled) return

      const remaining: number[] = []
      for (let i = 1; i < TOTAL_HERO_FRAMES; i++) {
        if (!framesRef.current[i]) remaining.push(i)
      }
      await Promise.all(remaining.map((idx) => loadSingleFrame(idx)))
    }

    preloadAll()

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

  // Cinemática de scroll en 2 Fases con desvanecido progresivo (crossfade)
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

        setHoveredIdx(null)

        const exp = Math.min(Math.max(rawProgress / 0.34, 0), 1)
        setExpandProgress(exp)

        // Mientras la postal se expande en el home (0% -> 32% del scroll),
        // el <canvas> cambia por cada uno de los 36 frames de fotos distintas de la Jam (0 -> 35)
        const videoPhaseProgress = Math.min(Math.max(rawProgress / 0.32, 0), 1)
        targetFrameRef.current = videoPhaseProgress * (TOTAL_HERO_FRAMES - 1)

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
        if (selectedMemory) {
          setSelectedMemory(null)
          return
        }
        setActiveModal(null)
        setDrawerOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selectedMemory])

  // Loop de inercia suave para la galería infinita tipo Cosmos ("Ver recuerdos")
  useEffect(() => {
    if (activeModal !== 'recuerdos') return

    let rafId = 0
    const updateCosmos = () => {
      const curr = cosmosPosRef.current
      const dest = cosmosTargetRef.current
      const nx = curr.x + (dest.x - curr.x) * 0.14
      const ny = curr.y + (dest.y - curr.y) * 0.14
      cosmosPosRef.current = { x: nx, y: ny }

      // Envolver coordenadas en módulo TILE_W x TILE_H y mutar el DOM directo a 60fps sin re-renders
      const wrappedX = ((nx % TILE_W) + TILE_W) % TILE_W - TILE_W
      const wrappedY = ((ny % TILE_H) + TILE_H) % TILE_H - TILE_H

      for (let r = -1; r <= 1; r++) {
        for (let c = -1; c <= 1; c++) {
          const el = cosmosTileRefs.current[`${r}-${c}`]
          if (el) {
            el.style.transform = `translate3d(${(wrappedX + (c + 1) * TILE_W).toFixed(1)}px, ${(
              wrappedY +
              (r + 1) * TILE_H
            ).toFixed(1)}px, 0)`
          }
        }
      }

      rafId = requestAnimationFrame(updateCosmos)
    }

    rafId = requestAnimationFrame(updateCosmos)
    return () => cancelAnimationFrame(rafId)
  }, [activeModal])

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

  // URL de Google Calendar
  const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    JAM_DATA.calendar.title
  )}&dates=${JAM_DATA.calendar.startUtc}/${JAM_DATA.calendar.endUtc}&details=${encodeURIComponent(
    JAM_DATA.calendar.description
  )}&location=${encodeURIComponent(JAM_DATA.calendar.location)}`

  // Descargar archivo .ICS para Calendario de iPhone / Android / macOS
  const handleDownloadIcs = () => {
    const icsLines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//MIDWEEKJAM//ULTIMA JAM//ES',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      `UID:ultimajam-midweekjam-2026@midweekjam.local`,
      `DTSTAMP:${JAM_DATA.calendar.startUtc}`,
      `DTSTART:${JAM_DATA.calendar.startUtc}`,
      `DTEND:${JAM_DATA.calendar.endUtc}`,
      `SUMMARY:${JAM_DATA.calendar.title}`,
      `DESCRIPTION:${JAM_DATA.calendar.description}`,
      `LOCATION:${JAM_DATA.calendar.location}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n')

    const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', 'ultima-jam-midweekjam.ics')
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  // Compartir link de invitación
  const getShareUrl = () => (typeof window !== 'undefined' ? window.location.href : '')

  const handleNativeShare = async () => {
    const shareUrl = getShareUrl()
    const shareData = {
      title: 'ÚLTIMA JAM DEL 2026 — MIDWEEKJAM',
      text: 'Estás invitado/a a la ÚLTIMA JAM DEL 2026 (MIDWEEKJAM) a las 20:00 hrs en Club House Condominio Alameda. ¡Trae algo para compartir!',
      url: shareUrl,
    }
    if (navigator.share) {
      try {
        await navigator.share(shareData)
        return
      } catch {
        // Usuario canceló o falló, copiamos al portapapeles
      }
    }
    handleCopyShareLink()
  }

  const handleCopyShareLink = async () => {
    const shareUrl = getShareUrl()
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopiedLink(true)
      window.setTimeout(() => setCopiedLink(false), 2600)
    } catch {
      setCopiedLink(true)
      window.setTimeout(() => setCopiedLink(false), 2600)
    }
  }

  // Descargar Historia de IG (imagen oficial /midweekjam/invitacion-ig.jpg)
  const handleDownloadIgStory = async () => {
    setIsDownloadingStory(true)
    try {
      const response = await fetch('/midweekjam/invitacion-ig.jpg')
      const blob = await response.blob()
      const blobUrl = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.download = 'ULTIMA-JAM-DEL-2026-INVITACION-IG.jpg'
      link.href = blobUrl
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(blobUrl)
    } catch {
      const link = document.createElement('a')
      link.download = 'ULTIMA-JAM-DEL-2026-INVITACION-IG.jpg'
      link.href = '/midweekjam/invitacion-ig.jpg'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    } finally {
      window.setTimeout(() => setIsDownloadingStory(false), 500)
    }
  }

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
          font-size: clamp(2.35rem, 11.4vw, 10.6rem);
          font-weight: 800;
          letter-spacing: -0.045em;
          line-height: 0.84;
          text-transform: uppercase;
          color: #222223;
          white-space: nowrap;
        }

        .dd-macro-title--top {
          display: inline-flex;
          align-items: flex-start;
          justify-content: center;
          gap: 0.22em;
        }

        .dd-jam-stack {
          display: inline-flex;
          flex-direction: column;
          align-items: stretch;
        }

        .dd-jam-word {
          display: block;
          line-height: 0.84;
        }

        .dd-jam-sub {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
          margin-top: clamp(4px, 0.65vw, 10px);
          padding: 0 0.03em;
          font-family: 'Space Grotesk', 'Plus Jakarta Sans', Arial, sans-serif;
          font-size: clamp(0.62rem, 1.55vw, 1.55rem);
          font-weight: 700;
          line-height: 1;
          letter-spacing: 0;
          text-transform: uppercase;
          color: inherit;
        }

        .dd-jam-sub-space {
          display: inline-block;
          width: 0.35em;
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
          height: 420vh;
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
          padding: 88px 16px;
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
          font-size: clamp(1.22rem, 3.55vw, 2.75rem);
          text-transform: uppercase;
          letter-spacing: -0.02em;
          cursor: pointer;
          padding: 4px 16px;
          line-height: 1.13;
          user-select: none;
          font-weight: 300;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: none;
          border: none;
          transition: opacity 0.32s ease, transform 0.32s ease;
          color: #fefffa;
          opacity: 0.32;
          mix-blend-mode: normal;
          -webkit-tap-highlight-color: transparent;
          text-align: center;
        }

        .dd-loc:hover,
        .dd-loc.dd-highlighted {
          color: #fefffa;
          opacity: 1;
          mix-blend-mode: difference;
        }

        .dd-live-pill {
          font-size: 0.65rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          padding: 2px 8px;
          border-radius: 999px;
          border: 1px solid rgba(254, 255, 250, 0.55);
          color: #fefffa;
          vertical-align: middle;
        }

        .dd-loc-sub {
          margin-top: 14px;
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
          gap: 12px;
          margin-top: 20px;
        }

        .dd-big-menu-item {
          font-size: clamp(1.3rem, 2.4vw, 2.05rem);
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

        /* ── EDITORIAL MINIMALIST CENTERED STATEMENT (TRAJE) ── */
        .dd-minimal-editorial {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: #fefffa;
          min-height: 240px;
          padding: 46px 28px max(54px, env(safe-area-inset-bottom, 48px));
          text-align: center;
          gap: 14px;
        }

        .dd-minimal-badge {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          padding: 5px 12px;
          border: 1px solid rgba(34, 34, 35, 0.2);
          border-radius: 999px;
          color: #222223;
        }

        .dd-minimal-quote {
          font-size: clamp(1.22rem, 2.3vw, 1.55rem);
          font-weight: 300;
          color: #222223;
          letter-spacing: -0.01em;
          line-height: 1.45;
          max-width: 420px;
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
          transition: opacity 0.15s ease, transform 0.15s ease, background 0.15s ease, color 0.15s ease;
          text-align: center;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }

        .dd-submit-btn:hover {
          opacity: 0.88;
        }

        .dd-submit-btn:active {
          transform: scale(0.985);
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
          gap: 8px;
        }

        .dd-outline-btn:hover {
          background: #222223;
          color: #fefffa;
        }

        /* ── RSVP LIVE COUNTER BOX ── */
        .dd-rsvp-counter-box {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 24px 18px 18px;
          border: 1.5px solid rgba(34, 34, 35, 0.12);
          border-radius: 6px;
          background: #fefffa;
          text-align: center;
        }

        .dd-rsvp-live-tag {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 10.5px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: rgba(34, 34, 35, 0.65);
          margin-bottom: 8px;
        }

        .dd-rsvp-live-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #16a34a;
          box-shadow: 0 0 0 3px rgba(22, 163, 74, 0.18);
          animation: dd-pulse-dot 1.8s infinite;
        }

        @keyframes dd-pulse-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.55; transform: scale(1.18); }
        }

        .dd-rsvp-number {
          font-family: 'Space Grotesk', 'Plus Jakarta Sans', sans-serif;
          font-size: clamp(3.4rem, 9vw, 4.6rem);
          font-weight: 800;
          line-height: 0.95;
          letter-spacing: -0.04em;
          color: #222223;
          transition: transform 0.35s cubic-bezier(0.19, 1, 0.22, 1);
        }

        .dd-rsvp-number.is-pulsing {
          transform: scale(1.16);
        }

        .dd-rsvp-sublabel {
          margin-top: 8px;
          font-size: 11.5px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: rgba(34, 34, 35, 0.58);
        }

        /* ── IG STORY PREVIEW CANVAS ── */
        .dd-ig-preview-wrap {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 14px;
        }

        .dd-ig-canvas {
          width: 210px;
          height: 373px;
          border-radius: 8px;
          border: 1px solid rgba(34, 34, 35, 0.16);
          box-shadow: 0 12px 30px rgba(34, 34, 35, 0.12);
          background: #fefffa;
        }

        /* ── COSMOS INFINITE CANVAS OVERLAY ("VER RECUERDOS") ── */
        .dd-cosmos-overlay {
          position: fixed;
          inset: 0;
          z-index: 500;
          background: #111112;
          color: #fefffa;
          overflow: hidden;
          user-select: none;
          touch-action: none;
          cursor: grab;
          animation: dd-fade-in 0.32s ease;
        }

        .dd-cosmos-overlay:active {
          cursor: grabbing;
        }

        @keyframes dd-fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .dd-cosmos-topbar {
          position: fixed;
          top: max(16px, env(safe-area-inset-top, 16px));
          left: 20px;
          right: 20px;
          z-index: 520;
          display: flex;
          align-items: center;
          justify-content: space-between;
          pointer-events: none;
        }

        .dd-cosmos-brand {
          display: flex;
          flex-direction: column;
          gap: 2px;
          pointer-events: auto;
          background: rgba(17, 17, 18, 0.72);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          padding: 10px 14px;
          border-radius: 6px;
          border: 1px solid rgba(254, 255, 250, 0.12);
        }

        .dd-cosmos-brand-title {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .dd-cosmos-brand-sub {
          font-size: 10px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: rgba(254, 255, 250, 0.58);
        }

        .dd-cosmos-close {
          pointer-events: auto;
          background: rgba(254, 255, 250, 0.95);
          color: #111112;
          border: none;
          border-radius: 999px;
          padding: 10px 18px;
          font-size: 11.5px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.35);
        }

        .dd-cosmos-bottombar {
          position: fixed;
          bottom: max(18px, env(safe-area-inset-bottom, 18px));
          left: 50%;
          transform: translateX(-50%);
          z-index: 520;
          display: flex;
          align-items: center;
          gap: 10px;
          background: rgba(17, 17, 18, 0.78);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          padding: 8px 14px;
          border-radius: 999px;
          border: 1px solid rgba(254, 255, 250, 0.14);
          pointer-events: auto;
        }

        .dd-cosmos-zoom-btn {
          background: rgba(254, 255, 250, 0.1);
          color: #fefffa;
          border: none;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          cursor: pointer;
          font-size: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .dd-cosmos-card {
          position: absolute;
          border-radius: 6px;
          overflow: hidden;
          background: #1d1d1f;
          border: 1px solid rgba(254, 255, 250, 0.1);
          box-shadow: 0 18px 40px rgba(0, 0, 0, 0.45);
          transition: transform 0.28s cubic-bezier(0.19, 1, 0.22, 1), border-color 0.25s ease;
          cursor: pointer;
        }

        .dd-cosmos-card:hover {
          transform: scale(1.035);
          border-color: rgba(254, 255, 250, 0.45);
          z-index: 10;
        }

        .dd-cosmos-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          pointer-events: none;
        }

        .dd-cosmos-card-meta {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          padding: 24px 12px 10px;
          background: linear-gradient(to top, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0) 100%);
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 8px;
          pointer-events: none;
        }

        .dd-cosmos-card-title {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #fefffa;
        }

        .dd-cosmos-card-tag {
          font-size: 9.5px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: rgba(254, 255, 250, 0.68);
          padding: 2px 6px;
          border-radius: 3px;
          background: rgba(254, 255, 250, 0.12);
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
            height: 480vh;
          }

          .dd-macro-title {
            font-size: clamp(2.15rem, 13.4vw, 4.3rem);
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
            padding: 78px 12px;
            gap: 2px;
          }

          .dd-loc {
            font-size: clamp(1.08rem, 5.1vw, 1.75rem);
            padding: 5px 10px;
            line-height: 1.14;
          }

          .dd-loc-sub {
            margin-top: 10px;
            font-size: 10px;
            letter-spacing: 0.11em;
          }

          .dd-drawer-list {
            gap: 14px;
          }

          .dd-big-menu-item {
            font-size: clamp(1.25rem, 5.6vw, 1.85rem);
          }

          /* Cajones inferiores tipo Bottom Sheet nativo en celular */
          .dd-booking-overlay {
            align-items: flex-end;
            padding: 0;
          }

          .dd-booking-modal {
            max-width: 100%;
            border-radius: 16px 16px 0 0;
            max-height: 88dvh;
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
            padding: 40px 22px max(48px, env(safe-area-inset-bottom, 42px));
          }
        }
      `}</style>

      {/* ── MACRO WORDMARKS (TOP: ÚLTIMA JAM DEL 2026 / BOTTOM: MIDWEEKJAM) ── */}
      <section className={`dd-navbar ${isExpanded ? 'dd-expanded' : ''}`}>
        <div className="dd-top-wordmark">
          <h1 className="dd-macro-title dd-macro-title--top" aria-label="ÚLTIMA JAM DEL 2026">
            <span>ÚLTIMA</span>
            <span className="dd-jam-stack">
              <span className="dd-jam-word">JAM</span>
              <span className="dd-jam-sub" aria-hidden="true">
                {'DEL 2026'.split('').map((ch, idx) =>
                  ch === ' ' ? (
                    <span key={idx} className="dd-jam-sub-space" />
                  ) : (
                    <span key={idx}>{ch}</span>
                  )
                )}
              </span>
            </span>
          </h1>
        </div>

        <div className="dd-bottom-wordmark">
          <h2 className="dd-macro-title">{JAM_DATA.bottomWordmark}</h2>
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
            {/* Capa base: Poster Frame 0 instantáneo + Secuencia de 36 fotos distintas de la Jam en <canvas> */}
            <img
              src="/midweekjam/frames/frame_00.jpg"
              alt="Ultima Jam Midweekjam"
              fetchPriority="high"
              className={`dd-img ${!isExpanded ? 'dd-active' : ''}`}
            />
            <canvas
              ref={canvasRef}
              width={540}
              height={720}
              className={`dd-img ${!isExpanded ? 'dd-active' : ''}`}
            />

            {/* Capa superior con desvanecido suave (crossfade) hacia la foto de cada opción conforme avanza el scroll */}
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

            {/* Velo oscuro progresivo para que el menú central resalte con nitidez sobre cualquier foto */}
            <div
              className="dd-overlay"
              style={{
                background: `rgba(18, 18, 20, ${(0.44 * expandProgress).toFixed(3)})`,
              }}
            />

            {/* Menú central de 7 opciones que aparece al expandirse la imagen */}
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
                  <span>{sec.label}</span>
                  {sec.key === 'rsvp' && (
                    <span className="dd-live-pill">{attendeeCount} ASISTIRÁN</span>
                  )}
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
          <span>{JAM_DATA.eventName}</span>
          <span style={{ opacity: 0.55 }}>{JAM_DATA.dateShort}</span>
        </div>
      </aside>

      {/* ── MODALES / CAJONES MINIMALISTAS (#fefffa & #222223) ── */}
      <div
        className={`dd-booking-overlay ${activeModal && activeModal !== 'recuerdos' ? 'is-open' : ''}`}
        onClick={() => setActiveModal(null)}
      >
        {activeModal && activeModal !== 'recuerdos' && (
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
                {activeModal === 'traje' && 'TRAJE · PARA COMPARTIR'}
                {activeModal === 'rsvp' && 'CONFIRMAR ASISTENCIA'}
                {activeModal === 'calendario' && 'AGREGAR A CALENDARIO'}
                {activeModal === 'compartir' && 'COMPARTIR INVITACIÓN'}
                {activeModal === 'ig_story' && 'HISTORIA PARA INSTAGRAM'}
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

            {/* 1. CONTENIDO MODAL: UBICACIÓN (20:00 HRS) */}
            {activeModal === 'ubicacion' && (
              <div className="dd-modal-body">
                <p className="dd-modal-intro">{JAM_DATA.dateFull}</p>

                <div className="dd-info-card">
                  <div className="dd-info-row">
                    <span className="dd-info-label">Lugar</span>
                    <span className="dd-info-val">{JAM_DATA.location.venueName}</span>
                  </div>
                  <div className="dd-info-row">
                    <span className="dd-info-label">Fecha</span>
                    <span className="dd-info-val">{JAM_DATA.location.dateValue}</span>
                  </div>
                  <div className="dd-info-row">
                    <span className="dd-info-label">Hora</span>
                    <span className="dd-info-val">{JAM_DATA.location.timeValue}</span>
                  </div>
                </div>

                <div className="dd-venue-list">
                  <a
                    href={JAM_DATA.location.googleMapsUrl}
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

            {/* 2. CONTENIDO MODAL: TRAJE (BEBIDAS PARA TOMAR O COMPARTIR) */}
            {activeModal === 'traje' && (
              <div className="dd-minimal-editorial">
                <span className="dd-minimal-badge">{JAM_DATA.traje.headline}</span>
                <p className="dd-minimal-quote">{JAM_DATA.traje.message}</p>
              </div>
            )}

            {/* 3. CONTENIDO MODAL: CONFIRMAR ASISTENCIA CON CONTADOR EN TIEMPO REAL */}
            {activeModal === 'rsvp' && (
              <div className="dd-modal-body">
                <p className="dd-modal-intro">{JAM_DATA.rsvp.deadline}</p>

                {/* Contador grande arriba del botón en tiempo real */}
                <div className="dd-rsvp-counter-box">
                  <span className="dd-rsvp-live-tag">
                    <span className="dd-rsvp-live-dot" />
                    EN TIEMPO REAL
                  </span>
                  <div className={`dd-rsvp-number ${counterPulse ? 'is-pulsing' : ''}`}>
                    {attendeeCount}
                  </div>
                  <span className="dd-rsvp-sublabel">
                    PERSONAS CONFIRMADAS PARA LA JAM
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleConfirmAttendance}
                  disabled={isIncrementingRsvp || hasConfirmedRsvp}
                  aria-disabled={isIncrementingRsvp || hasConfirmedRsvp}
                  className="dd-submit-btn"
                  style={hasConfirmedRsvp ? { opacity: 0.55, cursor: 'default' } : undefined}
                >
                  {hasConfirmedRsvp ? '✓ YA CONFIRMASTE TU ASISTENCIA' : 'ASISTIRÉ (+1)'}
                </button>
                {hasConfirmedRsvp && (
                  <p className="dd-modal-intro" style={{ fontSize: '11px' }}>
                    Solo se puede confirmar una vez por dispositivo
                  </p>
                )}
              </div>
            )}

            {/* 4. CONTENIDO MODAL: AGREGAR A CALENDARIO */}
            {activeModal === 'calendario' && (
              <div className="dd-modal-body">
                <p className="dd-modal-intro">
                  GUARDA LA FECHA Y HORA ({JAM_DATA.location.timeValue}) EN TU CALENDARIO
                </p>

                <div className="dd-info-card">
                  <div className="dd-info-row">
                    <span className="dd-info-label">Evento</span>
                    <span className="dd-info-val">{JAM_DATA.calendar.title}</span>
                  </div>
                  <div className="dd-info-row">
                    <span className="dd-info-label">Lugar</span>
                    <span className="dd-info-val">{JAM_DATA.location.venueName}</span>
                  </div>
                  <div className="dd-info-row">
                    <span className="dd-info-label">Hora</span>
                    <span className="dd-info-val">{JAM_DATA.location.timeValue}</span>
                  </div>
                </div>

                <a
                  href={googleCalendarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dd-submit-btn"
                >
                  AGREGAR A GOOGLE CALENDAR
                </a>

                <button
                  type="button"
                  onClick={handleDownloadIcs}
                  className="dd-outline-btn"
                >
                  GUARDAR EN CALENDARIO DEL TELÉFONO (.ICS)
                </button>
              </div>
            )}

            {/* 5. CONTENIDO MODAL: COMPARTIR INVITACIÓN */}
            {activeModal === 'compartir' && (
              <div className="dd-modal-body">
                <p className="dd-modal-intro">
                  COMPARTE EL LINK DE LA ULTIMA JAM CON TUS AMIGOS
                </p>

                <button
                  type="button"
                  onClick={handleNativeShare}
                  className="dd-submit-btn"
                >
                  COMPARTIR INVITACIÓN AHORA
                </button>

                <button
                  type="button"
                  onClick={handleCopyShareLink}
                  className="dd-outline-btn"
                >
                  {copiedLink ? '¡LINK COPIADO AL PORTAPAPELES!' : 'COPIAR LINK DE LA PÁGINA'}
                </button>
              </div>
            )}

            {/* 6. CONTENIDO MODAL: DESCARGAR INVITACIÓN PARA IG */}
            {activeModal === 'ig_story' && (
              <div className="dd-modal-body">
                <p className="dd-modal-intro">
                  DESCARGA EL ARTE OFICIAL (9:16) Y SÚBELO A TUS HISTORIAS DE INSTAGRAM
                </p>

                <div className="dd-ig-preview-wrap">
                  <img
                    src="/midweekjam/invitacion-ig.jpg"
                    alt="Invitación oficial ÚLTIMA JAM DEL 2026 para Instagram Stories"
                    className="dd-ig-canvas"
                    style={{ objectFit: 'cover' }}
                  />
                </div>

                <button
                  type="button"
                  onClick={handleDownloadIgStory}
                  disabled={isDownloadingStory}
                  className="dd-submit-btn"
                >
                  {isDownloadingStory ? 'PREPARANDO IMAGEN...' : 'DESCARGAR IMAGEN PARA IG STORIES'}
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ── 7. GALERÍA INFINITA ESTILO COSMOS.SO ("VER RECUERDOS") ── */}
      {activeModal === 'recuerdos' && (
        <div
          ref={cosmosViewportRef}
          className="dd-cosmos-overlay"
          onPointerDown={(e) => {
            cosmosDraggingRef.current = true
            cosmosDragStartRef.current = {
              x: e.clientX,
              y: e.clientY,
              ox: cosmosTargetRef.current.x,
              oy: cosmosTargetRef.current.y,
            }
          }}
          onPointerMove={(e) => {
            if (!cosmosDraggingRef.current) return
            const dx = (e.clientX - cosmosDragStartRef.current.x) / cosmosZoom
            const dy = (e.clientY - cosmosDragStartRef.current.y) / cosmosZoom
            cosmosTargetRef.current = {
              x: cosmosDragStartRef.current.ox + dx,
              y: cosmosDragStartRef.current.oy + dy,
            }
          }}
          onPointerUp={() => {
            cosmosDraggingRef.current = false
          }}
          onPointerCancel={() => {
            cosmosDraggingRef.current = false
          }}
          onWheel={(e) => {
            cosmosTargetRef.current = {
              x: cosmosTargetRef.current.x - e.deltaX / cosmosZoom,
              y: cosmosTargetRef.current.y - e.deltaY / cosmosZoom,
            }
          }}
        >
          {/* Barra superior del lienzo Cosmos */}
          <div className="dd-cosmos-topbar">
            <div className="dd-cosmos-brand">
              <span className="dd-cosmos-brand-title">MIDWEEKJAM · RECUERDOS</span>
              <span className="dd-cosmos-brand-sub">Arrastra en cualquier dirección · Exploración infinita</span>
            </div>

            <button
              type="button"
              className="dd-cosmos-close"
              onClick={() => {
                setSelectedMemory(null)
                setActiveModal(null)
              }}
            >
              <span>CERRAR GALERÍA</span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          {/* Mosaico infinito 3x3 tiles que se repite sin bordes en 360 grados */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              transform: `scale(${cosmosZoom})`,
              transformOrigin: 'center center',
              transition: 'transform 0.25s ease-out',
            }}
          >
            {[-1, 0, 1].map((tileRow) =>
              [-1, 0, 1].map((tileCol) => {
                const tileKey = `${tileRow}-${tileCol}`
                const isCenterTile = tileRow === 0 && tileCol === 0
                return (
                  <div
                    key={tileKey}
                    ref={(el) => {
                      cosmosTileRefs.current[tileKey] = el
                    }}
                    style={{
                      position: 'absolute',
                      left: 0,
                      top: 0,
                      width: `${TILE_W}px`,
                      height: `${TILE_H}px`,
                      transform: `translate3d(${-320 + (tileCol + 1) * TILE_W}px, ${
                        -180 + (tileRow + 1) * TILE_H
                      }px, 0)`,
                      willChange: 'transform',
                    }}
                  >
                    {JAM_MEMORIES.map((mem) => (
                      <div
                        key={`${tileKey}-${mem.id}`}
                        className="dd-cosmos-card"
                        style={{
                          left: `${mem.x}px`,
                          top: `${mem.y}px`,
                          width: `${mem.w}px`,
                          height: `${mem.h}px`,
                        }}
                        onClick={(e) => {
                          e.stopPropagation()
                          setSelectedMemory(mem)
                        }}
                      >
                        <img
                          src={mem.thumb}
                          alt={mem.title}
                          loading={isCenterTile ? 'eager' : 'lazy'}
                          decoding="async"
                        />
                        <div className="dd-cosmos-card-meta">
                          <span className="dd-cosmos-card-title">{mem.title}</span>
                          <span className="dd-cosmos-card-tag">{mem.tag}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )
              })
            )}
          </div>

          {/* Controles inferiores de zoom estilo Cosmos */}
          <div className="dd-cosmos-bottombar" onPointerDown={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="dd-cosmos-zoom-btn"
              aria-label="Alejar"
              onClick={() => setCosmosZoom((z) => Math.max(0.55, Number((z - 0.15).toFixed(2))))}
            >
              −
            </button>
            <span style={{ fontSize: '11px', letterSpacing: '0.08em', minWidth: '52px', textAlign: 'center' }}>
              {Math.round(cosmosZoom * 100)}%
            </span>
            <button
              type="button"
              className="dd-cosmos-zoom-btn"
              aria-label="Acercar"
              onClick={() => setCosmosZoom((z) => Math.min(1.45, Number((z + 0.15).toFixed(2))))}
            >
              +
            </button>
          </div>

          {/* Lightbox al tocar una foto de recuerdo */}
          {selectedMemory && (
            <div
              style={{
                position: 'fixed',
                inset: 0,
                zIndex: 550,
                background: 'rgba(10, 10, 11, 0.86)',
                backdropFilter: 'blur(12px)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '24px',
              }}
              onClick={() => setSelectedMemory(null)}
            >
              <img
                src={selectedMemory.src}
                alt={selectedMemory.title}
                style={{
                  maxWidth: 'min(92vw, 680px)',
                  maxHeight: '74dvh',
                  borderRadius: '8px',
                  objectFit: 'contain',
                  boxShadow: '0 24px 70px rgba(0,0,0,0.65)',
                }}
              />
              <div style={{ marginTop: '14px', textAlign: 'center' }}>
                <p style={{ fontSize: '13px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  {selectedMemory.title}
                </p>
                <p style={{ fontSize: '11px', opacity: 0.6, letterSpacing: '0.08em', marginTop: '4px' }}>
                  {selectedMemory.tag} · Toca en cualquier lugar para volver al lienzo
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
