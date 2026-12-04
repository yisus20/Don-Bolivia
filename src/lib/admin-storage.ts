'use client'

import { useState, useEffect, useCallback } from 'react'
import type { Product, ProductImage } from '@/types'
import { STATIC_PRODUCTS, STATIC_BRANDS, STATIC_CATEGORIES, EXCHANGE_RATE_BS } from '@/lib/data'

export const ADMIN_IMAGE_STORAGE_KEY = 'don_bolivia_product_images_v1'
export const ADMIN_GALLERY_STORAGE_KEY = 'don_bolivia_product_galleries_v1'
export const ADMIN_CUSTOM_PRODUCTS_KEY = 'don_bolivia_custom_products_v1'
export const ADMIN_PRODUCT_EDITS_KEY = 'don_bolivia_product_edits_v1'
export const ADMIN_DELETED_IDS_KEY = 'don_bolivia_deleted_products_v1'
export const ADMIN_KEY_STORAGE_KEY = 'don_bolivia_admin_key_v1'

export interface ServerCatalogState {
  edits: Record<string, Partial<Product>>
  galleries: Record<string, string[]>
  customProducts: Product[]
  deletedIds: string[]
  updatedAt?: string | null
}

// Shared in-memory server state (fetched once per page load via /api/catalog.php)
let serverStateCache: ServerCatalogState | null = null
let serverAvailableCache: boolean | null = null
let serverFetchPromise: Promise<boolean> | null = null

export function getAdminKey(): string {
  if (typeof window === 'undefined') return 'donbolivia2025'
  try {
    return window.localStorage.getItem(ADMIN_KEY_STORAGE_KEY)?.trim() || 'donbolivia2025'
  } catch {
    return 'donbolivia2025'
  }
}

export function setAdminKey(key: string) {
  if (typeof window === 'undefined') return
  try {
    const clean = key.trim()
    if (clean) {
      window.localStorage.setItem(ADMIN_KEY_STORAGE_KEY, clean)
    } else {
      window.localStorage.removeItem(ADMIN_KEY_STORAGE_KEY)
    }
  } catch {
    // ignore
  }
}

export function isServerBackendAvailable(): boolean | null {
  return serverAvailableCache
}

function buildProductImages(productId: string, productName: string, urls: string[]): ProductImage[] {
  const clean = urls.map(u => u.trim()).filter(Boolean)
  const now = new Date().toISOString()
  return clean.map((url, idx) => ({
    id: `${productId}-custom-img-${idx}`,
    product_id: productId,
    url,
    alt_text: idx === 0 ? productName : `${productName} — vista ${idx + 1}`,
    order: idx,
    is_primary: idx === 0,
    created_at: now,
  }))
}

function readLocalState(): ServerCatalogState {
  if (typeof window === 'undefined') {
    return { edits: {}, galleries: {}, customProducts: [], deletedIds: [] }
  }
  try {
    const rawImages = window.localStorage.getItem(ADMIN_IMAGE_STORAGE_KEY)
    const imagesMap: Record<string, string> = rawImages ? JSON.parse(rawImages) : {}

    const rawGalleries = window.localStorage.getItem(ADMIN_GALLERY_STORAGE_KEY)
    const galleriesMap: Record<string, string[]> = rawGalleries ? JSON.parse(rawGalleries) : {}

    // Merge any legacy single images into galleriesMap view
    for (const [id, url] of Object.entries(imagesMap)) {
      if (url && !Object.prototype.hasOwnProperty.call(galleriesMap, id)) {
        galleriesMap[id] = [url]
      }
    }

    const rawEdits = window.localStorage.getItem(ADMIN_PRODUCT_EDITS_KEY)
    const edits: Record<string, Partial<Product>> = rawEdits ? JSON.parse(rawEdits) : {}

    const rawCustom = window.localStorage.getItem(ADMIN_CUSTOM_PRODUCTS_KEY)
    const customProducts: Product[] = rawCustom ? JSON.parse(rawCustom) : []

    const rawDeleted = window.localStorage.getItem(ADMIN_DELETED_IDS_KEY)
    const deletedIds: string[] = rawDeleted ? JSON.parse(rawDeleted) : []

    return { edits, galleries: galleriesMap, customProducts, deletedIds }
  } catch {
    return { edits: {}, galleries: {}, customProducts: [], deletedIds: [] }
  }
}

