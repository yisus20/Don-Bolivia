'use client'

import React, { useEffect, useState, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import type { Product } from '@/types'
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { useStoreInteractive } from '@/components/StoreInteractiveProvider'
import {
  getStoredProductGallery,
  hydrateCatalogFromServer,
  ADMIN_IMAGE_STORAGE_KEY,
} from '@/lib/admin-storage'

interface ProductCardProps {
  product: Product
  showWhatsApp?: boolean
}

export { ADMIN_IMAGE_STORAGE_KEY }

export function getStoredProductImage(productId: string): string | undefined {
  const gallery = getStoredProductGallery(productId)
  return gallery?.[0]
}

export function ProductCard({ product, showWhatsApp = false }: ProductCardProps) {
  const { openWhatsApp } = useStoreInteractive()
  const [storedGallery, setStoredGallery] = useState<string[] | undefined>(undefined)
  const [slideIdx, setSlideIdx] = useState(0)
  const trackRef = useRef<HTMLDivElement | null>(null)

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

  const imageUrls =
    storedGallery !== undefined
      ? storedGallery
      : product.images && product.images.length > 0
        ? product.images.map(img => img.url).filter(Boolean)
        : product.primary_image_url
          ? [product.primary_image_url]
          : []

  const hasImage = imageUrls.length > 0
  const hasMultiple = imageUrls.length > 1
  const isDarkPlaceholder = product.order % 2 === 0

  const goToCardSlide = (e: React.MouseEvent, nextIdx: number) => {
    e.preventDefault()
    e.stopPropagation()
    const el = trackRef.current
    if (!el || imageUrls.length === 0) return
    const wrapped = ((nextIdx % imageUrls.length) + imageUrls.length) % imageUrls.length
    setSlideIdx(wrapped)
    el.scrollTo({ left: wrapped * el.clientWidth, behavior: 'smooth' })
  }

  const handleCardTrackScroll = () => {
    const el = trackRef.current
    if (!el || el.clientWidth === 0) return
    const idx = Math.round(el.scrollLeft / el.clientWidth)
    if (idx !== slideIdx && idx >= 0 && idx < imageUrls.length) {
      setSlideIdx(idx)
    }
  }

  const handleWhatsAppClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    const brandName = product.brand?.name || 'Don Bolivia'
    const priceStr =
      product.on_sale && product.original_price && product.price
        ? ` (Oferta: Antes $${product.original_price.toLocaleString('es-BO')} → Ahora $${product.price.toLocaleString('es-BO')} USD, -${product.discount_percent}% OFF)`
        : product.price
          ? ` ($${product.price.toLocaleString('es-BO', { minimumFractionDigits: 2 })} USD / Bs ${(product.price_bs ?? product.price * 12.05).toLocaleString('es-BO', { minimumFractionDigits: 2 })})`
          : ''
    openWhatsApp(
      `Hola Don Bolivia! Estoy interesado en el ${product.name} de ${brandName}${priceStr}. ¿Tienen existencias disponibles?`
    )
  }

  return (
    <article className="lux-catalog-card" aria-label={`Producto: ${product.name}`}>
      <div
        className={`lux-catalog-card__box ${
          !hasImage
            ? isDarkPlaceholder
              ? 'lux-catalog-card__box--mono-dark'
              : 'lux-catalog-card__box--mono-light'
            : ''
        }`}
      >
        {hasMultiple ? (
          <>
            <div
              ref={trackRef}
              className="lux-card-carousel-track"
              onScroll={handleCardTrackScroll}
            >
              {imageUrls.map((url, idx) => (
                <Link
                  key={`${url.slice(0, 24)}-${idx}`}
                  href={`/producto/${product.slug}`}
                  className="lux-card-carousel-slide"
                  aria-label={`${product.name} — foto ${idx + 1} de ${imageUrls.length}`}
                >
                  <Image
                    src={url}
                    alt={`${product.name} — vista ${idx + 1}`}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="lux-catalog-card__img"
                    loading="lazy"
                  />
                </Link>
              ))}
            </div>

            <button
              type="button"
              onClick={e => goToCardSlide(e, slideIdx - 1)}
              className="lux-card-carousel-nav lux-card-carousel-nav--prev"
              aria-label="Foto anterior"
            >
              <ChevronLeft size={15} />
            </button>
            <button
              type="button"
              onClick={e => goToCardSlide(e, slideIdx + 1)}
              className="lux-card-carousel-nav lux-card-carousel-nav--next"
              aria-label="Foto siguiente"
            >
              <ChevronRight size={15} />
            </button>

            <div className="lux-card-carousel-dots" aria-hidden="true">
              {imageUrls.map((_, idx) => (
                <span
                  key={idx}
                  className={`lux-card-carousel-dot ${
                    idx === slideIdx ? 'lux-card-carousel-dot--active' : ''
                  }`}
                />
              ))}
            </div>
          </>
        ) : (
          <Link
            href={`/producto/${product.slug}`}
            className="lux-card-single-link"
            tabIndex={-1}
            aria-hidden="true"
          >
            {hasImage && imageUrls[0] ? (
              <Image
                src={imageUrls[0]}
                alt={product.images?.[0]?.alt_text || product.name}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="lux-catalog-card__img"
                loading="lazy"
              />
            ) : (
              <div className="lux-mono-placeholder">
                <span className="lux-mono-placeholder__brand">
                  {product.brand?.name || 'DON BOLIVIA'}
                </span>
                <span className="lux-mono-placeholder__model">
                  {product.model || product.name}
                </span>
                <span className="lux-mono-placeholder__cat">
                  {product.category?.name || 'Instrumento'}
                </span>
              </div>
            )}
          </Link>
        )}

        {product.on_sale && product.discount_percent ? (
          <div className="lux-sale-badges">
            <span className="lux-sale-badge-pct">-{product.discount_percent}% OFF</span>
            {product.promo_units ? (
              <span className="lux-sale-badge-units">
                {product.promo_units === 1 ? 'Última 1 ud.' : `${product.promo_units} uds.`}
              </span>
            ) : null}
          </div>
        ) : product.featured ? (
          <span className="lux-catalog-card__badge">Selección</span>
        ) : null}
      </div>

      <div className="lux-catalog-card__body">
        <div className="lux-catalog-card__top">
          <span className="lux-catalog-card__brand">
            {product.brand?.name || 'Don Bolivia'}
          </span>
          {product.model && (
            <span className="lux-catalog-card__model">{product.model}</span>
          )}
        </div>

        <Link href={`/producto/${product.slug}`} className="lux-catalog-card__title-link">
          <h3 className="lux-catalog-card__title">{product.name}</h3>
        </Link>

        {product.description_short && (
          <p className="lux-catalog-card__desc">{product.description_short}</p>
        )}

        <div className="lux-catalog-card__footer">
          <div className="lux-catalog-card__price">
            {product.price ? (
              <div className="lux-catalog-card__price-stack">
                {product.on_sale && product.original_price ? (
                  <div className="lux-catalog-card__old-price-row">
                    <span className="lux-sale-price-old">
                      Antes ${product.original_price.toLocaleString('es-BO')} USD
                    </span>
                    {product.savings_usd ? (
                      <span className="lux-catalog-card__savings">
                        Ahorras ${product.savings_usd.toLocaleString('es-BO')}
                      </span>
                    ) : null}
                  </div>
                ) : null}
                <div>
                  <span
                    className={`lux-catalog-card__price-num ${
                      product.on_sale ? 'lux-catalog-card__price-num--sale' : ''
                    }`}
                  >
                    ${product.price.toLocaleString('es-BO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                  <span className="lux-catalog-card__price-cur">USD</span>
                </div>
                {product.price_bs && (
                  <span className="lux-catalog-card__price-bs">
                    Bs {product.price_bs.toLocaleString('es-BO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                )}
              </div>
            ) : (
              <span className="lux-catalog-card__consult">Consultar stock</span>
            )}
          </div>

          {showWhatsApp && (
            <button
              type="button"
              onClick={handleWhatsAppClick}
              aria-label={`Consultar por WhatsApp: ${product.name}`}
              className="lux-catalog-card__wa"
              title="Consultar por WhatsApp"
            >
              <span>Consultar</span>
              <ArrowUpRight size={13} />
            </button>
          )}
        </div>
      </div>
    </article>
  )
}
