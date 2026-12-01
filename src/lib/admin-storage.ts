'use client'

import { useState, useEffect, useCallback } from 'react'
import type { Product, ProductImage } from '@/types'
import { STATIC_PRODUCTS, STATIC_BRANDS, STATIC_CATEGORIES, EXCHANGE_RATE_BS } from '@/lib/data'

export const ADMIN_IMAGE_STORAGE_KEY = 'don_bolivia_product_images_v1'
export const ADMIN_GALLERY_STORAGE_KEY = 'don_bolivia_product_galleries_v1'
export const ADMIN_CUSTOM_PRODUCTS_KEY = 'don_bolivia_custom_products_v1'
export const ADMIN_PRODUCT_EDITS_KEY = 'don_bolivia_product_edits_v1'
export const ADMIN_DELETED_IDS_KEY = 'don_bolivia_deleted_products_v1'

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

export function getStoredProductGallery(productId: string): string[] | undefined {
  if (typeof window === 'undefined') return undefined
  try {
    const rawGalleries = window.localStorage.getItem(ADMIN_GALLERY_STORAGE_KEY)
    if (rawGalleries) {
      const map = JSON.parse(rawGalleries) as Record<string, string[]>
      if (Object.prototype.hasOwnProperty.call(map, productId)) {
        return Array.isArray(map[productId]) ? map[productId].filter(Boolean) : []
      }
    }
    const rawSingle = window.localStorage.getItem(ADMIN_IMAGE_STORAGE_KEY)
    if (rawSingle) {
      const map = JSON.parse(rawSingle) as Record<string, string>
      if (map[productId]) return [map[productId]]
    }
    return undefined
  } catch {
    return undefined
  }
}