function getActiveState(): ServerCatalogState {
  if (serverAvailableCache === true && serverStateCache) {
    return serverStateCache
  }
  return readLocalState()
}

export function notifyCatalogUpdated() {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new Event('don-bolivia-images-updated'))
  window.dispatchEvent(new Event('don-bolivia-catalog-updated'))
}

const LIVE_ORIGIN = 'https://don-bolivia.com'

function normalizeServerData(data: Record<string, unknown>, prefixUploadsWithLiveOrigin: boolean): ServerCatalogState {
  const rawGalleries =
    data.galleries && typeof data.galleries === 'object' && !Array.isArray(data.galleries)
      ? (data.galleries as Record<string, string[]>)
      : {}

  const galleries: Record<string, string[]> = {}
  for (const [id, urls] of Object.entries(rawGalleries)) {
    if (!Array.isArray(urls)) continue
    galleries[id] = urls
      .filter(Boolean)
      .map(u =>
        prefixUploadsWithLiveOrigin && u.startsWith('/uploads/')
          ? `${LIVE_ORIGIN}${u}`
          : u
      )
  }

  return {
    edits:
      data.edits && typeof data.edits === 'object' && !Array.isArray(data.edits)
        ? (data.edits as Record<string, Partial<Product>>)
        : {},
    galleries,
    customProducts: Array.isArray(data.customProducts) ? (data.customProducts as Product[]) : [],
    deletedIds: Array.isArray(data.deletedIds) ? (data.deletedIds as string[]) : [],
    updatedAt: typeof data.updatedAt === 'string' ? data.updatedAt : null,
  }
}

export async function hydrateCatalogFromServer(force = false): Promise<boolean> {
  if (typeof window === 'undefined') return false
  if (!force && serverAvailableCache !== null) {
    return serverAvailableCache
  }
  if (!force && serverFetchPromise) {
    return serverFetchPromise
  }

  serverFetchPromise = (async () => {
    try {
      const res = await fetch('/api/catalog.php', {
        method: 'GET',
        cache: 'no-store',
        headers: { Accept: 'application/json' },
      })
      const contentType = res.headers.get('content-type') || ''
      if (res.ok && contentType.includes('application/json')) {
        const json = await res.json()
        if (json && json.ok === true && json.server === true && json.data) {
          serverStateCache = normalizeServerData(json.data, false)
          serverAvailableCache = true
          notifyCatalogUpdated()
          return true
        }
      }

      // On localhost preview (no PHP runtime), try live production catalog or local preview snapshot
      const isLocal =
        window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
      if (isLocal) {
        const previewUrls = [`${LIVE_ORIGIN}/api/catalog.php`, '/api/catalog-preview.json']
        for (const url of previewUrls) {
          try {
            const pRes = await fetch(url, { method: 'GET', cache: 'no-store' })
            const pCt = pRes.headers.get('content-type') || ''
            if (pRes.ok && pCt.includes('application/json')) {
              const pJson = await pRes.json()
              if (pJson && pJson.ok === true && pJson.data) {
                serverStateCache = normalizeServerData(pJson.data, true)
                serverAvailableCache = true
                notifyCatalogUpdated()
                return true
              }
            }
          } catch {
            // try next fallback
          }
        }
      }

      serverAvailableCache = false
      return false
    } catch {
      serverAvailableCache = false
      return false
    } finally {
      serverFetchPromise = null
    }
  })()

  return serverFetchPromise
}

export function getStoredProductGallery(productId: string): string[] | undefined {
  if (typeof window === 'undefined') return undefined
  const state = getActiveState()
  if (Object.prototype.hasOwnProperty.call(state.galleries, productId)) {
    const arr = state.galleries[productId]
    return Array.isArray(arr) ? arr.filter(Boolean) : []
  }
  return undefined
}

