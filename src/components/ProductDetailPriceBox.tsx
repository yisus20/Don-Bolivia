'use client'

import React, { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import type { Product } from '@/types'
import { getMergedProductById, hydrateCatalogFromServer } from '@/lib/admin-storage'
import { buildWhatsAppLink } from '@/lib/whatsapp'

interface ProductDetailPriceBoxProps {
  initialProduct: Product
  siteUrl: string
}

export function ProductDetailPriceBox({ initialProduct, siteUrl }: ProductDetailPriceBoxProps) {
  const [product, setProduct] = useState<Product>(initialProduct)

  useEffect(() => {
    const sync = () => {
      setProduct(getMergedProductById(initialProduct.id, initialProduct))
    }
    sync()
    hydrateCatalogFromServer().then(sync)
    window.addEventListener('storage', sync)
    window.addEventListener('don-bolivia-catalog-updated', sync)
    return () => {
      window.removeEventListener('storage', sync)
      window.removeEventListener('don-bolivia-catalog-updated', sync)
    }
  }, [initialProduct])

  const waLink = buildWhatsAppLink(product, siteUrl)

  return (
    <div className="lux-product-consult bordeaux-lacquer">
      <div className="db-grain-bordeaux" />
      <div className="lux-product-consult__inner">
        <div>
          <span className="lux-curated-card__tag lux-curated-card__tag--light">
            {product.on_sale && product.discount_percent
              ? `✦ OFERTA ESPECIAL · -${product.discount_percent}% OFF`
              : 'DISPONIBILIDAD & COTIZACIÓN'}
          </span>
          {product.price ? (
            <div className="lux-product-consult__price">
              {product.on_sale && product.original_price ? (
                <div
                  style={{
                    fontSize: '0.95rem',
                    color: 'rgba(250, 248, 245, 0.65)',
                    textDecoration: 'line-through',
                    marginBottom: '0.15rem',
                  }}
                >
                  Antes: ${product.original_price.toLocaleString('es-BO', { minimumFractionDigits: 2 })} USD
                </div>
              ) : null}
              ${product.price.toLocaleString('es-BO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}{' '}
              <span>{product.currency}</span>
              {product.on_sale && product.savings_usd ? (
                <div style={{ fontSize: '0.92rem', color: '#F6D98B', fontWeight: 600, marginTop: '0.2rem' }}>
                  Ahorras ${product.savings_usd.toLocaleString('es-BO')} USD
                  {product.promo_units
                    ? ` · ${product.promo_units === 1 ? 'Última unidad en oferta' : `${product.promo_units} unidades en oferta`}`
                    : ''}
                </div>
              ) : null}
              {product.price_bs && (
                <div style={{ fontSize: '1.05rem', color: 'rgba(250, 248, 245, 0.85)', marginTop: '0.25rem' }}>
                  Bs {product.price_bs.toLocaleString('es-BO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} (TC 12.05)
                </div>
              )}
            </div>
          ) : (
            <div className="lux-product-consult__price">Stock bajo consulta directa</div>
          )}
          <p className="lux-product-consult__note">
            Atención personalizada en Cochabamba y envíos asegurados a toda Bolivia.
          </p>
        </div>

        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="lux-btn-cream-sm"
          id="product-whatsapp-cta"
        >
          <span>Consultar este modelo por WhatsApp</span>
          <ArrowUpRight size={16} />
        </a>
      </div>
    </div>
  )
}
