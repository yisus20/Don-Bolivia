'use client'

import React, { useEffect, useRef } from 'react'

const CLIP_START = 0.08
const CLIP_END = 3.85
const CROSSFADE_DURATION = 1.45

export function InkFlutedHero() {
  const videoARef = useRef<HTMLVideoElement | null>(null)
  const videoBRef = useRef<HTMLVideoElement | null>(null)
  const videoWrapRef = useRef<HTMLDivElement | null>(null)
  const sectionRef = useRef<HTMLElement | null>(null)
  const pointerRafRef = useRef<number | null>(null)

  // Seamless dual-video loop paused automatically when off-screen or under reduced motion
  useEffect(() => {
    const vA = videoARef.current
    const vB = videoBRef.current
    const section = sectionRef.current
    if (!vA || !vB || !section) return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      vA.pause()
      vB.pause()
      return
    }

    let rafId: number | null = null
    let activeSlot: 'A' | 'B' = 'A'
    let isCrossfading = false
    let isInView = true
    let secondaryLoaded = false

    vA.currentTime = CLIP_START
    vA.playbackRate = 0.85
    vA.style.opacity = '1'
    vB.style.opacity = '0'

    const startPrimary = () => {
      vA.play().catch(() => {})
    }

    const loadSecondary = () => {
      if (secondaryLoaded) return
      secondaryLoaded = true
      vB.preload = 'auto'
      vB.load()
    }

    vA.addEventListener('playing', loadSecondary, { once: true })
    startPrimary()

    const tick = () => {
      if (!isInView) {
        rafId = null
        return
      }

      const primary = activeSlot === 'A' ? vA : vB
      const secondary = activeSlot === 'A' ? vB : vA
      const t = primary.currentTime
      const triggerTime = CLIP_END - CROSSFADE_DURATION

      if (!isCrossfading && t >= triggerTime && secondary.readyState >= 2) {
        isCrossfading = true
        secondary.currentTime = CLIP_START
        secondary.playbackRate = 0.85
        secondary.play().catch(() => {})
      }

      if (isCrossfading) {
        const elapsed = Math.max(0, t - triggerTime)
        const progress = Math.min(1, elapsed / CROSSFADE_DURATION)
        const alpha = 0.5 - 0.5 * Math.cos(progress * Math.PI)

        if (activeSlot === 'A') {
          vB.style.opacity = alpha.toFixed(3)
          vA.style.opacity = '1'
        } else {
          vB.style.opacity = (1 - alpha).toFixed(3)
          vA.style.opacity = '1'
        }

        if (progress >= 1 || t >= CLIP_END) {
          primary.pause()
          primary.currentTime = CLIP_START
          activeSlot = activeSlot === 'A' ? 'B' : 'A'
          isCrossfading = false
          vB.style.opacity = activeSlot === 'B' ? '1' : '0'
        }
      } else if (t >= CLIP_END) {
        // Fallback single-video loop if secondary hasn't buffered yet
        primary.currentTime = CLIP_START
      }

      rafId = window.requestAnimationFrame(tick)
    }

    const observer = new IntersectionObserver(
      entries => {
        const visible = entries[0]?.isIntersecting ?? true
        isInView = visible
        if (visible) {
          const active = activeSlot === 'A' ? vA : vB
          active.play().catch(() => {})
          if (rafId === null) {
            rafId = window.requestAnimationFrame(tick)
          }
        } else {
          vA.pause()
          vB.pause()
          if (rafId !== null) {
            window.cancelAnimationFrame(rafId)
            rafId = null
          }
        }
      },
      { threshold: 0.05 }
    )

    observer.observe(section)
    rafId = window.requestAnimationFrame(tick)

    return () => {
      observer.disconnect()
      vA.removeEventListener('playing', loadSecondary)
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      if (pointerRafRef.current !== null) window.cancelAnimationFrame(pointerRafRef.current)
    }
  }, [])

  // Zero-re-render pointer parallax (writes directly to DOM transform, desktop fine pointer only)
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return
    const wrap = videoWrapRef.current
    if (!wrap) return
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5

    if (pointerRafRef.current !== null) return
    pointerRafRef.current = window.requestAnimationFrame(() => {
      wrap.style.transform = `scale(1.12) translate3d(${(nx * 10).toFixed(2)}px, ${(ny * 7).toFixed(2)}px, 0)`
      pointerRafRef.current = null
    })
  }

  const handlePointerLeave = () => {
    const wrap = videoWrapRef.current
    if (wrap) {
      wrap.style.transform = 'scale(1.12) translate3d(0px, 0px, 0)'
    }
  }

  return (
    <section
      ref={sectionRef}
      className="lux-ink-hero-track"
      aria-label="Presentación de Don Bolivia"
    >
      <div
        className="lux-ink-hero"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        {/* Lightweight fast-start hero video with instant WebP poster fallback */}
        <div
          ref={videoWrapRef}
          className="lux-ink-hero__video-wrap"
          aria-hidden="true"
        >
          <video
            ref={videoARef}
            src="/video-hero-web.mp4"
            poster="/hero-poster.webp"
            width={1280}
            height={720}
            muted
            playsInline
            autoPlay
            preload="auto"
            className="lux-ink-hero__video lux-ink-hero__video--base"
          />
          <video
            ref={videoBRef}
            src="/video-hero-web.mp4"
            width={1280}
            height={720}
            muted
            playsInline
            preload="metadata"
            className="lux-ink-hero__video lux-ink-hero__video--overlay"
          />
          <div className="lux-ink-hero__video-vignette" />
        </div>

        {/* Centered Headline + Holiday Fin de Año Pill (CSS-animated immediately on first paint) */}
        <div className="lux-ink-hero__content">
          <a href="#descuentazo" className="lux-hero-holiday-pill">
            <span className="lux-hero-holiday-pill__star" aria-hidden="true">✦</span>
            <span>ESPECIAL FIN DE AÑO · HASTA 29% OFF EN SIRE</span>
            <span className="lux-hero-holiday-pill__arrow" aria-hidden="true">↓</span>
          </a>

          <h1 className="lux-ink-hero__title lux-ink-hero__title--instant">
            <span className="lux-ink-hero__line lux-ink-hero__line--1">
              Tu próximo instrumento
            </span>{' '}
            <span className="lux-ink-hero__line lux-ink-hero__line--2">
              no se va a elegir solo.
            </span>
          </h1>
        </div>
      </div>
    </section>
  )
}