export function getAdminEditedProductIds(): Set<string> {
  if (typeof window === 'undefined') return new Set()
  const state = getActiveState()
  const ids = new Set<string>()
  Object.keys(state.galleries || {}).forEach(id => ids.add(id))
  Object.keys(state.edits || {}).forEach(id => ids.add(id))
  return ids
}

export function getMergedCatalogProducts(): Product[] {
  if (typeof window === 'undefined') return STATIC_PRODUCTS

  try {
    const state = getActiveState()
    const galleriesMap = state.galleries || {}
    const editsMap = state.edits || {}
    const customList = state.customProducts || []
    const deletedIds = new Set<string>(state.deletedIds || [])

    const applyImages = (base: Product, merged: Product): Product => {
      if (Object.prototype.hasOwnProperty.call(galleriesMap, base.id)) {
        const urls = (galleriesMap[base.id] || []).filter(Boolean)
        merged.images = buildProductImages(base.id, merged.name, urls)
        merged.primary_image_url = urls[0]
      }
      return merged
    }

    const baseMerged = STATIC_PRODUCTS.filter(p => !deletedIds.has(p.id)).map(p => {
      const edit = editsMap[p.id] || {}
      const merged: Product = {
        ...p,
        ...edit,
        brand: STATIC_BRANDS.find(b => b.id === (edit.brand_id || p.brand_id)) || p.brand,
        category:
          STATIC_CATEGORIES.find(c => c.id === (edit.category_id || p.category_id)) || p.category,
      }
      return applyImages(p, merged)
    })

    const customMerged = customList
      .filter(p => !deletedIds.has(p.id))
      .map(p => {
        const edit = editsMap[p.id] || {}
        const brand = STATIC_BRANDS.find(b => b.id === (edit.brand_id || p.brand_id))
        const category = STATIC_CATEGORIES.find(c => c.id === (edit.category_id || p.category_id))
        const merged: Product = {
          ...p,
          ...edit,
          brand,
          category,
        }
        return applyImages(p, merged)
      })

    return [...customMerged, ...baseMerged]
  } catch {
    return STATIC_PRODUCTS
  }
}

export function getMergedProductById(productId: string, fallback: Product): Product {
  if (typeof window === 'undefined') return fallback
  const merged = getMergedCatalogProducts().find(p => p.id === productId)
  return merged || fallback
}

async function pushStateToServer(
  nextState: ServerCatalogState
): Promise<{ ok: boolean; syncedToServer: boolean; error?: string }> {
  // Ensure we know whether the PHP backend exists
  if (serverAvailableCache === null) {
    await hydrateCatalogFromServer()
  }

  if (serverAvailableCache !== true) {
    // Local dev mode without PHP — save to localStorage
    try {
      window.localStorage.setItem(ADMIN_PRODUCT_EDITS_KEY, JSON.stringify(nextState.edits))
      window.localStorage.setItem(ADMIN_GALLERY_STORAGE_KEY, JSON.stringify(nextState.galleries))
      window.localStorage.setItem(ADMIN_CUSTOM_PRODUCTS_KEY, JSON.stringify(nextState.customProducts))
      window.localStorage.setItem(ADMIN_DELETED_IDS_KEY, JSON.stringify(nextState.deletedIds))
      notifyCatalogUpdated()
      return { ok: true, syncedToServer: false }
    } catch {
      return {
        ok: false,
        syncedToServer: false,
        error: 'Espacio del navegador lleno en modo local.',
      }
    }
  }

  try {
    const res = await fetch('/api/catalog.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Admin-Key': getAdminKey(),
      },
      body: JSON.stringify(nextState),
    })

    const contentType = res.headers.get('content-type') || ''
    const json = contentType.includes('application/json') ? await res.json() : null

    if (res.status === 401) {
      return {
        ok: false,
        syncedToServer: false,
        error: json?.error || 'Clave de administrador incorrecta. Ingresa tu clave arriba.',
      }
    }

    if (!res.ok || !json?.ok) {
      return {
        ok: false,
        syncedToServer: false,
        error: json?.error || `Error del servidor (${res.status}) al guardar.`,
      }
    }

    serverStateCache = {
      ...nextState,
      updatedAt: json.updatedAt || new Date().toISOString(),
    }
    notifyCatalogUpdated()
    return { ok: true, syncedToServer: true }
  } catch {
    return {
      ok: false,
      syncedToServer: false,
      error: 'No se pudo conectar con el servidor para guardar los cambios.',
    }
  }
}