export function getMergedCatalogProducts(): Product[] {
  if (typeof window === 'undefined') return STATIC_PRODUCTS

  try {
    const rawImages = window.localStorage.getItem(ADMIN_IMAGE_STORAGE_KEY)
    const imagesMap: Record<string, string> = rawImages ? JSON.parse(rawImages) : {}

    const rawGalleries = window.localStorage.getItem(ADMIN_GALLERY_STORAGE_KEY)
    const galleriesMap: Record<string, string[]> = rawGalleries ? JSON.parse(rawGalleries) : {}

    const rawEdits = window.localStorage.getItem(ADMIN_PRODUCT_EDITS_KEY)
    const editsMap: Record<string, Partial<Product>> = rawEdits ? JSON.parse(rawEdits) : {}

    const rawCustom = window.localStorage.getItem(ADMIN_CUSTOM_PRODUCTS_KEY)
    const customList: Product[] = rawCustom ? JSON.parse(rawCustom) : []

    const rawDeleted = window.localStorage.getItem(ADMIN_DELETED_IDS_KEY)
    const deletedIds = new Set<string>(rawDeleted ? JSON.parse(rawDeleted) : [])

    const applyImages = (base: Product, merged: Product): Product => {
      if (Object.prototype.hasOwnProperty.call(galleriesMap, base.id)) {
        const urls = (galleriesMap[base.id] || []).filter(Boolean)
        merged.images = buildProductImages(base.id, merged.name, urls)
        merged.primary_image_url = urls[0]
        return merged
      }
      const single = imagesMap[base.id]
      if (single) {
        merged.images = buildProductImages(base.id, merged.name, [single])
        merged.primary_image_url = single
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

export function notifyCatalogUpdated() {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new Event('don-bolivia-images-updated'))
  window.dispatchEvent(new Event('don-bolivia-catalog-updated'))
}

export function saveNewCustomProduct(
  newProduct: Product,
  imageUrls?: string | string[]
): { ok: boolean; error?: string } {
  if (typeof window === 'undefined') return { ok: false, error: 'Entorno sin navegador' }
  const urls = Array.isArray(imageUrls)
    ? imageUrls.map(u => u.trim()).filter(Boolean)
    : imageUrls?.trim()
      ? [imageUrls.trim()]
      : []

  // Store image URLs in ADMIN_GALLERY_STORAGE_KEY only (avoid duplicating base64 in customList & imagesMap)
  const productToSave: Product = {
    ...newProduct,
    primary_image_url: urls[0] && !urls[0].startsWith('data:') ? urls[0] : newProduct.primary_image_url,
    images: [],
  }

  try {
    const rawCustom = window.localStorage.getItem(ADMIN_CUSTOM_PRODUCTS_KEY)
    const customList: Product[] = rawCustom ? JSON.parse(rawCustom) : []
    customList.unshift(productToSave)
    window.localStorage.setItem(ADMIN_CUSTOM_PRODUCTS_KEY, JSON.stringify(customList))

    if (urls.length > 0) {
      const rawGalleries = window.localStorage.getItem(ADMIN_GALLERY_STORAGE_KEY)
      const galleriesMap: Record<string, string[]> = rawGalleries ? JSON.parse(rawGalleries) : {}
      galleriesMap[newProduct.id] = urls
      window.localStorage.setItem(ADMIN_GALLERY_STORAGE_KEY, JSON.stringify(galleriesMap))
    }

    notifyCatalogUpdated()
    return { ok: true }
  } catch (err) {
    console.error('Error saving custom product to localStorage:', err)
    return {
      ok: false,
      error:
        'Espacio de almacenamiento del navegador lleno. Intenta subir menos fotos o imágenes más livianas.',
    }
  }
}

export function saveProductEdit(
  productId: string,
  updates: Partial<Product>,
  imageUrls?: string | string[]
): { ok: boolean; error?: string } {
  if (typeof window === 'undefined') return { ok: false, error: 'Entorno sin navegador' }

  try {
    const rawEdits = window.localStorage.getItem(ADMIN_PRODUCT_EDITS_KEY)
    const editsMap: Record<string, Partial<Product>> = rawEdits ? JSON.parse(rawEdits) : {}

    const normalizedUpdates: Partial<Product> = { ...updates }
    if (normalizedUpdates.price !== undefined && normalizedUpdates.price_bs === undefined) {
      normalizedUpdates.price_bs = Number((normalizedUpdates.price * EXCHANGE_RATE_BS).toFixed(2))
    }
    if (normalizedUpdates.original_price !== undefined && normalizedUpdates.original_price_bs === undefined) {
      normalizedUpdates.original_price_bs = Number((normalizedUpdates.original_price * EXCHANGE_RATE_BS).toFixed(2))
    }

    editsMap[productId] = {
      ...(editsMap[productId] || {}),
      ...normalizedUpdates,
      updated_at: new Date().toISOString(),
    }
    window.localStorage.setItem(ADMIN_PRODUCT_EDITS_KEY, JSON.stringify(editsMap))

    if (imageUrls !== undefined) {
      const urls = Array.isArray(imageUrls)
        ? imageUrls.map(u => u.trim()).filter(Boolean)
        : imageUrls.trim()
          ? [imageUrls.trim()]
          : []

      const rawGalleries = window.localStorage.getItem(ADMIN_GALLERY_STORAGE_KEY)
      const galleriesMap: Record<string, string[]> = rawGalleries ? JSON.parse(rawGalleries) : {}
      galleriesMap[productId] = urls
      window.localStorage.setItem(ADMIN_GALLERY_STORAGE_KEY, JSON.stringify(galleriesMap))

      // Clean up legacy single-image key for this product to avoid duplicating base64 data
      const rawImages = window.localStorage.getItem(ADMIN_IMAGE_STORAGE_KEY)
      if (rawImages) {
        const imagesMap: Record<string, string> = JSON.parse(rawImages)
        if (Object.prototype.hasOwnProperty.call(imagesMap, productId)) {
          delete imagesMap[productId]
          window.localStorage.setItem(ADMIN_IMAGE_STORAGE_KEY, JSON.stringify(imagesMap))
        }
      }
    }

    notifyCatalogUpdated()
    return { ok: true }
  } catch (err) {
    console.error('Error saving product edit to localStorage:', err)
    return {
      ok: false,
      error:
        'Espacio de almacenamiento del navegador lleno. Intenta quitar algunas fotos antiguas o usar URLs de imagen.',
    }
  }
}

export function compressImageFileToWebp(file: File, maxDim = 680, quality = 0.74): Promise<string> {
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

export function getAdminEditedProductIds(): Set<string> {
  if (typeof window === 'undefined') return new Set()
  const ids = new Set<string>()
  try {
    const rawGalleries = window.localStorage.getItem(ADMIN_GALLERY_STORAGE_KEY)
    if (rawGalleries) {
      Object.keys(JSON.parse(rawGalleries) || {}).forEach(id => ids.add(id))
    }
    const rawImages = window.localStorage.getItem(ADMIN_IMAGE_STORAGE_KEY)
    if (rawImages) {
      Object.keys(JSON.parse(rawImages) || {}).forEach(id => ids.add(id))
    }
    const rawEdits = window.localStorage.getItem(ADMIN_PRODUCT_EDITS_KEY)
    if (rawEdits) {
      Object.keys(JSON.parse(rawEdits) || {}).forEach(id => ids.add(id))
    }
  } catch {
    // ignore parse errors
  }
  return ids
}

export function useCatalogProducts() {
  const [products, setProducts] = useState<Product[]>(STATIC_PRODUCTS)

  const refresh = useCallback(() => {
    setProducts(getMergedCatalogProducts())
  }, [])

  useEffect(() => {
    refresh()
    const onVisibility = () => {
      if (document.visibilityState === 'visible') refresh()
    }
    window.addEventListener('storage', refresh)
    window.addEventListener('don-bolivia-images-updated', refresh)
    window.addEventListener('don-bolivia-catalog-updated', refresh)
    window.addEventListener('focus', refresh)
    window.addEventListener('pageshow', refresh)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      window.removeEventListener('storage', refresh)
      window.removeEventListener('don-bolivia-images-updated', refresh)
      window.removeEventListener('don-bolivia-catalog-updated', refresh)
      window.removeEventListener('focus', refresh)
      window.removeEventListener('pageshow', refresh)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [refresh])

  return { products, refresh }
}
