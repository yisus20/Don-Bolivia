'use client'

import React, { useState, useMemo, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowUpRight,
  ArrowDown,
  Check,
  ShieldCheck,
  Truck,
  Sliders,
  MapPin,
  Sparkles,
  Clock,
  MessageCircle,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Tag,
  Layers,
} from 'lucide-react'
import { useCatalogProducts, getAdminEditedProductIds } from '@/lib/admin-storage'
import { useStoreInteractive } from '@/components/StoreInteractiveProvider'
import { EXCHANGE_RATE_BS } from '@/lib/data'
import type { Product } from '@/types'

type BrandFilter = 'all' | 'brand-sire' | 'brand-donner'
type SubCatFilter = 'all' | 'bajos' | 'guitarras' | 'teclados' | 'efectos' | 'baterias'
type SortOption = 'discount_desc' | 'savings_desc' | 'price_asc' | 'price_desc'

const DEADLINE_ISO = '2026-12-25T23:59:59-04:00'

function OfferCardMedia({ product, eager = false }: { product: Product; eager?: boolean }) {
  const urls = useMemo(() => {
    const fromGallery = (product.images || []).map(i => i.url).filter(Boolean)
    if (fromGallery.length > 0) return fromGallery
    return product.primary_image_url ? [product.primary_image_url] : []
  }, [product])

  const [idx, setIdx] = useState(0)
  const activeUrl = urls[idx] || urls[0]
  const hasMultiple = urls.length > 1

  const step = (e: React.MouseEvent, dir: -1 | 1) => {
    e.preventDefault()
    e.stopPropagation()
    setIdx(prev => (prev + dir + urls.length) % urls.length)
  }

  if (!activeUrl) {
    return (
      <div className="lp-card__placeholder">
        <span>{product.brand?.name || 'DON BOLIVIA'}</span>
        <strong>{product.model || product.name}</strong>
      </div>
    )
  }

  const useRawImg =
    activeUrl.startsWith('data:') ||
    activeUrl.startsWith('http://') ||
    activeUrl.startsWith('https://') ||
    activeUrl.startsWith('/uploads/')

  return (
    <>
      {useRawImg ? (
        <img
          src={activeUrl}
          alt={product.name}
          className="lp-card__img"
          loading={eager ? 'eager' : 'lazy'}
        />
      ) : (
        <Image
          src={activeUrl}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 300px"
          className="lp-card__img"
          loading={eager ? 'eager' : 'lazy'}
        />
      )}

      {hasMultiple && (
        <>
          <button
            type="button"
            className="lp-card__photo-nav lp-card__photo-nav--prev"
            aria-label="Foto anterior"
            onClick={e => step(e, -1)}
          >
            <ChevronLeft size={14} />
          </button>
          <button
            type="button"
            className="lp-card__photo-nav lp-card__photo-nav--next"
            aria-label="Foto siguiente"
            onClick={e => step(e, 1)}
          >
            <ChevronRight size={14} />
          </button>
          <span className="lp-card__photos-pill">
            <Layers size={11} /> {idx + 1}/{urls.length}
          </span>
        </>
      )}
    </>
  )
}

function getProductSubCat(p: Product): SubCatFilter {
  if (p.category_id === 'cat-bajos') return 'bajos'
  if (p.category_id === 'cat-guitarras') return 'guitarras'
  if (p.category_id === 'cat-pedales') return 'efectos'
  const text = `${p.name} ${p.subcategory || ''}`.toLowerCase()
  if (text.includes('piano') || text.includes('teclado') || text.includes('midi') || text.includes('dek-') || text.includes('dmk-') || text.includes('ddp-') || text.includes('dhp-')) {
    return 'teclados'
  }
  if (text.includes('in-ear') || text.includes('em1') || text.includes('em2') || text.includes('preamp') || text.includes('pedal') || text.includes('arena') || text.includes('pocketx')) {
    return 'efectos'
  }
  if (text.includes('bater') || text.includes('drum') || text.includes('baqueta') || text.includes('groove') || text.includes('ded-')) {
    return 'baterias'
  }
  return 'efectos'
}

function formatUsd(val?: number): string {
  if (val === undefined) return ''
  const isInt = Math.abs(val - Math.round(val)) < 0.005
  return `$${val.toLocaleString('es-BO', {
    minimumFractionDigits: isInt ? 0 : 2,
    maximumFractionDigits: isInt ? 0 : 2,
  })}`
}