export async function uploadProductImageToServer(
  dataUrl: string,
  slug = 'producto'
): Promise<{ ok: boolean; url?: string; uploadedToServer?: boolean; error?: string }> {
  if (typeof window === 'undefined') return { ok: false, error: 'Entorno sin navegador' }

  if (serverAvailableCache === null) {
    await hydrateCatalogFromServer()
  }

  // If PHP backend is not running (e.g., localhost next dev), keep the compressed dataUrl locally
  if (serverAvailableCache !== true) {
    return { ok: true, url: dataUrl, uploadedToServer: false }
  }

  try {
    const res = await fetch('/api/upload.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Admin-Key': getAdminKey(),
      },
      body: JSON.stringify({ dataUrl, slug }),
    })

    const contentType = res.headers.get('content-type') || ''
    const json = contentType.includes('application/json') ? await res.json() : null

    if (res.status === 401) {
      return {
        ok: false,
        error: json?.error || 'Clave de administrador incorrecta. Ingresa tu clave arriba.',
      }
    }

    if (!res.ok || !json?.ok || !json?.url) {
      return {
        ok: false,
        error: json?.error || `No se pudo subir la imagen (${res.status}).`,
      }
    }

    return { ok: true, url: json.url, uploadedToServer: true }
  } catch {
    return {
      ok: false,
      error: 'Error de red al subir la imagen al servidor.',
    }
  }
}

export async function saveNewCustomProduct(
  newProduct: Product,
  imageUrls?: string | string[]
): Promise<{ ok: boolean; syncedToServer?: boolean; error?: string }> {
  if (typeof window === 'undefined') return { ok: false, error: 'Entorno sin navegador' }

  if (serverAvailableCache === null) {
    await hydrateCatalogFromServer()
  }

  const rawUrls = Array.isArray(imageUrls)
    ? imageUrls.map(u => u.trim()).filter(Boolean)
    : imageUrls?.trim()
      ? [imageUrls.trim()]
      : []

  // Upload any remaining base64 data URLs to the server first
  const finalUrls: string[] = []
  for (const u of rawUrls) {
    if (u.startsWith('data:image/') && serverAvailableCache === true) {
      const up = await uploadProductImageToServer(u, newProduct.slug || newProduct.id)
      if (!up.ok || !up.url) {
        return { ok: false, error: up.error || 'Error subiendo imagen al servidor.' }
      }
      finalUrls.push(up.url)
    } else {
      finalUrls.push(u)
    }
  }

  const current = getActiveState()
  const productToSave: Product = {
    ...newProduct,
    primary_image_url: finalUrls[0] || newProduct.primary_image_url,
    images: [],
  }

  const nextState: ServerCatalogState = {
    edits: { ...current.edits },
    galleries: {
      ...current.galleries,
      ...(finalUrls.length > 0 ? { [newProduct.id]: finalUrls } : {}),
    },
    customProducts: [productToSave, ...current.customProducts],
    deletedIds: [...current.deletedIds],
  }

  return pushStateToServer(nextState)
}

