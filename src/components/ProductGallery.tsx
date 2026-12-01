'use client'

import React, { useState, useEffect, useRef, useCallback } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { Product } from '@/types'
import { getStoredProductGallery, hydrateCatalogFromServer } from '@/lib/admin-storage'

interface ProductGalleryProps {
  product: Product
}

export function ProductGallery({ product }: ProductGalleryProps) {
  const [storedGallery, setStoredGallery] = useState<string[] | undefined>(undefined)
  const [activeIdx, setActiveIdx] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const trackRef = useRef<HTMLDivElement | null>(null)
  const dragRef = useRef({ active: false, startX: 0, scrollLeft: 0 })

  useEffect(() => {
    const sync = () => {
      setStoredGallery(getStoredProductGallery(product.id))
    }
    sync()
    hydrateCatalogFromServer().then(sync)
    window.addEventListener('storage', sync)
    window.addEventListener('don-bolivia-images-updated', sync)
    window.addEventListener('don-bolivia-catalog-updated', sync)
    return () => {
      window.removeEventListener('storage', sync)
      window.removeEventListener('don-bolivia-images-updated', sync)
      window.removeEventListener('don-bolivia-catalog-updated', sync)
    }
  }, [product.id])

  const baseImages =
    product.images && product.images.length > 0
      ? product.images
      : product.primary_image_url
        ? [
            {
              id: 'primary',
              product_id: product.id,
              url: product.primary_image_url,
              alt_text: product.name,
              is_primary: true,
              order: 0,
            },
          ]
        : []

  const images =
    storedGallery !== undefined
      ? storedGallery.map((url, idx) => ({
          id: `admin-gallery-${idx}`,
          product_id: product.id,
          url,
          alt_text: idx === 0 ? product.name : `${product.name} — vista ${idx + 1}`,
          is_primary: idx === 0,
          order: idx,
        }))
      : baseImages

  const hasMultiple = images.length > 1
  const isDarkMono = product.order % 2 === 0

  useEffect(() => {
    if (activeIdx >= images.length) {
      setActiveIdx(0)
    }
  }, [images.length, activeIdx])

  const goToSlide = useCallback(
    (index: number) => {
      const el = trackRef.current
      if (!el || images.length === 0) return
      const wrapped = ((index % images.length) + images.length) % images.length
      setActiveIdx(wrapped)
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      el.scrollTo({
        left: wrapped * el.clientWidth,
        behavior: prefersReduced ? 'auto' : 'smooth',
      })
    },
    [images.length]
  )

  const handleTrackScroll = () => {
    const el = trackRef.current
    if (!el || el.clientWidth === 0) return
    const idx = Math.round(el.scrollLeft / el.clientWidth)
    if (idx !== activeIdx && idx >= 0 && idx < images.length) {
      setActiveIdx(idx)
    }
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!hasMultiple || e.pointerType !== 'mouse' || e.button !== 0) return
    const el = trackRef.current
    if (!el) return
    dragRef.current = { active: true, startX: e.clientX, scrollLeft: el.scrollLeft }
    setIsDragging(true)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current
    if (!dragRef.current.active || !el) return
    const dx = e.clientX - dragRef.current.startX
    el.scrollLeft = dragRef.current.scrollLeft - dx
  }

  const handlePointerEnd = () => {
    if (!dragRef.current.active) return
    dragRef.current.active = false
    setIsDragging(false)
    const el = trackRef.current
    if (el && el.clientWidth > 0) {
      const nearest = Math.round(el.scrollLeft / el.clientWidth)
      goToSlide(nearest)
    }
  }

  if (images.length === 0) {
    return (
      <div
        className={`lux-gallery-stage ${
          isDarkMono
            ? 'lux-catalog-card__box--mono-dark'
            : 'lux-catalog-card__box--mono-light'
        }`}
      >
        <div className="lux-mono-placeholder lux-mono-placeholder--lg">
          <span className="lux-mono-placeholder__brand">
            {product.brand?.name || 'DON BOLIVIA'}
          </span>
          <span className="lux-mono-placeholder__model">
            {product.model || product.name}
          </span>
          <span className="lux-mono-placeholder__cat">
            {product.subcategory || product.category?.name || 'Instrumento'}
          </span>
        </div>
      </div>
    )
  }

  return (
    <div
      className="lux-gallery"
      role={hasMultiple ? 'region' : undefined}
      aria-roledescription={hasMultiple ? 'carousel' : undefined}
      aria-label={hasMultiple ? `Galería de ${product.name}` : undefined}
    >
      <div className="lux-gallery-stage">
        {hasMultiple ? (
          <>
            <div
              ref={trackRef}
              className={`lux-gallery-carousel-track ${
                isDragging ? 'lux-gallery-carousel-track--dragging' : ''
              }`}
              onScroll={handleTrackScroll}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerEnd}
              onPointerLeave={handlePointerEnd}
              onPointerCancel={handlePointerEnd}
              tabIndex={0}
              aria-label="Fotos deslizables del producto"
            >
              {images.map((img, idx) => (
                <div
                  key={img.id || idx}
                  className="lux-gallery-slide"
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${idx + 1} de ${images.length}`}
                >
                  <Image
                    src={img.url}
                    alt={img.alt_text || `${product.name} - vista ${idx + 1}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="lux-gallery-stage__img"
                    priority={idx === 0}
                    draggable={false}
                  />
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => goToSlide(activeIdx - 1)}
              className="lux-gallery-nav lux-gallery-nav--prev"
              aria-label="Foto anterior"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={() => goToSlide(activeIdx + 1)}
              className="lux-gallery-nav lux-gallery-nav--next"
              aria-label="Foto siguiente"
            >
              <ChevronRight size={20} />
            </button>

            <span className="lux-gallery-counter" aria-live="polite">
              {activeIdx + 1} / {images.length}
            </span>
          </>
        ) : (
          <Image
            src={images[0].url}
            alt={images[0].alt_text || product.name}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="lux-gallery-stage__img"
            priority
          />
        )}
      </div>

      {hasMultiple && (
        <div className="lux-gallery-thumbs" role="tablist" aria-label="Elegir vista o color">
          {images.map((img, idx) => (
            <button
              key={img.id || idx}
              type="button"
              role="tab"
              aria-selected={activeIdx === idx}
              onClick={() => goToSlide(idx)}
              aria-label={`Ver foto ${idx + 1} de ${images.length}`}
              className={`lux-gallery-thumb ${
                activeIdx === idx ? 'lux-gallery-thumb--active' : ''
              }`}
            >
              <Image
                src={img.url}
                alt={img.alt_text || `${product.name} - imagen ${idx + 1}`}
                fill
                sizes="72px"
                className="lux-gallery-thumb__img"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