function formatBs(val?: number): string {
  if (val === undefined) return ''
  return `Bs ${val.toLocaleString('es-BO', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`
}

export function OffersLandingClient() {
  const { openWhatsApp } = useStoreInteractive()
  const { products: allProducts } = useCatalogProducts()

  const [brandFilter, setBrandFilter] = useState<BrandFilter>('all')
  const [subCatFilter, setSubCatFilter] = useState<SubCatFilter>('all')
  const [sortBy, setSortBy] = useState<SortOption>('discount_desc')
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [showStickyBar, setShowStickyBar] = useState(false)
  const [countdown, setCountdown] = useState({ hours: 47, mins: 59, secs: 59, ended: false })

  // Rolling 48-hour urgency countdown that auto-resets every 48h until Dec 25, 2026 23:59 (Bolivia UTC-4)
  useEffect(() => {
    const CYCLE_MS = 48 * 60 * 60 * 1000
    const finalDeadline = new Date(DEADLINE_ISO).getTime()

    const tick = () => {
      const remainingToFinal = finalDeadline - Date.now()
      if (remainingToFinal <= 0) {
        setCountdown({ hours: 0, mins: 0, secs: 0, ended: true })
        return
      }
      const mod = remainingToFinal % CYCLE_MS
      const cycleRemaining = mod === 0 ? Math.min(remainingToFinal, CYCLE_MS) : mod
      const hours = Math.floor(cycleRemaining / (1000 * 60 * 60))
      const mins = Math.floor((cycleRemaining / (1000 * 60)) % 60)
      const secs = Math.floor((cycleRemaining / 1000) % 60)
      setCountdown({ hours, mins, secs, ended: false })
    }
    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [])

  // Show sticky mobile conversion bar once user scrolls past hero
  useEffect(() => {
    const onScroll = () => {
      setShowStickyBar(window.scrollY > 420)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const publishedProducts = useMemo(
    () => allProducts.filter(p => p.status === 'published'),
    [allProducts]
  )

  // Distinct Sire & Donner offers (preferring any variant edited in Admin per sale_group)
  const distinctOffers = useMemo(() => {
    const editedIds = getAdminEditedProductIds()
    const grouped = new Map<string, Product[]>()
    const onSaleList = publishedProducts.filter(p => p.on_sale)

    for (const p of onSaleList) {
      const key = p.sale_group || p.id
      const arr = grouped.get(key)
      if (arr) arr.push(p)
      else grouped.set(key, [p])
    }

    const list: Product[] = []
    for (const variants of grouped.values()) {
      const edited = variants.find(v => editedIds.has(v.id))
      list.push(edited || variants[0])
    }
    return list
  }, [publishedProducts])

  const sireOffers = useMemo(
    () => distinctOffers.filter(p => p.brand_id === 'brand-sire'),
    [distinctOffers]
  )
  const donnerOffers = useMemo(
    () => distinctOffers.filter(p => p.brand_id === 'brand-donner'),
    [distinctOffers]
  )

  // Hero 3 flagship showcase cards
  const heroShowcase = useMemo(() => {
    const wantedIds = ['sire-p10dx-5c', 'sire-h7-guitar', 'donner-ec6773']
    const picks = wantedIds
      .map(id => distinctOffers.find(p => p.id === id))
      .filter((p): p is Product => Boolean(p))
    if (picks.length >= 3) return picks
    return distinctOffers.slice(0, 3)
  }, [distinctOffers])

  // Top 6 highest-impact spotlight deals (3 Sire + 3 Donner)
  const spotlightOffers = useMemo(() => {
    const topSireIds = ['sire-d5-4c', 'sire-p10dx-5c', 'sire-h7-guitar']
    const topDonnerIds = ['donner-ec6961', 'donner-ec6866', 'donner-ec6773']
    const sirePicks = topSireIds
      .map(id => distinctOffers.find(p => p.id === id))
      .filter((p): p is Product => Boolean(p))
    const donnerPicks = topDonnerIds
      .map(id => distinctOffers.find(p => p.id === id))
      .filter((p): p is Product => Boolean(p))
    const combined = [...sirePicks, ...donnerPicks]
    return combined.length >= 6 ? combined : distinctOffers.slice(0, 6)
  }, [distinctOffers])

  // Filtered + sorted full offers grid
  const filteredOffers = useMemo(() => {
    let list = distinctOffers
    if (brandFilter !== 'all') {
      list = list.filter(p => p.brand_id === brandFilter)
    }
    if (subCatFilter !== 'all') {
      list = list.filter(p => getProductSubCat(p) === subCatFilter)
    }
    return [...list].sort((a, b) => {
      if (sortBy === 'discount_desc') return (b.discount_percent || 0) - (a.discount_percent || 0)
      if (sortBy === 'savings_desc') return (b.savings_usd || 0) - (a.savings_usd || 0)
      if (sortBy === 'price_asc') return (a.price || 0) - (b.price || 0)
      return (b.price || 0) - (a.price || 0)
    })
  }, [distinctOffers, brandFilter, subCatFilter, sortBy])

  const maxSavings = useMemo(
    () => Math.max(450, ...distinctOffers.map(p => p.savings_usd || 0)),
    [distinctOffers]
  )
  const maxDiscount = useMemo(
    () => Math.max(29, ...distinctOffers.map(p => p.discount_percent || 0)),
    [distinctOffers]
  )

  const handleReserveProduct = (product: Product) => {
    const brandName = product.brand?.name || 'Don Bolivia'
    const label = product.sale_label ? `${brandName} ${product.sale_label}` : product.name
    const before = product.original_price ? `Antes ${formatUsd(product.original_price)} → ` : ''
    const now = product.price ? `Ahora ${formatUsd(product.price)} USD` : ''
    const pct = product.discount_percent ? ` (-${product.discount_percent}% OFF)` : ''
    openWhatsApp(
      `Hola Don Bolivia! Vi la oferta de Diciembre en su página y quiero reservar el ${label} (${before}${now}${pct}). ¿Tienen stock disponible para entrega o envío?`
    )
  }

  const faqs = [
    {
      q: '¿Hacen envíos seguros a La Paz, Santa Cruz y el resto de Bolivia?',
      a: 'Sí. Enviamos a los 9 departamentos en embalaje rígido reforzado y asegurado. En Cochabamba puedes recoger y probar tu instrumento directamente en nuestro showroom (Buenos Aires casi Tarija #1527).',
    },
    {
      q: '¿Los instrumentos vienen calibrados y con garantía?',
      a: 'Todos los bajos Sire, guitarras y equipos Donner pasan por revisión técnica y calibración profesional antes de entregarse o despacharse, con garantía oficial de distribuidor autorizado.',
    },
    {
      q: '¿Qué métodos de pago aceptan?',
      a: 'Aceptamos efectivo en USD o Bolivianos (TC 12.05 Bs/USD), transferencia bancaria y pago inmediato por QR Simple.',
    },
    {
      q: '¿Hasta cuándo están vigentes los descuentos de Sire y Donner?',
      a: 'Las promociones aplican por 21 días (hasta el 25 de diciembre de 2026) o hasta agotar el stock promocional de cada modelo (varios modelos Sire tienen solo 1 o 2 unidades disponibles).',
    },
  ]

  return (
    <div className="lp-page">
      {/* ================================================================
          01 / META ADS CONVERSION HERO — Bordeaux Lacquer & Obsidian Split
         ================================================================ */}
      <section className="lp-hero bordeaux-lacquer" aria-label="Ofertas Especiales Sire y Donner">
        <div className="db-grain-bordeaux" />
        <div className="lp-hero__glow" aria-hidden="true" />

        <div className="lp-container lp-hero__grid">
          {/* Left: Sales copy, urgency countdown & CTAs */}
          <div className="lp-hero__copy">
            <div className="lp-eyebrow-pill">
              <Sparkles size={13} aria-hidden="true" />
              <span>ESPECIAL DICIEMBRE · SIRE &amp; DONNER · HASTA EL 25/12</span>
            </div>

            <h1 className="lp-hero__title">
              El instrumento que querías todo el año.{' '}
              <span className="lp-serif-gold">Con hasta {maxDiscount}% OFF.</span>
            </h1>

            <p className="lp-hero__lead">
              <strong>{distinctOffers.length} modelos oficiales</strong> en bajos Marcus Miller,
              guitarras Larry Carlton by Sire y guitarras, pianos, pedales y baterías Donner. Ahorra
              hasta <strong>${maxSavings} USD</strong> con calibración incluida y envío asegurado a
              toda Bolivia.
            </p>

            {/* Rolling 48H Urgency Countdown (auto-resets every 48h until Dec 25, 2026) */}
            <div className="lp-countdown" role="timer" aria-label="Descuento por tiempo limitado">
              <div className="lp-countdown__label">
                <Clock size={14} aria-hidden="true" />
                <span>
                  {countdown.ended ? 'Promoción finalizada' : 'Descuento por tiempo limitado'}
                </span>
              </div>
              <div className="lp-countdown__boxes">
                <div className="lp-countdown__box">
                  <strong>{String(countdown.hours).padStart(2, '0')}</strong>
                  <span>Hrs</span>
                </div>
                <span className="lp-countdown__sep">:</span>
                <div className="lp-countdown__box">
                  <strong>{String(countdown.mins).padStart(2, '0')}</strong>
                  <span>Min</span>
                </div>
                <span className="lp-countdown__sep">:</span>
                <div className="lp-countdown__box">
                  <strong>{String(countdown.secs).padStart(2, '0')}</strong>
                  <span>Seg</span>
                </div>
              </div>
            </div>

            {/* Dual High-Contrast CTAs */}
            <div className="lp-hero__actions">
              <button
                type="button"
                onClick={() =>
                  openWhatsApp(
                    'Hola Don Bolivia! Vengo desde la página de ofertas de Diciembre (Sire & Donner hasta 29% OFF). Quiero consultar disponibilidad y reservar mi instrumento.'
                  )
                }
                className="lp-btn lp-btn--whatsapp"
                id="lp-hero-whatsapp-cta"
              >
                <MessageCircle size={18} aria-hidden="true" />
                <span>Reservar por WhatsApp</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>

              <a href="#todas-las-ofertas" className="lp-btn lp-btn--gold-outline">
                <span>Ver las {distinctOffers.length} ofertas</span>
                <ArrowDown size={15} aria-hidden="true" />
              </a>
            </div>

            <div className="lp-hero__sublinks">
              <Link href="/catalogo?descuentos=1" className="lp-hero__text-link">
                Abrir ofertas en catálogo →
              </Link>
              <span aria-hidden="true">·</span>
              <Link href="/catalogo" className="lp-hero__text-link">
                Ver los {publishedProducts.length} productos de la tienda →
              </Link>
            </div>
          </div>

          {/* Right: Visual Flagship Deals Showcase */}
          <div className="lp-hero__showcase" aria-label="Ofertas destacadas">
            {heroShowcase.map((product, idx) => {
              const title = product.sale_label
                ? `${product.brand?.name || ''} ${product.sale_label}`.trim()
                : product.name
              return (
                <article
                  key={product.id}
                  className={`lp-hero-deal ${idx === 0 ? 'lp-hero-deal--featured' : ''}`}
                >
                  <div className="lp-hero-deal__badges">
                    <span className="lp-badge-pct">-{product.discount_percent}% OFF</span>
                    {product.savings_usd ? (
                      <span className="lp-badge-save">
                        Ahorras {formatUsd(product.savings_usd)}
                      </span>
                    ) : null}
                  </div>

                  <Link href={`/producto/${product.slug}`} className="lp-hero-deal__media">
                    <OfferCardMedia product={product} eager />
                  </Link>

                  <div className="lp-hero-deal__info">
                    <span className="lp-hero-deal__brand">{product.brand?.name}</span>
                    <Link href={`/producto/${product.slug}`} className="lp-hero-deal__name">
                      {title}
                    </Link>
                    <div className="lp-hero-deal__prices">
                      {product.original_price && (
                        <span className="lp-price-old">{formatUsd(product.original_price)}</span>
                      )}
                      <span className="lp-price-now">
                        {formatUsd(product.price)} <small>USD</small>
                      </span>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* ================================================================
          02 / TRUST & VALUE STRIP
         ================================================================ */}
      <section className="lp-trust-strip" aria-label="Beneficios Don Bolivia">
        <div className="lp-container lp-trust-strip__grid">
          <div className="lp-trust-item">
            <Tag size={18} className="lp-trust-item__icon" />
            <div>
              <strong>{distinctOffers.length} modelos rebajados</strong>
              <span>{sireOffers.length} Sire + {donnerOffers.length} Donner oficiales</span>
            </div>
          </div>
          <div className="lp-trust-item">
            <Sliders size={18} className="lp-trust-item__icon" />
            <div>
              <strong>Calibración profesional</strong>
              <span>Revisado antes de entregar o enviar</span>
            </div>
          </div>
          <div className="lp-trust-item">
            <Truck size={18} className="lp-trust-item__icon" />
            <div>
              <strong>Envío asegurado nacional</strong>
              <span>La Paz, Santa Cruz, Cbba y todo el país</span>
            </div>
          </div>
          <div className="lp-trust-item">
            <ShieldCheck size={18} className="lp-trust-item__icon" />
            <div>
              <strong>Pago fácil y directo</strong>
              <span>QR Simple, transferencia o efectivo</span>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          03 / TOP 6 SPOTLIGHT DEALS — Immediate Concrete Offers
         ================================================================ */}
      <section className="lp-section lp-section--bone" aria-label="Las 6 ofertas más buscadas">
        <div className="lp-container">
          <div className="lp-section-head">
            <div>
              <span className="lp-eyebrow">SELECCIÓN ESTRELLA · MAYOR AHORRO</span>
              <h2 className="lp-heading">
                Las 6 ofertas que <span className="lp-serif-bordeaux">más rápido vuelan.</span>
              </h2>
            </div>
            <p className="lp-section-lead">
              Stock limitado en cada acabado. Toca <strong>Reservar por WhatsApp</strong> para
              separar el tuyo hoy mismo con precio congelado de diciembre.
            </p>
          </div>

          <div className="lp-spotlight-grid">
            {spotlightOffers.map(product => {
              const title = product.sale_label
                ? `${product.brand?.name || ''} ${product.sale_label}`.trim()
                : product.name
              const bsPrice =
                product.price_bs ?? (product.price ? product.price * EXCHANGE_RATE_BS : undefined)

              return (
                <article key={product.id} className="lp-card lp-card--spotlight">
                  <div className="lp-card__top-badges">
                    <span className="lp-badge-pct">-{product.discount_percent}% OFF</span>
                    {product.promo_units ? (
                      <span className="lp-badge-stock">
                        {product.promo_units === 1
                          ? '¡Última 1 ud.!'
                          : `Solo ${product.promo_units} uds.`}
                      </span>
                    ) : (
                      <span className="lp-badge-stock">Hasta 25/12</span>
                    )}
                  </div>

                  <Link href={`/producto/${product.slug}`} className="lp-card__media">
                    <OfferCardMedia product={product} />
                  </Link>

                  <div className="lp-card__body">
                    <div className="lp-card__meta-row">
                      <span className="lp-card__brand">{product.brand?.name}</span>
                      {product.savings_usd ? (
                        <span className="lp-card__savings">
                          Ahorras {formatUsd(product.savings_usd)} USD
                        </span>
                      ) : null}
                    </div>

                    <Link href={`/producto/${product.slug}`} className="lp-card__title">
                      {title}
                    </Link>

                    <div className="lp-card__pricing">
                      <div className="lp-card__price-main">
                        {product.original_price && (
                          <span className="lp-price-old lp-price-old--light">
                            {formatUsd(product.original_price)}
                          </span>
                        )}
                        <span className="lp-price-now lp-price-now--dark">
                          {formatUsd(product.price)} <small>USD</small>
                        </span>
                      </div>
                      {bsPrice && <span className="lp-price-bs">{formatBs(bsPrice)} aprox.</span>}
                    </div>

                    <div className="lp-card__actions">
                      <button
                        type="button"
                        onClick={() => handleReserveProduct(product)}
                        className="lp-card__btn-wa"
                      >
                        <MessageCircle size={15} />
                        <span>Reservar por WhatsApp</span>
                      </button>
                      <Link href={`/producto/${product.slug}`} className="lp-card__btn-detail">
                        Ver ficha
                      </Link>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* ================================================================
          04 / INTERACTIVE FULL OFFERS CATALOG — ALL SIRE & DONNER DEALS
         ================================================================ */}
      <section
        id="todas-las-ofertas"
        className="lp-section lp-section--white"
        aria-label="Todas las ofertas Sire y Donner"
      >
        <div className="lp-container">
          <div className="lp-section-head lp-section-head--center">
            <span className="lp-eyebrow">CATÁLOGO PROMOCIONAL COMPLETO</span>
            <h2 className="lp-heading">
              Todas las ofertas <span className="lp-serif-bordeaux">Sire &amp; Donner.</span>
            </h2>
            <p className="lp-section-lead">
              Filtra por marca, categoría o mayor descuento. Cada oferta muestra el precio anterior,
              el precio rebajado y tu ahorro exacto en dólares y bolivianos.
            </p>
          </div>

          {/* Brand Tabs */}
          <div className="lp-brand-tabs" role="tablist" aria-label="Filtrar ofertas por marca">
            <button
              type="button"
              role="tab"
              aria-selected={brandFilter === 'all'}
              onClick={() => setBrandFilter('all')}
              className={`lp-brand-tab ${brandFilter === 'all' ? 'lp-brand-tab--active' : ''}`}
            >
              <span>Todas las ofertas</span>
              <span className="lp-brand-tab__count">{distinctOffers.length}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={brandFilter === 'brand-sire'}
              onClick={() => setBrandFilter('brand-sire')}
              className={`lp-brand-tab ${brandFilter === 'brand-sire' ? 'lp-brand-tab--active' : ''}`}
            >
              <span>Sire · Bajos &amp; Guitarras</span>
              <span className="lp-brand-tab__count">{sireOffers.length}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={brandFilter === 'brand-donner'}
              onClick={() => setBrandFilter('brand-donner')}
              className={`lp-brand-tab ${brandFilter === 'brand-donner' ? 'lp-brand-tab--active' : ''}`}
            >
              <span>Donner · Especial Diciembre</span>
              <span className="lp-brand-tab__count">{donnerOffers.length}</span>
            </button>
          </div>

          {/* Category Pills + Sort */}
          <div className="lp-filter-bar">
            <div className="lp-cat-pills" role="group" aria-label="Filtrar por tipo de instrumento">
              {[
                { key: 'all', label: 'Todos' },
                { key: 'bajos', label: 'Bajos' },
                { key: 'guitarras', label: 'Guitarras' },
                { key: 'teclados', label: 'Pianos & Teclados' },
                { key: 'efectos', label: 'Pedales & In-Ear' },
                { key: 'baterias', label: 'Baterías' },
              ].map(cat => (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setSubCatFilter(cat.key as SubCatFilter)}
                  className={`lp-cat-pill ${subCatFilter === cat.key ? 'lp-cat-pill--active' : ''}`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="lp-sort-wrap">
              <label htmlFor="lp-sort-select" className="lp-sort-label">
                Ordenar:
              </label>
              <select
                id="lp-sort-select"
                value={sortBy}
                onChange={e => setSortBy(e.target.value as SortOption)}
                className="lp-sort-select"
              >
                <option value="discount_desc">Mayor % descuento</option>
                <option value="savings_desc">Mayor ahorro en USD</option>
                <option value="price_asc">Precio: menor a mayor</option>
                <option value="price_desc">Precio: mayor a menor</option>
              </select>
            </div>
          </div>

          {/* Offers Grid */}
          {filteredOffers.length === 0 ? (
            <div className="lp-empty">
              <p>No hay ofertas en esta combinación de filtros.</p>
              <button
                type="button"
                onClick={() => {
                  setBrandFilter('all')
                  setSubCatFilter('all')
                }}
                className="lp-btn lp-btn--dark"
              >
                Ver todas las ofertas ({distinctOffers.length})
              </button>
            </div>
          ) : (
            <div className="lp-offers-grid">
              {filteredOffers.map(product => {
                const title = product.sale_label
                  ? `${product.brand?.name || ''} ${product.sale_label}`.trim()
                  : product.name
                const bsPrice =
                  product.price_bs ?? (product.price ? product.price * EXCHANGE_RATE_BS : undefined)

                return (
                  <article key={product.id} className="lp-card">
                    <div className="lp-card__top-badges">
                      <span className="lp-badge-pct">-{product.discount_percent}% OFF</span>
                      {product.promo_units ? (
                        <span className="lp-badge-stock">
                          {product.promo_units === 1 ? 'Última 1 ud.' : `${product.promo_units} uds.`}
                        </span>
                      ) : null}
                    </div>

                    <Link href={`/producto/${product.slug}`} className="lp-card__media">
                      <OfferCardMedia product={product} />
                    </Link>

                    <div className="lp-card__body">
                      <div className="lp-card__meta-row">
                        <span className="lp-card__brand">{product.brand?.name}</span>
                        {product.savings_usd ? (
                          <span className="lp-card__savings">
                            -{formatUsd(product.savings_usd)}
                          </span>
                        ) : null}
                      </div>

                      <Link href={`/producto/${product.slug}`} className="lp-card__title">
                        {title}
                      </Link>

                      <div className="lp-card__pricing">
                        <div className="lp-card__price-main">
                          {product.original_price && (
                            <span className="lp-price-old lp-price-old--light">
                              {formatUsd(product.original_price)}
                            </span>
                          )}
                          <span className="lp-price-now lp-price-now--dark">
                            {formatUsd(product.price)} <small>USD</small>
                          </span>
                        </div>
                        {bsPrice && <span className="lp-price-bs">{formatBs(bsPrice)}</span>}
                      </div>

                      <div className="lp-card__actions">
                        <button
                          type="button"
                          onClick={() => handleReserveProduct(product)}
                          className="lp-card__btn-wa"
                        >
                          <MessageCircle size={14} />
                          <span>Reservar</span>
                        </button>
                        <Link href={`/producto/${product.slug}`} className="lp-card__btn-detail">
                          Detalles
                        </Link>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          )}

          {/* Strong Mid-Page CTAs to All Offers & Full Catalog */}
          <div className="lp-catalog-bridge">
            <Link href="/catalogo?descuentos=1" className="lp-btn lp-btn--bordeaux">
              <Sparkles size={15} />
              <span>Ver todas las ofertas en el Catálogo</span>
              <ArrowUpRight size={15} />
            </Link>
            <Link href="/catalogo" className="lp-btn lp-btn--outline-dark">
              <span>Explorar los {publishedProducts.length} productos del catálogo completo</span>
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* ================================================================
          05 / ASSISTED SALE CONCIERGE — High-Converting Meta Ads Block
         ================================================================ */}
      <section className="lp-concierge" aria-label="Asesoría rápida por WhatsApp">
        <div className="lp-container lp-concierge__box">
          <div className="lp-concierge__copy">
            <span className="lp-eyebrow lp-eyebrow--gold">ASESORÍA 1 A 1 EN 2 MINUTOS</span>
            <h2 className="lp-concierge__title">
              ¿No sabes cuál modelo va mejor con tu estilo?{' '}
              <span className="lp-serif-gold">Te recomendamos al instante.</span>
            </h2>
            <p className="lp-concierge__desc">
              Elige lo que estás buscando y te atendemos directo por WhatsApp con fotos reales del
              stock disponible, precio en USD o Bs y envío a tu ciudad.
            </p>
          </div>

          <div className="lp-concierge__chips">
            {[
              {
                label: 'Busco un Bajo Sire (4 o 5 cuerdas)',
                msg: 'Hola Don Bolivia! Vengo de las ofertas de Diciembre y busco recomendación para un Bajo Marcus Miller by Sire con descuento.',
              },
              {
                label: 'Busco una Guitarra (Sire o Donner HUSH/DST)',
                msg: 'Hola Don Bolivia! Vengo de las ofertas de Diciembre y busco recomendación para una guitarra eléctrica o de viaje Sire / Donner.',
              },
              {
                label: 'Busco un Piano Digital o Teclado MIDI',
                msg: 'Hola Don Bolivia! Vengo de las ofertas de Diciembre y quiero cotizar un piano digital o teclado Donner en promoción.',
              },
              {
                label: 'Busco Pedalera, Monitor In-Ear o Batería',
                msg: 'Hola Don Bolivia! Vengo de las ofertas de Diciembre y quiero cotizar pedales Arena/PocketX, monitores EM1/EM2 o baterías Donner.',
              },
            ].map(item => (
              <button
                key={item.label}
                type="button"
                onClick={() => openWhatsApp(item.msg)}
                className="lp-concierge-chip"
              >
                <span>{item.label}</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          06 / SHOWROOM PROOF + OBJECTION-HANDLING FAQ
         ================================================================ */}
      <section className="lp-section lp-section--bone" aria-label="Preguntas frecuentes y showroom">
        <div className="lp-container lp-proof-grid">
          <div className="lp-proof-card">
            <span className="lp-eyebrow">COMPRA CON RESPALDO REAL</span>
            <h2 className="lp-heading lp-heading--sm">
              Showroom físico en Cochabamba.{' '}
              <span className="lp-serif-bordeaux">Envíos a toda Bolivia.</span>
            </h2>
            <p className="lp-proof-card__text">
              No somos un catálogo fantasma. Cada instrumento está físicamente respaldado por
              nuestro equipo técnico para que recibas tu bajo, guitarra, piano o batería listo para
              tocar desde el primer minuto.
            </p>

            <ul className="lp-check-list">
              <li>
                <Check size={16} />
                <span>Distribuidor oficial de Sire, Donner y Magma en Bolivia</span>
              </li>
              <li>
                <Check size={16} />
                <span>Prueba presencial en Buenos Aires casi Tarija #1527 (Lun–Sáb 09:30–19:30)</span>
              </li>
              <li>
                <Check size={16} />
                <span>Envíos asegurados en caja rígida a La Paz, Santa Cruz, Sucre, Tarija, Oruro y todo el país</span>
              </li>
              <li>
                <Check size={16} />
                <span>Reserva inmediata con transferencia, QR Simple o efectivo</span>
              </li>
            </ul>

            <div className="lp-proof-card__loc">
              <MapPin size={16} />
              <span>Buenos Aires casi Tarija #1527 · Cochabamba, Bolivia</span>
            </div>
          </div>

          <div className="lp-faq">
            <span className="lp-eyebrow">PREGUNTAS FRECUENTES</span>
            <h3 className="lp-faq__heading">Resuelve tus dudas antes de reservar</h3>
            <div className="lp-faq__list">
              {faqs.map((item, idx) => {
                const isOpen = openFaq === idx
                return (
                  <div key={item.q} className={`lp-faq__item ${isOpen ? 'lp-faq__item--open' : ''}`}>
                    <button
                      type="button"
                      className="lp-faq__trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                    >
                      <span>{item.q}</span>
                      <ChevronDown size={17} className="lp-faq__chev" />
                    </button>
                    {isOpen && <p className="lp-faq__answer">{item.a}</p>}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          07 / FINAL CONVERSION CLOSE — Bordeaux Lacquer Banner
         ================================================================ */}
      <section className="lp-final-cta bordeaux-lacquer" aria-label="Llamado final a la acción">
        <div className="db-grain-bordeaux" />
        <div className="lp-container lp-final-cta__inner">
          <span className="lp-eyebrow-pill">ÚLTIMAS UNIDADES · PROMO HASTA EL 25/12/2026</span>
          <h2 className="lp-final-cta__title">
            Asegura tu descuento hoy.{' '}
            <span className="lp-serif-gold">Antes que se agote el stock.</span>
          </h2>
          <p className="lp-final-cta__desc">
            Escríbenos ahora por WhatsApp para separar tu Sire o Donner con precio promocional, o
            explora el catálogo completo con los {publishedProducts.length} instrumentos disponibles.
          </p>

          <div className="lp-final-cta__buttons">
            <button
              type="button"
              onClick={() =>
                openWhatsApp(
                  'Hola Don Bolivia! Quiero aprovechar las ofertas de Diciembre en Sire y Donner antes que se acabe el stock. ¿Qué modelos tienen para entrega inmediata?'
                )
              }
              className="lp-btn lp-btn--whatsapp lp-btn--lg"
              id="lp-final-whatsapp-cta"
            >
              <MessageCircle size={18} />
              <span>Reservar ahora por WhatsApp</span>
              <ArrowUpRight size={16} />
            </button>
            <Link href="/catalogo?descuentos=1" className="lp-btn lp-btn--gold-outline lp-btn--lg">
              <span>Ver todas las ofertas</span>
              <ArrowUpRight size={15} />
            </Link>
            <Link href="/catalogo" className="lp-btn lp-btn--ghost-light lp-btn--lg">
              <span>Ver todo el catálogo ({publishedProducts.length})</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ================================================================
          STICKY MOBILE CONVERSION BAR (Optimized for Meta Mobile Traffic)
         ================================================================ */}
      <div
        className={`lp-sticky-bar ${showStickyBar ? 'lp-sticky-bar--visible' : ''}`}
        role="region"
        aria-label="Acción rápida de reserva"
      >
        <div className="lp-sticky-bar__info">
          <strong>Hasta {maxDiscount}% OFF</strong>
          <span>Sire &amp; Donner · Hasta 25/12</span>
        </div>
        <div className="lp-sticky-bar__actions">
          <a href="#todas-las-ofertas" className="lp-sticky-bar__ofertas">
            Ofertas
          </a>
          <button
            type="button"
            onClick={() =>
              openWhatsApp(
                'Hola Don Bolivia! Quiero aprovechar las ofertas de Diciembre en Sire y Donner. ¿Me ayudan a reservar?'
              )
            }
            className="lp-sticky-bar__wa"
          >
            <MessageCircle size={15} />
            <span>WhatsApp</span>
          </button>
        </div>
      </div>
    </div>
  )
}