export async function saveProductEdit(
  productId: string,
  updates: Partial<Product>,
  imageUrls?: string | string[]
): Promise<{ ok: boolean; syncedToServer?: boolean; error?: string }> {
  if (typeof window === 'undefined') return { ok: false, error: 'Entorno sin navegador' }

  if (serverAvailableCache === null) {
    await hydrateCatalogFromServer()
  }

  const normalizedUpdates: Partial<Product> = { ...updates }
  if (normalizedUpdates.price !== undefined && normalizedUpdates.price_bs === undefined) {
    normalizedUpdates.price_bs = Number((normalizedUpdates.price * EXCHANGE_RATE_BS).toFixed(2))
  }
  if (
    normalizedUpdates.original_price !== undefined &&
    normalizedUpdates.original_price_bs === undefined
  ) {
    normalizedUpdates.original_price_bs = Number(
      (normalizedUpdates.original_price * EXCHANGE_RATE_BS).toFixed(2)
    )
  }

  const current = getActiveState()
  const nextGalleries = { ...current.galleries }

  if (imageUrls !== undefined) {
    const rawUrls = Array.isArray(imageUrls)
      ? imageUrls.map(u => u.trim()).filter(Boolean)
      : imageUrls.trim()
        ? [imageUrls.trim()]
        : []

    const finalUrls: string[] = []
    for (const u of rawUrls) {
      if (u.startsWith('data:image/') && serverAvailableCache === true) {
        const up = await uploadProductImageToServer(u, productId)
        if (!up.ok || !up.url) {
          return { ok: false, error: up.error || 'Error subiendo imagen al servidor.' }
        }
        finalUrls.push(up.url)
      } else {
        finalUrls.push(u)
      }
    }
    nextGalleries[productId] = finalUrls
  }

  const nextState: ServerCatalogState = {
    edits: {
      ...current.edits,
      [productId]: {
        ...(current.edits[productId] || {}),
        ...normalizedUpdates,
        updated_at: new Date().toISOString(),
      },
    },
    galleries: nextGalleries,
    customProducts: [...current.customProducts],
    deletedIds: [...current.deletedIds],
  }

  return pushStateToServer(nextState)
}

export async function deleteProductById(
  productId: string
): Promise<{ ok: boolean; syncedToServer?: boolean; error?: string }> {
  if (typeof window === 'undefined') return { ok: false, error: 'Entorno sin navegador' }
  if (serverAvailableCache === null) {
    await hydrateCatalogFromServer()
  }

  const current = getActiveState()
  const nextDeleted = Array.from(new Set([...current.deletedIds, productId]))
  const nextState: ServerCatalogState = {
    edits: { ...current.edits },
    galleries: { ...current.galleries },
    customProducts: current.customProducts.filter(p => p.id !== productId),
    deletedIds: nextDeleted,
  }
  return pushStateToServer(nextState)
}

export function compressImageFileToWebp(file: File, maxDim = 960, quality = 0.82): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('No se pudo leer el archivo'))
    reader.onload = () => {
      const img = new window.Image()
      img.onerror = () => reject(new Error('Archivo de imagen inválido'))
      img.onload = () => {
        let w = img.width
        let h = img.height
        if (w > maxDim || h > maxDim) {
          if (w > h) {
            h = Math.round((h * maxDim) / w)
            w = maxDim
          } else {
            w = Math.round((w * maxDim) / h)
            h = maxDim
          }
        }
        const canvas = document.createElement('canvas')
        canvas.width = w
        canvas.height = h
        const ctx = canvas.getContext('2d')
        if (!ctx) {
          reject(new Error('No se pudo inicializar canvas'))
          return
        }
        ctx.clearRect(0, 0, w, h)
        ctx.drawImage(img, 0, 0, w, h)
        resolve(canvas.toDataURL('image/webp', quality))
      }
      img.src = reader.result as string
    }
    reader.readAsDataURL(file)
  })
}

export function useCatalogProducts() {
  const [products, setProducts] = useState<Product[]>(STATIC_PRODUCTS)
  const [serverConnected, setServerConnected] = useState<boolean | null>(serverAvailableCache)

  const refresh = useCallback(() => {
    setProducts(getMergedCatalogProducts())
    setServerConnected(serverAvailableCache)
  }, [])

  useEffect(() => {
    refresh()
    hydrateCatalogFromServer().then(connected => {
      setServerConnected(connected)
      setProducts(getMergedCatalogProducts())
    })

    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        hydrateCatalogFromServer(true).then(() => refresh())
      }
    }
    window.addEventListener('storage', refresh)
    window.addEventListener('don-bolivia-images-updated', refresh)
    window.addEventListener('don-bolivia-catalog-updated', refresh)
    window.addEventListener('pageshow', onVisibility)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      window.removeEventListener('storage', refresh)
      window.removeEventListener('don-bolivia-images-updated', refresh)
      window.removeEventListener('don-bolivia-catalog-updated', refresh)
      window.removeEventListener('pageshow', onVisibility)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [refresh])

  return { products, refresh, serverConnected }
}
