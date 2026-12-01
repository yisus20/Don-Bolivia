'use client'

import React, { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { AdminSidebar } from '@/components/AdminSidebar'
import { STATIC_CATEGORIES, STATIC_BRANDS, EXCHANGE_RATE_BS } from '@/lib/data'
import {
  saveNewCustomProduct,
  compressImageFileToWebp,
  uploadProductImageToServer,
} from '@/lib/admin-storage'
import type { Product, ProductSpec, AvailabilityStatus, ProductStatus } from '@/types'
import { Upload, Plus, Trash2, Image as ImageIcon, ChevronLeft, ChevronRight } from 'lucide-react'

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export default function NuevoProductoPage() {
  const router = useRouter()
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const [name, setName] = useState('')
  const [slug, setSlug] = useState('')
  const [model, setModel] = useState('')
  const [brandId, setBrandId] = useState('brand-sire')
  const [categoryId, setCategoryId] = useState('cat-bajos')
  const [subcategory, setSubcategory] = useState('')
  const [descriptionShort, setDescriptionShort] = useState('')
  const [descriptionLong, setDescriptionLong] = useState('')
  const [priceUsd, setPriceUsd] = useState('')
  const [priceBs, setPriceBs] = useState('')
  const [onSale, setOnSale] = useState(false)
  const [originalUsd, setOriginalUsd] = useState('')
  const [discountPct, setDiscountPct] = useState('')
  const [promoUnits, setPromoUnits] = useState('')
  const [availability, setAvailability] = useState<AvailabilityStatus>('available')
  const [status, setStatus] = useState<ProductStatus>('published')
  const [featured, setFeatured] = useState(false)
  const [gallery, setGallery] = useState<string[]>([])
  const [urlInput, setUrlInput] = useState('')
  const [uploadingPhotos, setUploadingPhotos] = useState(false)
  const [notes, setNotes] = useState('')
  const [specs, setSpecs] = useState<ProductSpec[]>([
    { key: 'Marca', value: '' },
    { key: 'Modelo', value: '' },
    { key: 'Acabado / Color', value: '' },
  ])

  const handlePriceUsdChange = (val: string) => {
    setPriceUsd(val)
    const num = parseFloat(val)
    if (!Number.isNaN(num) && num >= 0) {
      setPriceBs((num * EXCHANGE_RATE_BS).toFixed(2))
      if (onSale) {
        const orig = parseFloat(originalUsd)
        if (!Number.isNaN(orig) && orig > num) {
          setDiscountPct(String(Math.round(((orig - num) / orig) * 100)))
        }
      }
    } else {
      setPriceBs('')
    }
  }

  const handleOriginalUsdChange = (val: string) => {
    setOriginalUsd(val)
    const orig = parseFloat(val)
    const pct = parseFloat(discountPct)
    if (!Number.isNaN(orig) && orig > 0 && !Number.isNaN(pct) && pct > 0 && pct < 100) {
      const discounted = Number((orig * (1 - pct / 100)).toFixed(2))
      setPriceUsd(String(discounted))
      setPriceBs((discounted * EXCHANGE_RATE_BS).toFixed(2))
    }
  }

  const handleDiscountPctChange = (val: string) => {
    setDiscountPct(val)
    const pct = parseFloat(val)
    const orig = parseFloat(originalUsd)
    if (!Number.isNaN(pct) && pct >= 0 && pct < 100 && !Number.isNaN(orig) && orig > 0) {
      const discounted = Number((orig * (1 - pct / 100)).toFixed(2))
      setPriceUsd(String(discounted))
      setPriceBs((discounted * EXCHANGE_RATE_BS).toFixed(2))
    }
  }

  const handleFilesUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    if (files.length === 0) return
    setUploadingPhotos(true)
    try {
      const uploaded: string[] = []
      const baseSlug = slug.trim() ? slugify(slug) : name.trim() ? slugify(name) : 'nuevo-producto'
      for (const file of files) {
        const webpDataUrl = await compressImageFileToWebp(file, 960, 0.82)
        const up = await uploadProductImageToServer(webpDataUrl, baseSlug)
        if (!up.ok || !up.url) {
          alert(up.error || 'No se pudo subir la imagen al servidor.')
          break
        }
        uploaded.push(up.url)
      }
      if (uploaded.length > 0) {
        setGallery(prev => [...prev, ...uploaded])
      }
    } finally {
      setUploadingPhotos(false)
      e.target.value = ''
    }
  }

  const handleAddUrl = () => {
    const u = urlInput.trim()
    if (!u) return
    setGallery(prev => [...prev, u])
    setUrlInput('')
  }

  const movePhoto = (idx: number, dir: -1 | 1) => {
    setGallery(prev => {
      const next = idx + dir
      if (next < 0 || next >= prev.length) return prev
      const copy = [...prev]
      const [item] = copy.splice(idx, 1)
      copy.splice(next, 0, item)
      return copy
    })
  }

  const handleSpecChange = (idx: number, field: 'key' | 'value', val: string) => {
    setSpecs(prev => prev.map((s, i) => (i === idx ? { ...s, [field]: val } : s)))
  }

  const handleAddSpecRow = () => {
    setSpecs(prev => [...prev, { key: '', value: '' }])
  }

  const handleRemoveSpecRow = (idx: number) => {
    setSpecs(prev => prev.filter((_, i) => i !== idx))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return

    const finalSlug = slug.trim() ? slugify(slug) : `${slugify(name)}-${Date.now().toString().slice(-4)}`
    const id = `custom-${finalSlug}`
    const brand = STATIC_BRANDS.find(b => b.id === brandId)
    const category = STATIC_CATEGORIES.find(c => c.id === categoryId)
    const parsedUsd = priceUsd ? parseFloat(priceUsd) : undefined
    const parsedBs = priceBs ? parseFloat(priceBs) : parsedUsd ? Number((parsedUsd * EXCHANGE_RATE_BS).toFixed(2)) : undefined
    const parsedOrig = originalUsd ? parseFloat(originalUsd) : undefined
    const parsedUnits = promoUnits ? parseInt(promoUnits, 10) : undefined
    const finalGallery = urlInput.trim() ? [...gallery, urlInput.trim()] : gallery
    const validSpecs = specs.filter(s => s.key.trim() && s.value.trim())

    const hasValidSale = Boolean(onSale && parsedUsd !== undefined && parsedOrig && parsedOrig > parsedUsd)
    const savings = hasValidSale && parsedOrig && parsedUsd !== undefined ? Number((parsedOrig - parsedUsd).toFixed(2)) : undefined
    const finalPct = hasValidSale && parsedOrig && savings ? Math.round((savings / parsedOrig) * 100) : undefined

    const newProduct: Product = {
      id,
      name: name.trim(),
      slug: finalSlug,
      brand_id: brandId,
      brand,
      category_id: categoryId,
      category,
      subcategory: subcategory.trim() || category?.name || 'Instrumento',
      model: model.trim() || undefined,
      description_short:
        descriptionShort.trim() ||
        `${name.trim()} disponible en Don Bolivia.${parsedUsd ? ` Precio: $${parsedUsd.toFixed(2)} USD (Bs ${parsedBs?.toFixed(2)}).` : ''}`,
      description_long: descriptionLong.trim() || descriptionShort.trim() || undefined,
      price: parsedUsd,
      price_bs: parsedBs,
      original_price: hasValidSale ? parsedOrig : undefined,
      original_price_bs: hasValidSale && parsedOrig ? Number((parsedOrig * EXCHANGE_RATE_BS).toFixed(2)) : undefined,
      discount_percent: finalPct,
      savings_usd: savings,
      promo_units: hasValidSale && parsedUnits && parsedUnits > 0 ? parsedUnits : undefined,
      on_sale: hasValidSale,
      sale_label: hasValidSale ? model.trim() || name.trim() : undefined,
      sale_group: hasValidSale ? `custom-offer-${id}` : undefined,
      currency: 'USD',
      availability,
      status,
      featured,
      order: 1,
      specs: validSpecs,
      images: finalGallery.map((url, idx) => ({
        id: `${id}-img-${idx}`,
        product_id: id,
        url,
        alt_text: idx === 0 ? name.trim() : `${name.trim()} — vista ${idx + 1}`,
        order: idx,
        is_primary: idx === 0,
        created_at: new Date().toISOString(),
      })),
      primary_image_url: finalGallery[0] || undefined,
      notes: notes.trim() || undefined,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }

    const result = await saveNewCustomProduct(newProduct, finalGallery)
    if (!result.ok) {
      alert(result.error || 'No se pudo guardar el producto.')
      return
    }
    router.push('/admin/productos')
  }

  return (
    <div className="admin-shell">
      <AdminSidebar />
      <main className="admin-content">
        <div className="admin-header">
          <div>
            <a
              href="/admin/productos"
              style={{
                fontSize: '0.8125rem',
                color: '#6B6B68',
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '0.25rem',
                marginBottom: '0.5rem',
              }}
            >
              ← Volver a productos
            </a>
            <h1 className="admin-title">Añadir nuevo producto</h1>
          </div>
        </div>

        <form onSubmit={handleSubmit} style={{ maxWidth: '920px' }}>
          {/* Información general */}
          <div className="admin-card">
            <h2
              style={{
                fontSize: '1rem',
                fontWeight: 700,
                color: '#222223',
                marginBottom: '1.25rem',
                paddingBottom: '0.75rem',
                borderBottom: '1px solid #E8E8E5',
              }}
            >
              Información general
            </h2>
            <div className="admin-form-grid">
              <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                <label className="form-label" htmlFor="product-name">
                  Nombre del producto *
                </label>
                <input
                  id="product-name"
                  type="text"
                  className="form-input"
                  placeholder="Ej: Marcus Miller by Sire V7 Alder-5 — BK"
                  value={name}
                  onChange={e => {
                    setName(e.target.value)
                    if (!slug) setSlug(slugify(e.target.value))
                  }}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="product-model">
                  Modelo / SKU
                </label>
                <input
                  id="product-model"
                  type="text"
                  className="form-input"
                  placeholder="Ej: V7 ALDER-5 · BK o EC6866"
                  value={model}
                  onChange={e => setModel(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="product-slug">
                  Slug (URL amigable)
                </label>
                <input
                  id="product-slug"
                  type="text"
                  className="form-input"
                  placeholder="sire-v7-alder-5-bk"
                  value={slug}
                  onChange={e => setSlug(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="product-brand">
                  Marca *
                </label>
                <select
                  id="product-brand"
                  className="form-select"
                  value={brandId}
                  onChange={e => setBrandId(e.target.value)}
                  required
                >
                  {STATIC_BRANDS.map(b => (
                    <option key={b.id} value={b.id}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="product-category">
                  Categoría *
                </label>
                <select
                  id="product-category"
                  className="form-select"
                  value={categoryId}
                  onChange={e => setCategoryId(e.target.value)}
                  required
                >
                  {STATIC_CATEGORIES.map(c => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                <label className="form-label" htmlFor="product-subcategory">
                  Subcategoría
                </label>
                <input
                  id="product-subcategory"
                  type="text"
                  className="form-input"
                  placeholder="Ej: Bajo eléctrico 5 cuerdas Marcus Miller by Sire"
                  value={subcategory}
                  onChange={e => setSubcategory(e.target.value)}
                />
              </div>

              <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                <label className="form-label" htmlFor="product-desc-short">
                  Descripción breve
                </label>
                <textarea
                  id="product-desc-short"
                  className="form-textarea"
                  placeholder="Se muestra en la tarjeta del catálogo y ficha rápida"
                  rows={2}
                  value={descriptionShort}
                  onChange={e => setDescriptionShort(e.target.value)}
                />
              </div>

              <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                <label className="form-label" htmlFor="product-desc-long">
                  Descripción completa
                </label>
                <textarea
                  id="product-desc-long"
                  className="form-textarea"
                  placeholder="Descripción detallada del instrumento"
                  rows={3}
                  value={descriptionLong}
                  onChange={e => setDescriptionLong(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Precios, Descuento y Disponibilidad */}
          <div className="admin-card">
            <h2
              style={{
                fontSize: '1rem',
                fontWeight: 700,
                color: '#222223',
                marginBottom: '1.25rem',
                paddingBottom: '0.75rem',
                borderBottom: '1px solid #E8E8E5',
              }}
            >
              Precios, descuento y estado (TC {EXCHANGE_RATE_BS} Bs/USD)
            </h2>

            <label
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                cursor: 'pointer',
                fontWeight: 700,
                color: '#8E1B16',
                marginBottom: '1rem',
              }}
            >
              <input
                type="checkbox"
                checked={onSale}
                onChange={e => {
                  setOnSale(e.target.checked)
                  if (e.target.checked && priceUsd && !originalUsd) setOriginalUsd(priceUsd)
                }}
              />
              <span>✦ Activar descuento / oferta especial en este producto</span>
            </label>

            <div className="admin-form-grid">
              {onSale && (
                <>
                  <div className="form-group">
                    <label className="form-label" htmlFor="product-orig-usd">
                      Precio Antes (USD)
                    </label>
                    <input
                      id="product-orig-usd"
                      type="number"
                      step="0.01"
                      className="form-input"
                      placeholder="850"
                      value={originalUsd}
                      onChange={e => handleOriginalUsdChange(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="product-discount-pct">
                      Descuento (%)
                    </label>
                    <input
                      id="product-discount-pct"
                      type="number"
                      min="1"
                      max="95"
                      step="1"
                      className="form-input"
                      placeholder="20"
                      value={discountPct}
                      onChange={e => handleDiscountPctChange(e.target.value)}
                    />
                  </div>
                </>
              )}

              <div className="form-group">
                <label className="form-label" htmlFor="product-price-usd">
                  {onSale ? 'Precio Oferta / Ahora (USD $)' : 'Precio en USD ($)'}
                </label>
                <input
                  id="product-price-usd"
                  type="number"
                  step="0.01"
                  className="form-input"
                  placeholder="600.00"
                  value={priceUsd}
                  onChange={e => handlePriceUsdChange(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="product-price-bs">
                  Precio en Bolivianos (Bs) — Automático o manual
                </label>
                <input
                  id="product-price-bs"
                  type="number"
                  step="0.01"
                  className="form-input"
                  placeholder="7230.00"
                  value={priceBs}
                  onChange={e => setPriceBs(e.target.value)}
                />
              </div>

              {onSale && (
                <div className="form-group">
                  <label className="form-label" htmlFor="product-promo-units">
                    Unidades en oferta (opcional)
                  </label>
                  <input
                    id="product-promo-units"
                    type="number"
                    min="1"
                    step="1"
                    className="form-input"
                    placeholder="Ej: 3"
                    value={promoUnits}
                    onChange={e => setPromoUnits(e.target.value)}
                  />
                </div>
              )}

              <div className="form-group">
                <label className="form-label" htmlFor="product-availability">
                  Disponibilidad
                </label>
                <select
                  id="product-availability"
                  className="form-select"
                  value={availability}
                  onChange={e => setAvailability(e.target.value as AvailabilityStatus)}
                >
                  <option value="available">Disponible</option>
                  <option value="consultar">Consultar stock</option>
                  <option value="unavailable">No disponible</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="product-status">
                  Estado de publicación
                </label>
                <select
                  id="product-status"
                  className="form-select"
                  value={status}
                  onChange={e => setStatus(e.target.value as ProductStatus)}
                >
                  <option value="published">Publicado</option>
                  <option value="draft">Borrador</option>
                </select>
              </div>

              <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                  <input
                    id="product-featured"
                    type="checkbox"
                    checked={featured}
                    onChange={e => setFeatured(e.target.checked)}
                  />
                  <span className="form-label" style={{ margin: 0 }}>
                    Marcar como producto destacado
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* Galería múltiple de fotos */}
          <div className="admin-card">
            <h2
              style={{
                fontSize: '1rem',
                fontWeight: 700,
                color: '#222223',
                marginBottom: '0.35rem',
              }}
            >
              Galería de fotos ({gallery.length}) — Colores y ángulos
            </h2>
            <p style={{ fontSize: '0.8125rem', color: '#6B6B68', marginBottom: '1rem' }}>
              Puedes subir varias fotos (por ejemplo, distintos colores). Cuando el producto tiene más de una foto se muestra como un carrusel deslizable.
            </p>

            {gallery.length > 0 ? (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
                  gap: '0.75rem',
                  marginBottom: '1rem',
                }}
              >
                {gallery.map((url, idx) => (
                  <div
                    key={`${url.slice(0, 20)}-${idx}`}
                    style={{
                      border: idx === 0 ? '2px solid #8E1B16' : '1px solid #E8E8E5',
                      borderRadius: '12px',
                      padding: '0.4rem',
                      background: '#FFFFFF',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.35rem',
                    }}
                  >
                    <div
                      style={{
                        height: '95px',
                        borderRadius: '8px',
                        background: '#F4F3EF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        overflow: 'hidden',
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={url} alt={`Foto ${idx + 1}`} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '10px', fontWeight: 700, color: idx === 0 ? '#8E1B16' : '#6B6B68' }}>
                        {idx === 0 ? '★ Principal' : `#${idx + 1}`}
                      </span>
                      <div style={{ display: 'flex', gap: '3px' }}>
                        {idx > 0 && (
                          <button type="button" onClick={() => movePhoto(idx, -1)} style={{ border: 'none', background: '#EFECE6', borderRadius: '4px', padding: '2px', cursor: 'pointer' }}>
                            <ChevronLeft size={12} />
                          </button>
                        )}
                        {idx < gallery.length - 1 && (
                          <button type="button" onClick={() => movePhoto(idx, 1)} style={{ border: 'none', background: '#EFECE6', borderRadius: '4px', padding: '2px', cursor: 'pointer' }}>
                            <ChevronRight size={12} />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => setGallery(prev => prev.filter((_, i) => i !== idx))}
                          style={{ border: 'none', background: 'rgba(142,27,22,0.1)', color: '#8E1B16', borderRadius: '4px', padding: '2px', cursor: 'pointer' }}
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div
                style={{
                  padding: '1.25rem',
                  borderRadius: '12px',
                  background: '#141414',
                  color: '#FAF8F5',
                  textAlign: 'center',
                  marginBottom: '1rem',
                  fontSize: '0.8rem',
                }}
              >
                <ImageIcon size={24} style={{ margin: '0 auto 0.35rem', opacity: 0.55 }} />
                <div>Sin fotos todavía — selecciona una o varias imágenes abajo</div>
              </div>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleFilesUpload}
              style={{ display: 'none' }}
            />
            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploadingPhotos}
                className="btn-admin btn-admin-secondary"
              >
                <Upload size={15} />{' '}
                {uploadingPhotos ? 'Procesando...' : 'Subir una o varias fotos desde tu computadora'}
              </button>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input
                type="text"
                className="form-input"
                placeholder="O pega una URL / ruta de imagen (ej: /catalog-images/...) y pulsa Añadir"
                value={urlInput}
                onChange={e => setUrlInput(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    handleAddUrl()
                  }
                }}
              />
              <button type="button" onClick={handleAddUrl} className="btn-admin btn-admin-secondary">
                <Plus size={14} /> Añadir
              </button>
            </div>
          </div>

          {/* Especificaciones técnicas */}
          <div className="admin-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <div>
                <h2 style={{ fontSize: '1rem', fontWeight: 700, color: '#222223' }}>
                  Especificaciones técnicas
                </h2>
                <p style={{ fontSize: '0.8125rem', color: '#6B6B68' }}>
                  Atributos que se mostrarán en la tabla técnica del producto.
                </p>
              </div>
              <button type="button" onClick={handleAddSpecRow} className="btn-admin btn-admin-secondary">
                <Plus size={14} /> Añadir fila
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {specs.map((sp, i) => (
                <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 2fr auto', gap: '0.5rem' }}>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Atributo (ej: Cuerdas)"
                    value={sp.key}
                    onChange={e => handleSpecChange(i, 'key', e.target.value)}
                  />
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Valor (ej: 5 cuerdas)"
                    value={sp.value}
                    onChange={e => handleSpecChange(i, 'value', e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveSpecRow(i)}
                    className="btn-admin btn-admin-secondary"
                    style={{ padding: '0.4rem 0.6rem', color: '#8E1B16' }}
                    title="Eliminar fila"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Notas internas */}
          <div className="admin-card">
            <h2
              style={{
                fontSize: '1rem',
                fontWeight: 700,
                color: '#222223',
                marginBottom: '0.75rem',
              }}
            >
              Notas internas
            </h2>
            <textarea
              id="product-notes"
              className="form-textarea"
              placeholder="Notas sobre existencias, precio sin gigbag, etc."
              rows={2}
              value={notes}
              onChange={e => setNotes(e.target.value)}
            />
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '2.5rem' }}>
            <button type="submit" className="btn-admin btn-admin-primary" id="save-product-btn">
              <Plus size={16} /> Guardar y publicar producto
            </button>
            <a href="/admin/productos" className="btn-admin btn-admin-secondary">
              Cancelar
            </a>
          </div>
        </form>
      </main>
    </div>
  )
}
