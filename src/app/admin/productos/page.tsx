'use client'

import React, { useState, useMemo, useRef, useEffect } from 'react'
import Link from 'next/link'
import { AdminSidebar } from '@/components/AdminSidebar'
import { STATIC_CATEGORIES, STATIC_BRANDS, EXCHANGE_RATE_BS } from '@/lib/data'
import {
  useCatalogProducts,
  saveProductEdit,
  compressImageFileToWebp,
  uploadProductImageToServer,
  getAdminKey,
  setAdminKey,
  ADMIN_GALLERY_STORAGE_KEY,
} from '@/lib/admin-storage'
import type { Product } from '@/types'
import {
  Eye,
  Star,
  Upload,
  Trash2,
  Check,
  Image as ImageIcon,
  Download,
  Plus,
  Edit,
  Percent,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react'

export default function AdminProductosPage() {
  const { products, refresh, serverConnected } = useCatalogProducts()
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [brandFilter, setBrandFilter] = useState('')
  const [discountFilter, setDiscountFilter] = useState<'all' | 'on_sale' | 'no_sale'>('all')
  const [imageFilter, setImageFilter] = useState<'all' | 'with_image' | 'multi_image' | 'no_image'>('all')

  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [editName, setEditName] = useState('')
  const [editModel, setEditModel] = useState('')
  const [editPriceUsd, setEditPriceUsd] = useState('')
  const [editPriceBs, setEditPriceBs] = useState('')
  const [editFeatured, setEditFeatured] = useState(false)

  // Discount state inside modal
  const [editOnSale, setEditOnSale] = useState(false)
  const [editOriginalUsd, setEditOriginalUsd] = useState('')
  const [editDiscountPct, setEditDiscountPct] = useState('')
  const [editPromoUnits, setEditPromoUnits] = useState('')

  // Multi-image gallery state inside modal
  const [editGallery, setEditGallery] = useState<string[]>([])
  const [newImageUrl, setNewImageUrl] = useState('')
  const [uploadingPhotos, setUploadingPhotos] = useState(false)
  const [saving, setSaving] = useState(false)

  // Admin key for live server persistence
  const [adminKeyInput, setAdminKeyInput] = useState('')
  const [showKeyEditor, setShowKeyEditor] = useState(false)

  const [savedNotice, setSavedNotice] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    setAdminKeyInput(getAdminKey())
    const params = new URLSearchParams(window.location.search)
    if (params.get('descuentos') === '1' || params.get('ofertas') === '1') {
      setDiscountFilter('on_sale')
    }
  }, [])

  const totalDiscounted = useMemo(() => products.filter(p => p.on_sale).length, [products])
  const totalWithImage = useMemo(
    () => products.filter(p => Boolean(p.primary_image_url || p.images?.[0]?.url)).length,
    [products]
  )
  const totalMultiImage = useMemo(
    () => products.filter(p => (p.images?.length || 0) > 1).length,
    [products]
  )

  const filteredProducts = useMemo(() => {
    const q = search.toLowerCase().trim()
    return products.filter(p => {
      if (categoryFilter && p.category_id !== categoryFilter) return false
      if (brandFilter && p.brand_id !== brandFilter) return false
      if (discountFilter === 'on_sale' && !p.on_sale) return false
      if (discountFilter === 'no_sale' && p.on_sale) return false

      const imgCount = p.images?.length || (p.primary_image_url ? 1 : 0)
      if (imageFilter === 'with_image' && imgCount === 0) return false
      if (imageFilter === 'multi_image' && imgCount < 2) return false
      if (imageFilter === 'no_image' && imgCount > 0) return false

      if (!q) return true
      return (
        p.name.toLowerCase().includes(q) ||
        p.model?.toLowerCase().includes(q) ||
        p.brand?.name.toLowerCase().includes(q) ||
        p.subcategory?.toLowerCase().includes(q) ||
        p.sale_label?.toLowerCase().includes(q)
      )
    })
  }, [products, search, categoryFilter, brandFilter, discountFilter, imageFilter])

  const handleOpenEditModal = (product: Product) => {
    setEditingProduct(product)
    setEditName(product.name)
    setEditModel(product.model || '')
    setEditPriceUsd(product.price !== undefined ? String(product.price) : '')
    setEditPriceBs(product.price_bs !== undefined ? String(product.price_bs) : '')
    setEditFeatured(Boolean(product.featured))

    const isSale = Boolean(product.on_sale)
    setEditOnSale(isSale)
    setEditOriginalUsd(
      product.original_price !== undefined
        ? String(product.original_price)
        : product.price !== undefined
          ? String(product.price)
          : ''
    )
    setEditDiscountPct(
      product.discount_percent !== undefined ? String(product.discount_percent) : ''
    )
    setEditPromoUnits(product.promo_units !== undefined ? String(product.promo_units) : '')

    const gallery =
      product.images && product.images.length > 0
        ? product.images.map(img => img.url).filter(Boolean)
        : product.primary_image_url
          ? [product.primary_image_url]
          : []
    setEditGallery(gallery)
    setNewImageUrl('')
  }

  // Sync helpers for prices & discounts
  const handleToggleOnSale = (checked: boolean) => {
    setEditOnSale(checked)
    if (checked) {
      const currentPrice = parseFloat(editPriceUsd)
      if (!editOriginalUsd && !Number.isNaN(currentPrice) && currentPrice > 0) {
        setEditOriginalUsd(String(currentPrice))
      }
      if (!editDiscountPct && !Number.isNaN(currentPrice) && currentPrice > 0) {
        const orig = parseFloat(editOriginalUsd || String(currentPrice))
        if (!Number.isNaN(orig) && orig > currentPrice) {
          setEditDiscountPct(String(Math.round(((orig - currentPrice) / orig) * 100)))
        }
      }
    } else {
      // Optionally restore original price when turning discount off
      const orig = parseFloat(editOriginalUsd)
      if (!Number.isNaN(orig) && orig > 0 && editingProduct?.on_sale) {
        setEditPriceUsd(String(orig))
        setEditPriceBs((orig * EXCHANGE_RATE_BS).toFixed(2))
      }
    }
  }

  const handleOriginalUsdChange = (val: string) => {
    setEditOriginalUsd(val)
    const orig = parseFloat(val)
    const pct = parseFloat(editDiscountPct)
    const now = parseFloat(editPriceUsd)
    if (!Number.isNaN(orig) && orig > 0) {
      if (!Number.isNaN(pct) && pct > 0 && pct < 100) {
        const discounted = Number((orig * (1 - pct / 100)).toFixed(2))
        setEditPriceUsd(String(discounted))
        setEditPriceBs((discounted * EXCHANGE_RATE_BS).toFixed(2))
      } else if (!Number.isNaN(now) && now > 0 && orig > now) {
        setEditDiscountPct(String(Math.round(((orig - now) / orig) * 100)))
      }
    }
  }

  const handleDiscountPctChange = (val: string) => {
    setEditDiscountPct(val)
    const pct = parseFloat(val)
    const orig = parseFloat(editOriginalUsd)
    if (!Number.isNaN(pct) && pct >= 0 && pct < 100 && !Number.isNaN(orig) && orig > 0) {
      const discounted = Number((orig * (1 - pct / 100)).toFixed(2))
      setEditPriceUsd(String(discounted))
      setEditPriceBs((discounted * EXCHANGE_RATE_BS).toFixed(2))
    }
  }

  const handleEditUsdChange = (val: string) => {
    setEditPriceUsd(val)
    const num = parseFloat(val)
    if (!Number.isNaN(num) && num >= 0) {
      setEditPriceBs((num * EXCHANGE_RATE_BS).toFixed(2))
      if (editOnSale) {
        const orig = parseFloat(editOriginalUsd)
        if (!Number.isNaN(orig) && orig > num) {
          setEditDiscountPct(String(Math.round(((orig - num) / orig) * 100)))
        }
      }
    } else {
      setEditPriceBs('')
    }
  }

  // Multi-file upload handler (compresses to WebP and uploads to /api/upload.php when on hosting)
  const handleFilesUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    if (files.length === 0) return
    setUploadingPhotos(true)
    try {
      const uploadedUrls: string[] = []
      const slug = editingProduct?.slug || editingProduct?.id || 'producto'
      for (const file of files) {
        const webpDataUrl = await compressImageFileToWebp(file, 960, 0.82)
        const up = await uploadProductImageToServer(webpDataUrl, slug)
        if (!up.ok || !up.url) {
          setSavedNotice(up.error || 'No se pudo subir la imagen al servidor.')
          window.setTimeout(() => setSavedNotice(null), 5000)
          break
        }
        uploadedUrls.push(up.url)
      }
      if (uploadedUrls.length > 0) {
        setEditGallery(prev => [...prev, ...uploadedUrls])
      }
    } catch {
      setSavedNotice('Error al procesar una de las imágenes. Intenta con JPG, PNG o WebP.')
      window.setTimeout(() => setSavedNotice(null), 3500)
    } finally {
      setUploadingPhotos(false)
      e.target.value = ''
    }
  }

  const handleAddImageUrl = () => {
    const url = newImageUrl.trim()
    if (!url) return
    setEditGallery(prev => [...prev, url])
    setNewImageUrl('')
  }

  const moveGalleryItem = (index: number, direction: -1 | 1) => {
    setEditGallery(prev => {
      const nextIdx = index + direction
      if (nextIdx < 0 || nextIdx >= prev.length) return prev
      const copy = [...prev]
      const [item] = copy.splice(index, 1)
      copy.splice(nextIdx, 0, item)
      return copy
    })
  }

  const makePrimaryGalleryItem = (index: number) => {
    if (index === 0) return
    setEditGallery(prev => {
      const copy = [...prev]
      const [item] = copy.splice(index, 1)
      copy.unshift(item)
      return copy
    })
  }

  const removeGalleryItem = (index: number) => {
    setEditGallery(prev => prev.filter((_, i) => i !== index))
  }

  const handleSaveProductChanges = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingProduct || saving) return
    setSaving(true)

    try {
      const parsedUsd = editPriceUsd ? parseFloat(editPriceUsd) : undefined
      const parsedBs = editPriceBs
        ? parseFloat(editPriceBs)
        : parsedUsd
          ? Number((parsedUsd * EXCHANGE_RATE_BS).toFixed(2))
          : undefined

      const parsedOriginalUsd = editOriginalUsd ? parseFloat(editOriginalUsd) : undefined
      const parsedUnits = editPromoUnits ? parseInt(editPromoUnits, 10) : undefined

      let discountPayload: Partial<Product>
      if (editOnSale && parsedUsd !== undefined && parsedOriginalUsd && parsedOriginalUsd > parsedUsd) {
        const savings = Number((parsedOriginalUsd - parsedUsd).toFixed(2))
        const pct =
          editDiscountPct && !Number.isNaN(parseFloat(editDiscountPct))
            ? Math.round(parseFloat(editDiscountPct))
            : Math.round((savings / parsedOriginalUsd) * 100)

        discountPayload = {
          on_sale: true,
          original_price: parsedOriginalUsd,
          original_price_bs: Number((parsedOriginalUsd * EXCHANGE_RATE_BS).toFixed(2)),
          discount_percent: Math.max(1, pct),
          savings_usd: savings,
          promo_units: parsedUnits && parsedUnits > 0 ? parsedUnits : undefined,
          sale_label: editingProduct.sale_label || editModel.trim() || editName.trim(),
          sale_group: editingProduct.sale_group || `custom-offer-${editingProduct.id}`,
        }
      } else {
        discountPayload = {
          on_sale: false,
          original_price: undefined,
          original_price_bs: undefined,
          discount_percent: undefined,
          savings_usd: undefined,
          promo_units: undefined,
        }
      }

      // Include any typed URL that wasn't clicked "+ Añadir" yet
      const finalGallery = newImageUrl.trim()
        ? [...editGallery, newImageUrl.trim()]
        : editGallery

      const result = await saveProductEdit(
        editingProduct.id,
        {
          name: editName.trim() || editingProduct.name,
          model: editModel.trim() || undefined,
          price: parsedUsd,
          price_bs: parsedBs,
          featured: editFeatured,
          ...discountPayload,
        },
        finalGallery
      )
      if (!result.ok) {
        setSavedNotice(result.error || 'No se pudieron guardar los cambios.')
        window.setTimeout(() => setSavedNotice(null), 5000)
        return
      }
      refresh()
      setSavedNotice(
        `${result.syncedToServer ? 'Publicado en el servidor' : 'Guardado (modo local)'}: ${
          editName.trim() || editingProduct.name
        } (${finalGallery.length} ${finalGallery.length === 1 ? 'foto' : 'fotos'}${
          discountPayload.on_sale ? ` · -${discountPayload.discount_percent}% OFF` : ''
        })`
      )
      window.setTimeout(() => setSavedNotice(null), 4000)
      setEditingProduct(null)
    } finally {
      setSaving(false)
    }
  }

  const handleQuickRemoveDiscount = async (product: Product) => {
    const restoredUsd = product.original_price ?? product.price
    const result = await saveProductEdit(product.id, {
      on_sale: false,
      price: restoredUsd,
      price_bs: restoredUsd ? Number((restoredUsd * EXCHANGE_RATE_BS).toFixed(2)) : undefined,
      original_price: undefined,
      original_price_bs: undefined,
      discount_percent: undefined,
      savings_usd: undefined,
      promo_units: undefined,
    })
    if (!result.ok) {
      setSavedNotice(result.error || 'No se pudo desactivar el descuento.')
      window.setTimeout(() => setSavedNotice(null), 4500)
      return
    }
    refresh()
    setSavedNotice(
      `Descuento desactivado en ${product.name}${result.syncedToServer ? ' (publicado en el servidor)' : ''}`
    )
    window.setTimeout(() => setSavedNotice(null), 3500)
  }

  const handleExportGalleriesJson = () => {
    const raw = window.localStorage.getItem(ADMIN_GALLERY_STORAGE_KEY) || '{}'
    const blob = new Blob([raw], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'don-bolivia-galerias-productos.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  const computedSavings = useMemo(() => {
    const orig = parseFloat(editOriginalUsd)
    const now = parseFloat(editPriceUsd)
    if (!editOnSale || Number.isNaN(orig) || Number.isNaN(now) || orig <= now) return null
    return {
      savings: Number((orig - now).toFixed(2)),
      pct: Math.round(((orig - now) / orig) * 100),
    }
  }, [editOnSale, editOriginalUsd, editPriceUsd])

  return (
    <div className="admin-shell">
      <AdminSidebar />
      <main className="admin-content">
        <div className="admin-header">
          <div>
            <h1 className="admin-title">Productos ({products.length})</h1>
            <p style={{ color: '#6B6B68', fontSize: '0.875rem', marginTop: '0.25rem' }}>
              <strong style={{ color: '#8E1B16' }}>{totalDiscounted} con descuento</strong> ·{' '}
              {totalWithImage} con foto · {totalMultiImage} con carrusel multi-foto
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            <Link href="/admin/productos/nuevo" className="btn-admin btn-admin-primary" id="admin-new-product-btn">
              <Plus size={16} /> Nuevo producto
            </Link>
            <button
              type="button"
              onClick={handleExportGalleriesJson}
              className="btn-admin btn-admin-secondary"
            >
              <Download size={15} /> Exportar galerías
            </button>
            <a href="/catalogo?descuentos=1" target="_blank" rel="noopener noreferrer" className="btn-admin btn-admin-secondary">
              <Eye size={16} /> Ver descuentos en sitio
            </a>
          </div>
        </div>

        {/* Server sync & admin key status bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.6rem',
            padding: '0.6rem 0.9rem',
            marginBottom: '1rem',
            borderRadius: '8px',
            background: serverConnected ? '#F0FDF4' : '#FFFBEB',
            border: `1px solid ${serverConnected ? '#BBF7D0' : '#FDE68A'}`,
            fontSize: '0.8125rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: serverConnected ? '#16A34A' : '#D97706',
                display: 'inline-block',
              }}
            />
            <span style={{ color: '#181818', fontWeight: 500 }}>
              {serverConnected === true
                ? 'Conectado a tu hosting — las fotos y descuentos que guardes se publican para todos los visitantes.'
                : serverConnected === false
                  ? 'Modo local (sin PHP activo) — los cambios se guardan en este navegador.'
                  : 'Conectando con el servidor del hosting...'}
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            {showKeyEditor ? (
              <>
                <input
                  type="password"
                  value={adminKeyInput}
                  onChange={e => setAdminKeyInput(e.target.value)}
                  placeholder="Clave de administrador"
                  className="form-input"
                  style={{ width: '170px', padding: '0.28rem 0.55rem', fontSize: '0.78rem' }}
                />
                <button
                  type="button"
                  className="btn-admin btn-admin-primary btn-admin-sm"
                  onClick={() => {
                    setAdminKey(adminKeyInput)
                    setShowKeyEditor(false)
                    setSavedNotice('Clave de administrador actualizada.')
                    window.setTimeout(() => setSavedNotice(null), 2500)
                  }}
                >
                  Guardar clave
                </button>
              </>
            ) : (
              <button
                type="button"
                className="btn-admin btn-admin-secondary btn-admin-sm"
                onClick={() => setShowKeyEditor(true)}
                style={{ fontSize: '0.75rem' }}
              >
                Clave admin
              </button>
            )}
          </div>
        </div>

        {savedNotice && (
          <div
            style={{
              background: '#181818',
              color: '#FAF8F5',
              padding: '0.85rem 1.25rem',
              borderRadius: '8px',
              marginBottom: '1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.875rem',
            }}
          >
            <Check size={16} color="#34d399" />
            <span>{savedNotice}</span>
          </div>
        )}

        {/* Filter bar */}
        <div className="admin-card" style={{ padding: '1rem', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <input
              type="search"
              placeholder="Buscar por modelo, SKU o nombre…"
              className="form-input"
              style={{ maxWidth: '240px' }}
              value={search}
              onChange={e => setSearch(e.target.value)}
              aria-label="Buscar producto"
              id="admin-products-search"
            />
            <button
              type="button"
              onClick={() => setDiscountFilter(prev => (prev === 'on_sale' ? 'all' : 'on_sale'))}
              className="btn-admin"
              style={{
                background: discountFilter === 'on_sale' ? '#8E1B16' : 'rgba(142, 27, 22, 0.08)',
                color: discountFilter === 'on_sale' ? '#FFFFFF' : '#8E1B16',
                border: '1px solid rgba(142, 27, 22, 0.3)',
                fontWeight: 700,
              }}
              id="admin-filter-discounts-btn"
            >
              <Sparkles size={14} />
              <span>Solo descuentos ({totalDiscounted})</span>
            </button>
            <select
              className="form-select"
              style={{ maxWidth: '175px' }}
              value={discountFilter}
              onChange={e => setDiscountFilter(e.target.value as 'all' | 'on_sale' | 'no_sale')}
              aria-label="Filtrar por estado de descuento"
            >
              <option value="all">Descuentos: Todos</option>
              <option value="on_sale">Con descuento ({totalDiscounted})</option>
              <option value="no_sale">Sin descuento</option>
            </select>
            <select
              className="form-select"
              style={{ maxWidth: '175px' }}
              value={categoryFilter}
              onChange={e => setCategoryFilter(e.target.value)}
              aria-label="Filtrar por categoría"
              id="admin-products-category"
            >
              <option value="">Todas las categorías</option>
              {STATIC_CATEGORIES.map(c => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            <select
              className="form-select"
              style={{ maxWidth: '155px' }}
              value={brandFilter}
              onChange={e => setBrandFilter(e.target.value)}
              aria-label="Filtrar por marca"
              id="admin-products-brand"
            >
              <option value="">Todas las marcas</option>
              {STATIC_BRANDS.map(b => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
            <select
              className="form-select"
              style={{ maxWidth: '175px' }}
              value={imageFilter}
              onChange={e =>
                setImageFilter(e.target.value as 'all' | 'with_image' | 'multi_image' | 'no_image')
              }
              aria-label="Filtrar por fotos"
            >
              <option value="all">Fotos: Todas</option>
              <option value="multi_image">Varias fotos ({totalMultiImage})</option>
              <option value="with_image">Con foto ({totalWithImage})</option>
              <option value="no_image">Sin foto</option>
            </select>
            <span style={{ fontSize: '0.8125rem', color: '#6B6B68', marginLeft: 'auto' }}>
              Mostrando {filteredProducts.length} de {products.length}
            </span>
          </div>
        </div>

        {/* Table */}
        <div style={{ background: 'white', border: '1px solid #E8E8E5', borderRadius: '8px', overflow: 'hidden' }}>
          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th style={{ width: '76px' }}>Fotos</th>
                  <th>Producto</th>
                  <th>Marca / Cat.</th>
                  <th>Precio USD</th>
                  <th>Descuento</th>
                  <th style={{ textAlign: 'right' }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map(product => {
                  const imgSrc = product.primary_image_url || product.images?.[0]?.url
                  const photoCount = product.images?.length || (imgSrc ? 1 : 0)
                  const isDark = product.order % 2 === 0

                  return (
                    <tr
                      key={product.id}
                      style={{
                        background: product.on_sale ? 'rgba(142, 27, 22, 0.025)' : undefined,
                      }}
                    >
                      <td>
                        <div
                          onClick={() => handleOpenEditModal(product)}
                          title="Clic para gestionar fotos y descuentos"
                          style={{
                            width: '50px',
                            height: '50px',
                            borderRadius: '8px',
                            overflow: 'hidden',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            background: imgSrc ? '#F8F7F4' : isDark ? '#141414' : '#F4F3EF',
                            color: isDark ? '#FAF8F5' : '#181818',
                            border: '1px solid rgba(24,24,24,0.12)',
                            fontSize: '9px',
                            fontWeight: 700,
                            position: 'relative',
                          }}
                        >
                          {imgSrc ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={imgSrc}
                              alt={product.name}
                              style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '2px' }}
                            />
                          ) : (
                            <span>{product.brand?.name?.slice(0, 4).toUpperCase()}</span>
                          )}
                          {photoCount > 1 && (
                            <span
                              style={{
                                position: 'absolute',
                                bottom: '2px',
                                right: '2px',
                                background: '#181818',
                                color: '#FFFFFF',
                                fontSize: '9px',
                                fontWeight: 700,
                                padding: '1px 4px',
                                borderRadius: '999px',
                                lineHeight: 1.2,
                              }}
                            >
                              {photoCount}
                            </span>
                          )}
                        </div>
                      </td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          {product.featured && (
                            <Star size={12} style={{ color: '#8E1B16', flexShrink: 0 }} aria-label="Destacado" />
                          )}
                          <div>
                            <div style={{ fontWeight: 600, fontSize: '0.875rem', color: '#222223' }}>
                              {product.name}
                            </div>
                            <div style={{ fontSize: '0.75rem', color: '#6B6B68' }}>
                              {product.model ? `Modelo: ${product.model} · ` : ''}
                              {photoCount} {photoCount === 1 ? 'foto' : 'fotos'}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td style={{ fontSize: '0.8125rem', color: '#6B6B68' }}>
                        <div style={{ fontWeight: 600, color: '#222223' }}>{product.brand?.name || '—'}</div>
                        <div>{product.category?.name || '—'}</div>
                      </td>
                      <td style={{ fontSize: '0.875rem' }}>
                        {product.price ? (
                          <div>
                            {product.on_sale && product.original_price ? (
                              <div
                                style={{
                                  fontSize: '0.72rem',
                                  color: '#8A847C',
                                  textDecoration: 'line-through',
                                }}
                              >
                                Antes ${product.original_price.toLocaleString('es-BO')} USD
                              </div>
                            ) : null}
                            <div
                              style={{
                                fontWeight: 700,
                                color: product.on_sale ? '#8E1B16' : '#222223',
                              }}
                            >
                              ${product.price.toLocaleString('es-BO', { minimumFractionDigits: 2 })} USD
                            </div>
                            {product.price_bs && (
                              <div style={{ fontSize: '0.72rem', color: '#6B6B68' }}>
                                Bs {product.price_bs.toLocaleString('es-BO', { minimumFractionDigits: 2 })}
                              </div>
                            )}
                          </div>
                        ) : (
                          <span style={{ color: '#A8A8A4' }}>Consultar</span>
                        )}
                      </td>
                      <td>
                        {product.on_sale && product.discount_percent ? (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem', alignItems: 'flex-start' }}>
                            <span
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.25rem',
                                padding: '0.2rem 0.55rem',
                                borderRadius: '999px',
                                background: '#8E1B16',
                                color: '#FAF3DC',
                                fontSize: '0.72rem',
                                fontWeight: 700,
                              }}
                            >
                              -{product.discount_percent}% OFF
                            </span>
                            {product.savings_usd ? (
                              <span style={{ fontSize: '0.72rem', color: '#153B2E', fontWeight: 600 }}>
                                Ahorra ${product.savings_usd.toLocaleString('es-BO')}
                                {product.promo_units ? ` · ${product.promo_units} ud.` : ''}
                              </span>
                            ) : null}
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              handleOpenEditModal(product)
                              setEditOnSale(true)
                            }}
                            style={{
                              fontSize: '0.72rem',
                              color: '#6B6B68',
                              background: '#F4F4F2',
                              border: '1px dashed #C8C6C0',
                              borderRadius: '999px',
                              padding: '0.2rem 0.55rem',
                              cursor: 'pointer',
                            }}
                          >
                            + Poner oferta
                          </button>
                        )}
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <div style={{ display: 'flex', gap: '0.35rem', justifyContent: 'flex-end' }}>
                          <button
                            type="button"
                            onClick={() => handleOpenEditModal(product)}
                            className="btn-admin btn-admin-secondary"
                            style={{ padding: '0.375rem 0.65rem', fontSize: '0.75rem' }}
                          >
                            <Edit size={13} />
                            <span>Editar / Fotos / Oferta</span>
                          </button>
                          {product.on_sale && (
                            <button
                              type="button"
                              onClick={() => handleQuickRemoveDiscount(product)}
                              className="btn-admin btn-admin-secondary"
                              title="Quitar descuento y restaurar precio regular"
                              style={{ padding: '0.375rem 0.5rem', color: '#8E1B16' }}
                            >
                              <Percent size={13} />
                            </button>
                          )}
                          <a
                            href={`/producto/${product.slug}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-admin btn-admin-secondary"
                            title="Ver ficha en tienda"
                            aria-label={`Ver ${product.name} en el sitio`}
                            style={{ padding: '0.375rem 0.5rem' }}
                          >
                            <Eye size={14} />
                          </a>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal: Editar producto, múltiples fotos (colores) y descuento */}
        {editingProduct && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(12, 12, 14, 0.58)',
              backdropFilter: 'blur(6px)',
              zIndex: 100,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1rem',
            }}
            onClick={() => setEditingProduct(null)}
          >
            <div
              style={{
                background: '#FFFFFF',
                borderRadius: '16px',
                maxWidth: '640px',
                width: '100%',
                padding: '1.5rem',
                boxShadow: '0 24px 60px rgba(0,0,0,0.28)',
                maxHeight: '92vh',
                overflowY: 'auto',
              }}
              onClick={e => e.stopPropagation()}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <div>
                  <span style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8E1B16' }}>
                    {editingProduct.brand?.name} · {editingProduct.category?.name}
                  </span>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#181818', marginTop: '0.2rem' }}>
                    Editar producto, galería de fotos y descuento
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  style={{ border: 'none', background: 'transparent', cursor: 'pointer', fontSize: '1.1rem', color: '#6B6B68' }}
                  aria-label="Cerrar"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSaveProductChanges} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {/* 1. GALERÍA MULTI-FOTO (VARIEDAD DE COLORES / ÁNGULOS) */}
                <div
                  style={{
                    background: '#F8F7F4',
                    border: '1px solid #E8E6E0',
                    borderRadius: '12px',
                    padding: '1rem',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.85rem', color: '#181818' }}>
                        Galería de fotos ({editGallery.length})
                      </div>
                      <div style={{ fontSize: '0.73rem', color: '#6B6B68' }}>
                        Sube varias fotos para colores o vistas distintas. Si hay más de 1 foto se mostrará como carrusel deslizable.
                      </div>
                    </div>
                  </div>

                  {/* Thumbnails strip */}
                  {editGallery.length > 0 ? (
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(105px, 1fr))',
                        gap: '0.6rem',
                        marginBottom: '0.85rem',
                      }}
                    >
                      {editGallery.map((url, idx) => (
                        <div
                          key={`${url.slice(0, 24)}-${idx}`}
                          style={{
                            background: '#FFFFFF',
                            border: idx === 0 ? '2px solid #8E1B16' : '1px solid #E0DDD6',
                            borderRadius: '10px',
                            padding: '0.35rem',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '0.3rem',
                            position: 'relative',
                          }}
                        >
                          <div
                            style={{
                              height: '82px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              overflow: 'hidden',
                              borderRadius: '6px',
                              background: '#F4F3EF',
                            }}
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={url}
                              alt={`Foto ${idx + 1}`}
                              style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                            />
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '2px' }}>
                            {idx === 0 ? (
                              <span style={{ fontSize: '9px', fontWeight: 700, color: '#8E1B16' }}>
                                ★ Principal
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => makePrimaryGalleryItem(idx)}
                                title="Hacer foto principal"
                                style={{
                                  fontSize: '9px',
                                  border: 'none',
                                  background: '#F4F3EF',
                                  borderRadius: '4px',
                                  padding: '2px 4px',
                                  cursor: 'pointer',
                                  color: '#444',
                                }}
                              >
                                ★ Princ.
                              </button>
                            )}
                            <div style={{ display: 'flex', gap: '2px' }}>
                              {idx > 0 && (
                                <button
                                  type="button"
                                  onClick={() => moveGalleryItem(idx, -1)}
                                  title="Mover a la izquierda"
                                  style={{ border: 'none', background: '#EFECE6', borderRadius: '4px', padding: '2px', cursor: 'pointer' }}
                                >
                                  <ChevronLeft size={11} />
                                </button>
                              )}
                              {idx < editGallery.length - 1 && (
                                <button
                                  type="button"
                                  onClick={() => moveGalleryItem(idx, 1)}
                                  title="Mover a la derecha"
                                  style={{ border: 'none', background: '#EFECE6', borderRadius: '4px', padding: '2px', cursor: 'pointer' }}
                                >
                                  <ChevronRight size={11} />
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => removeGalleryItem(idx)}
                                title="Eliminar foto"
                                style={{ border: 'none', background: 'rgba(142,27,22,0.1)', color: '#8E1B16', borderRadius: '4px', padding: '2px', cursor: 'pointer' }}
                              >
                                <Trash2 size={11} />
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
                        borderRadius: '10px',
                        background: '#181818',
                        color: '#FAF8F5',
                        textAlign: 'center',
                        marginBottom: '0.85rem',
                        fontSize: '0.78rem',
                      }}
                    >
                      <ImageIcon size={22} style={{ margin: '0 auto 0.35rem', opacity: 0.6 }} />
                      <div>Sin fotos cargadas (se mostrará tarjeta minimalista)</div>
                    </div>
                  )}

                  {/* Multi-file upload + URL adder */}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleFilesUpload}
                    style={{ display: 'none' }}
                  />
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.6rem' }}>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={uploadingPhotos}
                      className="btn-admin btn-admin-secondary"
                      style={{ flex: 1, justifyContent: 'center', padding: '0.55rem' }}
                    >
                      <Upload size={15} />
                      <span>
                        {uploadingPhotos
                          ? 'Procesando imágenes...'
                          : 'Subir una o varias fotos desde tu computadora'}
                      </span>
                    </button>
                  </div>

                  <div style={{ display: 'flex', gap: '0.45rem' }}>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="O pega URL / ruta (ej: /catalog-images/sire/...webp) y pulsa Añadir"
                      value={newImageUrl}
                      onChange={e => setNewImageUrl(e.target.value)}
                      onKeyDown={e => {
                        if (e.key === 'Enter') {
                          e.preventDefault()
                          handleAddImageUrl()
                        }
                      }}
                    />
                    <button
                      type="button"
                      onClick={handleAddImageUrl}
                      className="btn-admin btn-admin-secondary"
                      style={{ whiteSpace: 'nowrap' }}
                    >
                      <Plus size={14} /> Añadir
                    </button>
                  </div>
                </div>

                {/* 2. DATOS BÁSICOS */}
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '0.65rem' }}>
                  <div className="form-group">
                    <label className="form-label" style={{ fontSize: '0.75rem' }}>
                      Nombre del producto:
                    </label>
                    <input
                      type="text"
                      className="form-input"
                      value={editName}
                      onChange={e => setEditName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" style={{ fontSize: '0.75rem' }}>
                      Modelo / SKU:
                    </label>
                    <input
                      type="text"
                      className="form-input"
                      value={editModel}
                      onChange={e => setEditModel(e.target.value)}
                    />
                  </div>
                </div>

                {/* 3. SECCIÓN DE PRECIO Y DESCUENTO */}
                <div
                  style={{
                    background: editOnSale ? 'rgba(142, 27, 22, 0.05)' : '#F8F7F4',
                    border: editOnSale ? '1px solid rgba(142, 27, 22, 0.35)' : '1px solid #E8E6E0',
                    borderRadius: '12px',
                    padding: '1rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.75rem',
                  }}
                >
                  <label
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      cursor: 'pointer',
                    }}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, fontSize: '0.88rem', color: editOnSale ? '#8E1B16' : '#181818' }}>
                      <input
                        type="checkbox"
                        checked={editOnSale}
                        onChange={e => handleToggleOnSale(e.target.checked)}
                      />
                      <span>✦ Activar descuento / oferta en este producto</span>
                    </span>
                    {computedSavings && (
                      <span
                        style={{
                          background: '#8E1B16',
                          color: '#FAF3DC',
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          padding: '0.2rem 0.6rem',
                          borderRadius: '999px',
                        }}
                      >
                        -{computedSavings.pct}% OFF · Ahorra ${computedSavings.savings}
                      </span>
                    )}
                  </label>

                  {editOnSale ? (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '0.6rem' }}>
                      <div className="form-group">
                        <label className="form-label" style={{ fontSize: '0.72rem' }}>
                          Precio Antes (USD):
                        </label>
                        <input
                          type="number"
                          step="0.01"
                          className="form-input"
                          placeholder="850"
                          value={editOriginalUsd}
                          onChange={e => handleOriginalUsdChange(e.target.value)}
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label" style={{ fontSize: '0.72rem' }}>
                          Descuento (%):
                        </label>
                        <input
                          type="number"
                          min="1"
                          max="95"
                          step="1"
                          className="form-input"
                          placeholder="20"
                          value={editDiscountPct}
                          onChange={e => handleDiscountPctChange(e.target.value)}
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label" style={{ fontSize: '0.72rem', color: '#8E1B16', fontWeight: 700 }}>
                          Precio Oferta (USD):
                        </label>
                        <input
                          type="number"
                          step="0.01"
                          className="form-input"
                          placeholder="600"
                          value={editPriceUsd}
                          onChange={e => handleEditUsdChange(e.target.value)}
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label" style={{ fontSize: '0.72rem' }}>
                          Unidades en oferta:
                        </label>
                        <input
                          type="number"
                          min="1"
                          step="1"
                          className="form-input"
                          placeholder="Ej: 3"
                          value={editPromoUnits}
                          onChange={e => setEditPromoUnits(e.target.value)}
                        />
                      </div>
                    </div>
                  ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem' }}>
                      <div className="form-group">
                        <label className="form-label" style={{ fontSize: '0.75rem' }}>
                          Precio regular USD ($):
                        </label>
                        <input
                          type="number"
                          step="0.01"
                          className="form-input"
                          value={editPriceUsd}
                          onChange={e => handleEditUsdChange(e.target.value)}
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label" style={{ fontSize: '0.75rem' }}>
                          Precio Bs (TC {EXCHANGE_RATE_BS}):
                        </label>
                        <input
                          type="number"
                          step="0.01"
                          className="form-input"
                          value={editPriceBs}
                          onChange={e => setEditPriceBs(e.target.value)}
                        />
                      </div>
                    </div>
                  )}
                </div>

                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '0.8125rem' }}>
                  <input
                    type="checkbox"
                    checked={editFeatured}
                    onChange={e => setEditFeatured(e.target.checked)}
                  />
                  <span>Producto destacado</span>
                </label>

                <div style={{ display: 'flex', gap: '0.65rem', justifyContent: 'flex-end', marginTop: '0.25rem' }}>
                  <button
                    type="button"
                    onClick={() => setEditingProduct(null)}
                    className="btn-admin btn-admin-secondary"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="btn-admin btn-admin-primary"
                    disabled={saving || uploadingPhotos}
                  >
                    {saving ? 'Guardando en servidor...' : 'Guardar cambios'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
