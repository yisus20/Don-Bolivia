'use client'

import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Check, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react'
import { useCatalogProducts, getAdminEditedProductIds } from '@/lib/admin-storage'
import { useStoreInteractive } from '@/components/StoreInteractiveProvider'
import { InkFlutedHero } from '@/components/InkFlutedHero'
import { HolidayOrnamentBadge } from '@/components/HolidayAmbience'

type CategoryTab =
  | 'descuentos'
  | 'bajos'
  | 'guitarras'
  | 'pedales-efectos'
  | 'accesorios'
  | 'otros-instrumentos'

const CATEGORY_TABS: { slug: CategoryTab; label: string; isPromo?: boolean }[] = [
  { slug: 'descuentos', label: '✦ Ofertas Fin de Año', isPromo: true },
  { slug: 'bajos', label: 'Bajos' },
  { slug: 'guitarras', label: 'Guitarras' },
  { slug: 'pedales-efectos', label: 'Pedales y efectos' },
  { slug: 'accesorios', label: 'Accesorios' },
  { slug: 'otros-instrumentos', label: 'Otros instrumentos' },
]

export function HomeInteractive() {
  const { openWhatsApp } = useStoreInteractive()
  const [selectedCategory, setSelectedCategory] = useState<CategoryTab>('descuentos')
  const [carouselStatus, setCarouselStatus] = useState('')
  const [isDragging, setIsDragging] = useState(false)

  const trackRef = useRef<HTMLDivElement | null>(null)
  const carouselSectionRef = useRef<HTMLElement | null>(null)
  const dragStateRef = useRef({
    active: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  })
  const autoPausedUntilRef = useRef<number>(0)
  const isHoveredRef = useRef<boolean>(false)
  const isTouchingRef = useRef<boolean>(false)

  const pauseAutoScroll = useCallback((ms = 1500) => {
    autoPausedUntilRef.current = performance.now() + ms
  }, [])

  const { products: allProducts } = useCatalogProducts()

  const publishedProducts = useMemo(
    () => allProducts.filter(p => p.status === 'published'),
    [allProducts]
  )

  // All distinct Fin de Año offers (1 representative card per offer group).
  // If any variant inside a sale_group was customized in Admin (photo/price/gallery),
  // prefer that edited variant so Admin changes always show up immediately on Home.
  const holidayOffers = useMemo(() => {
    const editedIds = getAdminEditedProductIds()
    const grouped = new Map<string, typeof publishedProducts>()

    const onSaleList = publishedProducts
      .filter(p => p.on_sale && p.sale_group)
      .sort((a, b) => (a.sale_group || '').localeCompare(b.sale_group || ''))

    for (const p of onSaleList) {
      const key = p.sale_group || p.id
      const arr = grouped.get(key)
      if (arr) arr.push(p)
      else grouped.set(key, [p])
    }

    const offers: typeof publishedProducts = []
    for (const variants of grouped.values()) {
      const editedVariant = variants.find(v => editedIds.has(v.id))
      offers.push(editedVariant || variants[0])
    }
    return offers
  }, [publishedProducts])

  const showcaseProducts = useMemo(() => {
    if (selectedCategory === 'descuentos') {
      return holidayOffers.length > 0 ? holidayOffers : publishedProducts.slice(0, 12)
    }
    const categoryMap: Record<string, string> = {
      bajos: 'cat-bajos',
      guitarras: 'cat-guitarras',
      'pedales-efectos': 'cat-pedales',
      accesorios: 'cat-accesorios',
      'otros-instrumentos': 'cat-otros',
    }
    const catId = categoryMap[selectedCategory]
    const filtered = publishedProducts.filter(p => p.category_id === catId)
    return filtered.length > 0 ? filtered : publishedProducts.slice(0, 10)
  }, [publishedProducts, holidayOffers, selectedCategory])

  // Duplicate slides once for a seamless infinite right-to-left loop (2nd half aria-hidden)
  const carouselSlides = useMemo(() => {
    if (showcaseProducts.length < 3) return showcaseProducts
    return [...showcaseProducts, ...showcaseProducts]
  }, [showcaseProducts])

  // Reset scroll to start when category tab changes
  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    el.scrollLeft = 0
  }, [selectedCategory])

  // Smooth right-to-left auto-scroll (pauses during user swipe/drag/hover/wheel and resumes automatically)
  useEffect(() => {
    const el = trackRef.current
    const section = carouselSectionRef.current
    if (!el || !section) return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    let rafId: number | null = null
    let lastTs = 0
    let isInView = true
    let fractionalCarry = 0
    const SPEED_PX_PER_SEC = 52 // Gentle, readable right-to-left glide

    const tick = (ts: number) => {
      if (!isInView) {
        rafId = null
        lastTs = 0
        return
      }

      if (lastTs === 0) lastTs = ts
      const dt = Math.min((ts - lastTs) / 1000, 0.05)
      lastTs = ts

      const isUserInteracting =
        dragStateRef.current.active ||
        isTouchingRef.current ||
        isHoveredRef.current ||
        ts < autoPausedUntilRef.current

      const halfWidth = el.scrollWidth / 2
      const canLoop = showcaseProducts.length >= 3 && halfWidth > el.clientWidth

      if (!isUserInteracting && canLoop) {
        fractionalCarry += SPEED_PX_PER_SEC * dt
        const wholePx = Math.trunc(fractionalCarry)
        if (wholePx >= 1) {
          fractionalCarry -= wholePx
          let nextLeft = el.scrollLeft + wholePx
          if (nextLeft >= halfWidth) {
            nextLeft -= halfWidth
          }
          el.scrollLeft = nextLeft
        }
      }

      rafId = window.requestAnimationFrame(tick)
    }

    const observer = new IntersectionObserver(
      entries => {
        const visible = entries[0]?.isIntersecting ?? true
        isInView = visible
        if (visible && rafId === null) {
          lastTs = 0
          rafId = window.requestAnimationFrame(tick)
        } else if (!visible && rafId !== null) {
          window.cancelAnimationFrame(rafId)
          rafId = null
        }
      },
      { threshold: 0.05 }
    )

    observer.observe(section)
    rafId = window.requestAnimationFrame(tick)

    return () => {
      observer.disconnect()
      if (rafId !== null) window.cancelAnimationFrame(rafId)
    }
  }, [showcaseProducts.length, selectedCategory])

  const scrollCarousel = useCallback(
    (direction: 'prev' | 'next') => {
      const el = trackRef.current
      if (!el) return
      pauseAutoScroll(1800)

      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const behavior: ScrollBehavior = prefersReduced ? 'auto' : 'smooth'

      const cardWidth = el.querySelector<HTMLElement>('.lux-carousel-card')?.offsetWidth || 276
      const step = Math.max(cardWidth + 24, Math.floor(el.clientWidth * 0.72))
      const halfWidth = el.scrollWidth / 2

      if (direction === 'next') {
        if (el.scrollLeft + step >= halfWidth && halfWidth > el.clientWidth) {
          el.scrollLeft = Math.max(0, el.scrollLeft - halfWidth)
        }
        el.scrollBy({ left: step, behavior })
        setCarouselStatus('Deslizando hacia la izquierda')
      } else {
        if (el.scrollLeft - step < 0 && halfWidth > el.clientWidth) {
          el.scrollLeft = el.scrollLeft + halfWidth
        }
        el.scrollBy({ left: -step, behavior })
        setCarouselStatus('Deslizando hacia la derecha')
      }
    },
    [pauseAutoScroll]
  )

  // Mouse drag-to-scroll on desktop (native touch swipe handles mobile/tablets)
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return
    const el = trackRef.current
    if (!el) return
    pauseAutoScroll(1600)
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
      moved: false,
    }
    setIsDragging(true)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current
    const el = trackRef.current
    if (!drag.active || !el) return
    const deltaX = e.clientX - drag.startX
    if (Math.abs(deltaX) > 6) {
      drag.moved = true
    }
    if (drag.moved) {
      el.scrollLeft = drag.scrollLeft - deltaX * 1.15
    }
  }

  const endDrag = () => {
    if (!dragStateRef.current.active) return
    dragStateRef.current.active = false
    setIsDragging(false)
    pauseAutoScroll(1200)
    window.setTimeout(() => {
      dragStateRef.current.moved = false
    }, 60)
  }

  const handleCardClickCapture = (e: React.MouseEvent) => {
    if (dragStateRef.current.moved) {
      e.preventDefault()
      e.stopPropagation()
    }
  }

  const counts = useMemo(() => {
    return {
      sire: publishedProducts.filter(p => p.brand_id === 'brand-sire').length,
      donnerMagma: publishedProducts.filter(
        p => p.brand_id === 'brand-donner' || p.brand_id === 'brand-magma'
      ).length,
      discounts: publishedProducts.filter(p => p.on_sale).length,
    }
  }, [publishedProducts])

  const isPromoTab = selectedCategory === 'descuentos'

  return (
    <div className="lux-home">
      {/* ========================================================
           01 / HERO SECTION — Optimized Fast-Start Video & Holiday Pill
           ======================================================== */}
      <InkFlutedHero />

      {/* ========================================================
           02 / MINIMALIST CATEGORY STRIP (Horizontally scrollable on mobile)
           ======================================================== */}
      <nav className="lux-cat-strip" aria-label="Categorías principales">
        <div className="lux-cat-strip__inner">
          {CATEGORY_TABS.map((tab, idx) => {
            const isActive = selectedCategory === tab.slug
            return (
              <React.Fragment key={tab.slug}>
                <button
                  type="button"
                  onClick={() => setSelectedCategory(tab.slug)}
                  className={`lux-cat-strip__item ${
                    isActive ? 'lux-cat-strip__item--active' : ''
                  } ${tab.isPromo ? 'lux-cat-strip__item--promo' : ''}`}
                >
                  {tab.label}
                </button>
                {idx < CATEGORY_TABS.length - 1 && (
                  <span className="lux-cat-strip__divider" aria-hidden="true" />
                )}
              </React.Fragment>
            )
          })}
        </div>
      </nav>

      {/* ========================================================
           03 / ¡DESCUENTAZOOOO! — Ofertas de Fin de Año
           Carrusel interactivo deslizable libremente a izquierda y derecha
           (touch nativo en móvil, arrastre con mouse + flechas en web)
           ======================================================== */}
      <section
        id="descuentazo"
        ref={carouselSectionRef}
        className="lux-section-selection lux-section-selection--holiday"
        aria-roledescription="carousel"
        aria-label="Descuentazoooo! Ofertas de Fin de Año"
      >
        <div className="lux-section__header-center lux-holiday-header">
          <div className="lux-holiday-ornament-wrap" aria-hidden="true">
            <HolidayOrnamentBadge />
          </div>
          <span className="lux-eyebrow lux-eyebrow--holiday">
            <Sparkles size={12} aria-hidden="true" />
            <span>
              {isPromoTab
                ? `ESPECIAL FIN DE AÑO · ${holidayOffers.length} MODELOS SIRE & DONNER CON DESCUENTO`
                : 'EN LA TIENDA · DESLIZA PARA EXPLORAR'}
            </span>
          </span>
          <h2 className="lux-heading-lg lux-heading-holiday">
            {isPromoTab ? (
              <>
                ¡Descuent<span className="lux-serif-accent">azoooo!</span>
              </>
            ) : (
              <>
                Selección de <span className="lux-serif-accent">la tienda.</span>
              </>
            )}
          </h2>
          {isPromoTab && (
            <p className="lux-holiday-subtitle">
              Ahorra hasta <strong>$450 USD (29% OFF)</strong> en bajos Marcus Miller, guitarras
              Larry Carlton by Sire e instrumentos Donner (hasta el 31/12/2026). Desliza a izquierda
              o derecha para ver las <strong>{holidayOffers.length} ofertas</strong> disponibles.
            </p>
          )}
          <div className="lux-accent-bar lux-accent-bar--gold" />
        </div>

        {/* Interactive Carousel Wrapper with Left/Right Controls */}
        <div className="lux-carousel-shell">
          <div className="lux-carousel-controls">
            <button
              type="button"
              onClick={() => scrollCarousel('prev')}
              className="lux-carousel-btn lux-carousel-btn--prev"
              aria-label="Deslizar a la izquierda"
              title="Anterior"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              type="button"
              onClick={() => scrollCarousel('next')}
              className="lux-carousel-btn lux-carousel-btn--next"
              aria-label="Deslizar a la derecha"
              title="Siguiente"
            >
              <ChevronRight size={22} />
            </button>
          </div>

          <div
            ref={trackRef}
            className={`lux-carousel-track ${isDragging ? 'lux-carousel-track--dragging' : ''}`}
            tabIndex={0}
            role="group"
            aria-label="Productos en oferta deslizables"
            onMouseEnter={() => {
              isHoveredRef.current = true
            }}
            onMouseLeave={() => {
              isHoveredRef.current = false
              endDrag()
              pauseAutoScroll(450)
            }}
            onTouchStart={() => {
              isTouchingRef.current = true
              pauseAutoScroll(1800)
            }}
            onTouchEnd={() => {
              isTouchingRef.current = false
              pauseAutoScroll(1400)
            }}
            onTouchCancel={() => {
              isTouchingRef.current = false
              pauseAutoScroll(1400)
            }}
            onWheel={() => {
              pauseAutoScroll(1400)
            }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onClickCapture={handleCardClickCapture}
          >
            {carouselSlides.map((product, index) => {
              const isClone = showcaseProducts.length >= 3 && index >= showcaseProducts.length
              const imgUrl =
                product.images?.[0]?.url ||
                product.primary_image_url
              const photoCount = product.images?.length || (imgUrl ? 1 : 0)
              const isDataImg = Boolean(imgUrl && imgUrl.startsWith('data:'))
              const displayTitle =
                isPromoTab && product.sale_label
                  ? `${product.brand?.name || 'Don Bolivia'} ${product.sale_label}`
                  : product.name
              const shortTitle =
                product.model ||
                product.name.replace(/^Marcus Miller by Sire\s+|^Larry Carlton by Sire\s+|^Donner\s+/i, '')
              const isDarkMono = product.order % 2 === 0

              const waMessage = product.on_sale && product.original_price
                ? `Hola Don Bolivia! Quiero aprovechar el ¡Descuentazoooo! de Fin de Año por el ${product.sale_label || product.name} (Antes $${product.original_price.toLocaleString('es-BO')} → Ahora $${product.price?.toLocaleString('es-BO')} USD, -${product.discount_percent}% OFF). ¿Sigue disponible?`
                : `Hola Don Bolivia! Me interesa el ${product.name} ($${product.price?.toLocaleString('es-BO', { minimumFractionDigits: 2 })} USD). ¿Tienen existencias disponibles?`

              return (
                <article
                  key={`${product.id}-${index}`}
                  className={`lux-carousel-card ${product.on_sale ? 'lux-carousel-card--sale' : ''}`}
                  role={isClone ? undefined : 'group'}
                  aria-roledescription={isClone ? undefined : 'slide'}
                  aria-label={isClone ? undefined : `${index + 1} de ${showcaseProducts.length}: ${displayTitle}`}
                  aria-hidden={isClone ? 'true' : undefined}
                >
                  <Link
                    href={`/producto/${product.slug}`}
                    draggable={false}
                    tabIndex={isClone ? -1 : undefined}
                    className={`lux-marquee-card__box ${
                      !imgUrl
                        ? isDarkMono
                          ? 'lux-catalog-card__box--mono-dark'
                          : 'lux-catalog-card__box--mono-light'
                        : ''
                    }`}
                  >
                    {product.on_sale && product.discount_percent ? (
                      <div className="lux-sale-badges">
                        <span className="lux-sale-badge-pct">-{product.discount_percent}% OFF</span>
                        {product.promo_units ? (
                          <span className="lux-sale-badge-units">
                            {product.promo_units === 1
                              ? 'Última 1 ud.'
                              : `${product.promo_units} uds.`}
                          </span>
                        ) : null}
                      </div>
                    ) : null}

                    {photoCount > 1 && (
                      <span
                        style={{
                          position: 'absolute',
                          right: '10px',
                          bottom: '10px',
                          zIndex: 4,
                          padding: '3px 8px',
                          borderRadius: '999px',
                          background: 'rgba(20, 20, 19, 0.78)',
                          color: '#FAF8F5',
                          fontSize: '0.6875rem',
                          fontWeight: 600,
                          letterSpacing: '0.04em',
                          backdropFilter: 'blur(4px)',
                        }}
                      >
                        {photoCount} fotos
                      </span>
                    )}

                    {imgUrl ? (
                      isDataImg ? (
                        <img
                          src={imgUrl}
                          alt={product.name}
                          className="lux-marquee-card__img"
                          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
                          loading={index < 4 ? 'eager' : 'lazy'}
                          draggable={false}
                        />
                      ) : (
                        <Image
                          src={imgUrl}
                          alt={product.name}
                          fill
                          sizes="(max-width: 640px) 240px, 275px"
                          className="lux-marquee-card__img"
                          loading={index < 4 ? 'eager' : 'lazy'}
                          draggable={false}
                        />
                      )
                    ) : (
                      <div className="lux-mono-placeholder">
                        <span className="lux-mono-placeholder__brand">
                          {product.brand?.name || 'DON BOLIVIA'}
                        </span>
                        <span className="lux-mono-placeholder__model">{shortTitle}</span>
                        {product.price && (
                          <span className="lux-mono-placeholder__cat">
                            ${product.price.toLocaleString('es-BO', { minimumFractionDigits: 2 })} USD
                          </span>
                        )}
                      </div>
                    )}
                  </Link>

                  <div className="lux-marquee-card__meta">
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <span className="lux-showcase-card__brand">
                        {product.brand?.name || 'DON BOLIVIA'}
                        {product.on_sale && product.savings_usd
                          ? ` · Ahorras $${product.savings_usd.toLocaleString('es-BO')} USD`
                          : ''}
                      </span>

                      <Link href={`/producto/${product.slug}`} draggable={false} tabIndex={isClone ? -1 : undefined}>
                        {isClone ? (
                          <div className="lux-showcase-card__title">{displayTitle}</div>
                        ) : (
                          <h3 className="lux-showcase-card__title">{displayTitle}</h3>
                        )}
                      </Link>

                      {product.on_sale && product.original_price && product.price ? (
                        <div className="lux-sale-price-row">
                          <span className="lux-sale-price-old">
                            ${product.original_price.toLocaleString('es-BO')}
                          </span>
                          <span className="lux-sale-price-now">
                            ${product.price.toLocaleString('es-BO')} <small>USD</small>
                          </span>
                        </div>
                      ) : product.price ? (
                        <div className="lux-sale-price-row">
                          <span className="lux-sale-price-now">
                            ${product.price.toLocaleString('es-BO', { minimumFractionDigits: 2 })}{' '}
                            <small>USD</small>
                          </span>
                        </div>
                      ) : null}
                    </div>

                    <button
                      type="button"
                      onClick={() => openWhatsApp(waMessage)}
                      className="lux-showcase-card__wa"
                      aria-label={`Consultar oferta de ${displayTitle}`}
                      title="Consultar por WhatsApp"
                    >
                      <ArrowUpRight size={15} />
                    </button>
                  </div>
                </article>
              )
            })}
          </div>

          <p className="sr-only" role="status" aria-live="polite">
            {carouselStatus}
          </p>
        </div>

        <div className="lux-carousel-hint" aria-hidden="true">
          <span>← Desliza horizontalmente para ver todas las ofertas →</span>
        </div>

        <div className="lux-selection-footer">
          <Link href="/catalogo?descuentos=1" className="lux-btn-holiday-cta">
            <Sparkles size={14} aria-hidden="true" />
            <span>Ver todos los descuentos ({counts.discounts}) en catálogo</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          <Link href="/catalogo" className="lux-link-subtle">
            Explorar los {publishedProducts.length} instrumentos del catálogo →
          </Link>
        </div>
      </section>

      {/* ========================================================
           04 / NUESTRAS MARCAS — Split Banner Elegante
           ======================================================== */}
      <section className="lux-brands-banner lux-defer-section" aria-label="Nuestras marcas oficiales">
        <div className="lux-brands-banner__photo">
          <Image
            src="/hero-instruments.webp"
            alt="Detalle de instrumento en estudio"
            fill
            sizes="(max-width: 900px) 100vw, 40vw"
            className="lux-brands-banner__img"
            loading="lazy"
          />
          <div className="lux-brands-banner__photo-overlay" />
        </div>

        <div className="lux-brands-banner__bordeaux bordeaux-lacquer">
          <div className="db-grain-bordeaux" />
          <span className="lux-eyebrow lux-eyebrow--light" style={{ position: 'relative', zIndex: 2 }}>
            NUESTRAS MARCAS OFICIALES
          </span>

          <div className="lux-brands-banner__logos" style={{ position: 'relative', zIndex: 2 }}>
            <Link href="/catalogo?brand=sire" className="lux-brand-mark lux-brand-mark--sire">
              Sire
            </Link>

            <span className="lux-brands-banner__sep" aria-hidden="true" />

            <Link href="/catalogo?brand=donner" className="lux-brand-mark lux-brand-mark--donner">
              <span className="lux-donner-bars" aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
              </span>
              <span>DONNER</span>
            </Link>

            <span className="lux-brands-banner__sep" aria-hidden="true" />

            <Link href="/catalogo?brand=magma" className="lux-brand-mark lux-brand-mark--magma">
              Magma
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================
           05 / COLECCIÓN & CRITERIO
           ======================================================== */}
      <section className="lux-curated-section lux-defer-section" aria-label="Criterio y Colecciones">
        <div className="lux-curated-container">
          <div className="lux-curated-header">
            <div>
              <span className="lux-eyebrow" style={{ color: '#8E1B16', marginBottom: '0.75rem' }}>
                CRITERIO &amp; CURADURÍA
              </span>
              <h2 className="lux-heading-lg">
                El talento no se compra.{' '}
                <span className="lux-serif-accent">Un buen instrumento sí.</span>
              </h2>
            </div>
            <p className="lux-curated-header__lead">
              No importamos lotes de relleno. Cada modelo que entra al showroom fue elegido por su
              construcción, electrónica y estabilidad de afinación.
            </p>
          </div>

          <div className="lux-curated-grid">
            {/* BLOQUE 1: SIRE SIGNATURE */}
            <div className="lux-curated-card lux-curated-card--light mirror-sweep">
              <div className="lux-curated-card__top">
                <span className="lux-curated-card__tag">SIRE SIGNATURE</span>
                <span className="lux-curated-card__count">
                  {counts.sire} modelos
                </span>
              </div>

              <div className="lux-curated-card__media">
                <div className="lux-curated-card__img-pair">
                  <Link
                    href="/catalogo?brand=sire&category=bajos"
                    className="lux-curated-card__img-box lux-catalog-card__box--mono-dark"
                  >
                    <div className="lux-mono-placeholder">
                      <span className="lux-mono-placeholder__brand">MARCUS MILLER</span>
                      <span className="lux-mono-placeholder__model">V7 · V8 · P8 · M7</span>
                      <span className="lux-mono-placeholder__cat">Bajos Sire</span>
                    </div>
                  </Link>
                  <Link
                    href="/catalogo?brand=sire&category=guitarras"
                    className="lux-curated-card__img-box lux-catalog-card__box--mono-light"
                  >
                    <div className="lux-mono-placeholder">
                      <span className="lux-mono-placeholder__brand">LARRY CARLTON</span>
                      <span className="lux-mono-placeholder__model">H7 · S7 FM · T7 · S3</span>
                      <span className="lux-mono-placeholder__cat">Guitarras Sire</span>
                    </div>
                  </Link>
                </div>
              </div>

              <div className="lux-curated-card__body">
                <h3 className="lux-curated-card__title">Marcus Miller &amp; Larry Carlton</h3>
                <p className="lux-curated-card__desc">
                  Mástiles de arce tostado, trastes redondeados Edgeless™ y electrónica de 18V.
                  Acabados de boutique a precio de no tener que vender un riñón.
                </p>
                <div className="lux-curated-card__footer">
                  <Link href="/catalogo?brand=sire" className="lux-curated-card__link">
                    <span>Ver línea Sire</span>
                    <ArrowUpRight size={15} />
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      openWhatsApp(
                        'Hola Don Bolivia! Quiero consultar disponibilidad de bajos Marcus Miller y guitarras Larry Carlton de Sire.'
                      )
                    }
                    className="lux-curated-card__wa-pill"
                  >
                    Cotizar
                  </button>
                </div>
              </div>
            </div>

            {/* BLOQUE 2: MANIFIESTO BURDEOS */}
            <div className="lux-curated-card lux-curated-card--bordeaux bordeaux-lacquer mirror-sweep">
              <div className="db-grain-bordeaux" />
              <div className="lux-curated-card__top">
                <span className="lux-curated-card__tag lux-curated-card__tag--light">
                  MANIFIESTO DON BOLIVIA
                </span>
                <span className="lux-curated-card__count lux-curated-card__count--light">
                  Cochabamba
                </span>
              </div>

              <div className="lux-curated-card__manifesto">
                <h3 className="lux-curated-card__manifesto-title">
                  No necesitas otro instrumento.
                  <br />
                  <span className="lux-serif-accent-light">
                    Pero te lo vas a comprar igual.
                  </span>
                </h3>
                <p className="lux-curated-card__manifesto-copy">
                  Porque cambiar las cuerdas viejas daba pereza y estrenar equipo en Fin de Año
                  reactiva la dopamina que perdiste en el último ensayo.
                </p>

                <ul className="lux-curated-card__checks">
                  <li>
                    <Check size={15} style={{ flexShrink: 0 }} />
                    <span>Instrumentos revisados y calibrados antes de entregar</span>
                  </li>
                  <li>
                    <Check size={15} style={{ flexShrink: 0 }} />
                    <span>Envíos asegurados en embalaje rígido a toda Bolivia</span>
                  </li>
                  <li>
                    <Check size={15} style={{ flexShrink: 0 }} />
                    <span>Pruebas de sonido en tienda y asesoría 1 a 1</span>
                  </li>
                </ul>
              </div>

              <div className="lux-curated-card__footer lux-curated-card__footer--dark">
                <button
                  type="button"
                  onClick={() =>
                    openWhatsApp(
                      'Hola Don Bolivia, quiero agendar una visita o consultar qué modelos tienen para entrega inmediata.'
                    )
                  }
                  className="lux-btn-cream-sm"
                >
                  <span>Comprar sin culpa</span>
                  <ArrowUpRight size={14} />
                </button>
              </div>
            </div>

            {/* BLOQUE 3: ECOSISTEMA DONNER & CUERDAS MAGMA */}
            <div className="lux-curated-card lux-curated-card--charcoal mirror-sweep">
              <div className="lux-curated-card__top">
                <span className="lux-curated-card__tag lux-curated-card__tag--muted">
                  DONNER &amp; MAGMA
                </span>
                <span className="lux-curated-card__count lux-curated-card__count--dark">
                  {counts.donnerMagma} modelos
                </span>
              </div>

              <div className="lux-curated-card__media">
                <div className="lux-curated-card__img-pair">
                  <Link
                    href="/catalogo?brand=donner"
                    className="lux-curated-card__img-box lux-catalog-card__box--mono-light"
                  >
                    <div className="lux-mono-placeholder">
                      <span className="lux-mono-placeholder__brand">DONNER</span>
                      <span className="lux-mono-placeholder__model">HUSH · DDP · DED</span>
                      <span className="lux-mono-placeholder__cat">Guitarras, Pianos &amp; Drums</span>
                    </div>
                  </Link>
                  <Link
                    href="/catalogo?brand=magma"
                    className="lux-curated-card__img-box lux-catalog-card__box--mono-dark"
                  >
                    <div className="lux-mono-placeholder">
                      <span className="lux-mono-placeholder__brand">MAGMA</span>
                      <span className="lux-mono-placeholder__model">CUERDAS &amp; CORREAS</span>
                      <span className="lux-mono-placeholder__cat">48 modelos</span>
                    </div>
                  </Link>
                </div>
              </div>

              <div className="lux-curated-card__body">
                <h3 className="lux-curated-card__title" style={{ color: '#FFFFFF' }}>
                  Pedaleras DSP, HUSH &amp; Accesorios
                </h3>
                <p className="lux-curated-card__desc" style={{ color: 'rgba(255,255,255,0.68)' }}>
                  Procesadores Arena 2000 con impulsos IR, guitarras de viaje silenciosas, pianos
                  digitales y encordados profesionales Magma.
                </p>
                <div className="lux-curated-card__footer lux-curated-card__footer--dark">
                  <Link
                    href="/catalogo?brand=donner"
                    className="lux-curated-card__link"
                    style={{ color: '#FFFFFF' }}
                  >
                    <span>Explorar Donner &amp; Magma</span>
                    <ArrowUpRight size={15} />
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      openWhatsApp(
                        'Hola Don Bolivia! Quiero consultar por pedales multiefectos, guitarras Donner y cuerdas Magma.'
                      )
                    }
                    className="lux-curated-card__wa-pill lux-curated-card__wa-pill--dark"
                  >
                    Cotizar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
           06 / BOTTOM SPLIT CTA BANNER
           ======================================================== */}
      <section className="lux-cta-split lux-defer-section" aria-label="Consulta personalizada">
        <div className="lux-cta-split__left bordeaux-lacquer">
          <div className="db-grain-bordeaux" />
          <div className="lux-cta-split__content" style={{ position: 'relative', zIndex: 2 }}>
            <h2 className="lux-cta-split__title">
              ¿Buscas algo
              <br />
              <span className="lux-serif-accent-light">en particular?</span>
            </h2>
            <p className="lux-cta-split__desc">
              Cuéntanos qué tienes en mente
              <br />y te ayudamos a encontrarlo.
            </p>
            <button
              type="button"
              onClick={() =>
                openWhatsApp(
                  'Hola Don Bolivia! Estoy buscando un instrumento en particular y quisiera asesoría.'
                )
              }
              className="lux-btn-white"
              id="home-cta-whatsapp"
            >
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
              <span>Consultar por WhatsApp</span>
              <ArrowUpRight size={15} />
            </button>
          </div>
        </div>

        <div className="lux-cta-split__right">
          <Image
            src="/hero-instruments.webp"
            alt="Amplificador en showroom Don Bolivia"
            fill
            sizes="(max-width: 900px) 100vw, 55vw"
            className="lux-cta-split__img"
            loading="lazy"
          />
        </div>
      </section>
    </div>
  )
}
