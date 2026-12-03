// Don Bolivia - Catálogo Oficial sincronizado desde Google Sheets
// Fuente: https://docs.google.com/spreadsheets/d/10CMdTQKjMuUzGU2dDLkIs4eT04pg1ZCfI0pRY3vsyAE
// Tipo de cambio aplicado en planilla: 12.05 Bs/USD
// Imágenes vacías por defecto para carga posterior desde el Dashboard de Administrador

import type { Product, Brand, Category, ProductImage, ProductSpec, Currency, AvailabilityStatus, ProductStatus } from '@/types'

export const WHATSAPP_LINK = process.env.NEXT_PUBLIC_WHATSAPP_LINK || 'https://wa.me/59179326391'
export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '59179326391'
export const EXCHANGE_RATE_BS = 12.05

export const CONTACT_INFO = {
  address: 'Buenos Aires casi Tarija #1527',
  city: 'Cochabamba',
  country: 'Bolivia',
  whatsappLink: WHATSAPP_LINK,
  whatsappNumber: WHATSAPP_NUMBER,
  mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3784.9!2d-66.15!3d-17.39!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sBuenos+Aires+casi+Tarija+1527%2C+Cochabamba!5e0!3m2!1ses!2sbo!4v1700000000000',
}

export const STATIC_BRANDS: Brand[] = [
  {
    id: 'brand-sire',
    name: 'Sire',
    slug: 'sire',
    logo_url: '/brands/sire-logo.png',
    description: 'Marcus Miller & Larry Carlton by Sire – Bajos y guitarras de alto rendimiento con electrónica activa Heritage-3 y mástiles de arce tostado.',
    active: true,
    created_at: '2026-11-17T00:00:00Z',
    updated_at: '2026-11-17T00:00:00Z',
  },
  {
    id: 'brand-donner',
    name: 'Donner',
    slug: 'donner',
    logo_url: '/brands/donner-logo.png',
    description: 'Donner – Guitarras silenciosas HUSH, pedales multiefectos, pianos digitales, baterías electrónicas y monitores personales.',
    active: true,
    created_at: '2026-11-17T00:00:00Z',
    updated_at: '2026-11-17T00:00:00Z',
  },
  {
    id: 'brand-magma',
    name: 'Magma',
    slug: 'magma',
    logo_url: '/brands/magma-logo.png',
    description: 'Magma Strings – Cuerdas profesionales y correas de cuero y polipropileno para bajo y guitarra.',
    active: true,
    created_at: '2026-11-17T00:00:00Z',
    updated_at: '2026-11-17T00:00:00Z',
  },
]

export const STATIC_CATEGORIES: Category[] = [
  {
    id: 'cat-bajos',
    name: 'Bajos',
    slug: 'bajos',
    description: 'Bajos eléctricos de 4, 5 y 6 cuerdas Marcus Miller by Sire. El precio base incluye gigbag oficial.',
    image_url: '/categories/bajos.jpg',
    active: true,
    order: 1,
    created_at: '2026-11-17T00:00:00Z',
    updated_at: '2026-11-17T00:00:00Z',
  },
  {
    id: 'cat-guitarras',
    name: 'Guitarras',
    slug: 'guitarras',
    description: 'Guitarras eléctricas Larry Carlton by Sire y guitarras viajeras/eléctricas Donner.',
    image_url: '/categories/guitarras.jpg',
    active: true,
    order: 2,
    created_at: '2026-11-17T00:00:00Z',
    updated_at: '2026-11-17T00:00:00Z',
  },
  {
    id: 'cat-pedales',
    name: 'Pedales y efectos',
    slug: 'pedales-efectos',
    description: 'Procesadores multiefectos, modeladores de amplificador y preamplificadores acústicos Donner.',
    image_url: '/categories/pedales.jpg',
    active: true,
    order: 3,
    created_at: '2026-11-17T00:00:00Z',
    updated_at: '2026-11-17T00:00:00Z',
  },
  {
    id: 'cat-accesorios',
    name: 'Accesorios',
    slug: 'accesorios',
    description: 'Encordados profesionales Magma, correas Sire y Magma, baquetas y amplificadores in-ear Donner.',
    image_url: '/categories/accesorios.jpg',
    active: true,
    order: 4,
    created_at: '2026-11-17T00:00:00Z',
    updated_at: '2026-11-17T00:00:00Z',
  },
  {
    id: 'cat-otros',
    name: 'Otros instrumentos',
    slug: 'otros-instrumentos',
    description: 'Pianos digitales, controladores MIDI y baterías electrónicas Donner.',
    image_url: '/categories/otros.jpg',
    active: true,
    order: 5,
    created_at: '2026-11-17T00:00:00Z',
    updated_at: '2026-11-17T00:00:00Z',
  },
]

const CATEGORY_SLUG_MAP: Record<string, string> = {
  'bajos': 'cat-bajos',
  'guitarras': 'cat-guitarras',
  'pedales-efectos': 'cat-pedales',
  'accesorios': 'cat-accesorios',
  'otros-instrumentos': 'cat-otros',
}

const BRAND_NAME_MAP: Record<string, string> = {
  'Sire': 'brand-sire',
  'Donner': 'brand-donner',
  'Magma': 'brand-magma',
}

interface RawProductEntry {
  id: string
  name: string
  slug: string
  brand: string
  category: string
  subcategory: string
  model: string
  description_short: string
  description_long: string
  price: number
  price_bs: number
  original_price?: number
  original_price_bs?: number
  discount_percent?: number
  savings_usd?: number
  promo_units?: number
  on_sale?: boolean
  sale_label?: string
  sale_group?: string
  currency: Currency
  availability: AvailabilityStatus
  status: ProductStatus
  featured: boolean
  specs: ProductSpec[]
  images: { url: string; alt_text: string; is_primary: boolean; order: number }[]
  source: string
  notes: string
}

const RAW_PRODUCTS: RawProductEntry[] = [
  {
    "id": "sire-d5-4c",
    "name": "Marcus Miller by Sire D5 — 4 cuerdas",
    "slug": "sire-d5-4c",
    "brand": "Sire",
    "category": "bajos",
    "subcategory": "Bajo eléctrico 4 cuerdas Marcus Miller by Sire",
    "model": "D5 · 4 cuerdas",
    "description_short": "¡Oferta Fin de Año (-29%)! Antes $850 USD · Ahora $600 USD (Bs 7,230.00). Ahorras $250 USD · 3 unidades disponibles.",
    "description_long": "Marcus Miller by Sire D5 — 4 cuerdas en promoción especial ¡Descuentazoooo! de Fin de Año en Don Bolivia. Precio regular: $850 USD (Bs 10,242.50) — Precio de oferta: $600 USD (Bs 7,230.00), ahorrando $250 USD (29% de descuento). Stock promocional limitado (3 unidades disponibles). Calibrado en nuestro showroom de Cochabamba con envíos asegurados a toda Bolivia.",
    "price": 600.0,
    "price_bs": 7230.0,
    "original_price": 850.0,
    "original_price_bs": 10242.5,
    "discount_percent": 29,
    "savings_usd": 250.0,
    "promo_units": 3,
    "on_sale": true,
    "sale_label": "D5 - 4 cuerdas",
    "sale_group": "offer-01-d5-4c",
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Modelo",
        "value": "D5 - 4 cuerdas"
      },
      {
        "key": "Precio Antes",
        "value": "$850 USD"
      },
      {
        "key": "Precio Oferta Fin de Año",
        "value": "$600 USD (Bs 7,230.00)"
      },
      {
        "key": "Descuento",
        "value": "-29% (Ahorras $250 USD)"
      },
      {
        "key": "Stock Promocional",
        "value": "3 unidades disponibles"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-d5-4c.webp",
        "alt_text": "Marcus Miller by Sire D5 — 4 cuerdas - Oferta Fin de Año Don Bolivia",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "fin_de_ano_2026_pdf",
    "notes": "Oferta Fin de Año (-29%): Antes $850 USD -> Ahora $600 USD. 3 unidades disponibles."
  },
  {
    "id": "sire-h7-guitar",
    "name": "Larry Carlton by Sire H7 — Guitarra Semi-Hollow",
    "slug": "sire-h7-guitar",
    "brand": "Sire",
    "category": "guitarras",
    "subcategory": "Guitarra eléctrica Semi-Hollow Larry Carlton by Sire",
    "model": "H7",
    "description_short": "¡Oferta Fin de Año (-26%)! Antes $1,015 USD · Ahora $750 USD (Bs 9,037.50). Ahorras $265 USD · 2 unidades disponibles.",
    "description_long": "Larry Carlton by Sire H7 — Guitarra Semi-Hollow en promoción especial ¡Descuentazoooo! de Fin de Año en Don Bolivia. Precio regular: $1,015 USD (Bs 12,230.75) — Precio de oferta: $750 USD (Bs 9,037.50), ahorrando $265 USD (26% de descuento). Stock promocional limitado (2 unidades disponibles). Calibrado en nuestro showroom de Cochabamba con envíos asegurados a toda Bolivia.",
    "price": 750.0,
    "price_bs": 9037.5,
    "original_price": 1015.0,
    "original_price_bs": 12230.75,
    "discount_percent": 26,
    "savings_usd": 265.0,
    "promo_units": 2,
    "on_sale": true,
    "sale_label": "Guitarra H7",
    "sale_group": "offer-02-h7",
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Modelo",
        "value": "Guitarra H7"
      },
      {
        "key": "Precio Antes",
        "value": "$1,015 USD"
      },
      {
        "key": "Precio Oferta Fin de Año",
        "value": "$750 USD (Bs 9,037.50)"
      },
      {
        "key": "Descuento",
        "value": "-26% (Ahorras $265 USD)"
      },
      {
        "key": "Stock Promocional",
        "value": "2 unidades disponibles"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-h7-guitar.webp",
        "alt_text": "Larry Carlton by Sire H7 — Guitarra Semi-Hollow - Oferta Fin de Año Don Bolivia",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "fin_de_ano_2026_pdf",
    "notes": "Oferta Fin de Año (-26%): Antes $1,015 USD -> Ahora $750 USD. 2 unidades disponibles."
  },
  {
    "id": "sire-p10dx-5c",
    "name": "Marcus Miller by Sire P10 DX — 5 cuerdas",
    "slug": "sire-p10dx-5c",
    "brand": "Sire",
    "category": "bajos",
    "subcategory": "Bajo eléctrico 5 cuerdas Marcus Miller by Sire",
    "model": "P10 DX · 5 cuerdas",
    "description_short": "¡Oferta Fin de Año (-20%)! Antes $2,150 USD · Ahora $1,700 USD (Bs 20,485.00). Ahorras $450 USD · 2 unidades disponibles.",
    "description_long": "Marcus Miller by Sire P10 DX — 5 cuerdas en promoción especial ¡Descuentazoooo! de Fin de Año en Don Bolivia. Precio regular: $2,150 USD (Bs 25,907.50) — Precio de oferta: $1,700 USD (Bs 20,485.00), ahorrando $450 USD (20% de descuento). Stock promocional limitado (2 unidades disponibles). Calibrado en nuestro showroom de Cochabamba con envíos asegurados a toda Bolivia.",
    "price": 1700.0,
    "price_bs": 20485.0,
    "original_price": 2150.0,
    "original_price_bs": 25907.5,
    "discount_percent": 20,
    "savings_usd": 450.0,
    "promo_units": 2,
    "on_sale": true,
    "sale_label": "P10 DX - 5 cuerdas",
    "sale_group": "offer-03-p10dx-5c",
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Modelo",
        "value": "P10 DX - 5 cuerdas"
      },
      {
        "key": "Precio Antes",
        "value": "$2,150 USD"
      },
      {
        "key": "Precio Oferta Fin de Año",
        "value": "$1,700 USD (Bs 20,485.00)"
      },
      {
        "key": "Descuento",
        "value": "-20% (Ahorras $450 USD)"
      },
      {
        "key": "Stock Promocional",
        "value": "2 unidades disponibles"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-p10dx-5c.webp",
        "alt_text": "Marcus Miller by Sire P10 DX — 5 cuerdas - Oferta Fin de Año Don Bolivia",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "fin_de_ano_2026_pdf",
    "notes": "Oferta Fin de Año (-20%): Antes $2,150 USD -> Ahora $1,700 USD. 2 unidades disponibles."
  },
  {
    "id": "sire-p5-5c",
    "name": "Marcus Miller by Sire P5 — 5 cuerdas",
    "slug": "sire-p5-5c",
    "brand": "Sire",
    "category": "bajos",
    "subcategory": "Bajo eléctrico 5 cuerdas Marcus Miller by Sire",
    "model": "P5 · 5 cuerdas",
    "description_short": "¡Oferta Fin de Año (-27%)! Antes $960 USD · Ahora $700 USD (Bs 8,435.00). Ahorras $260 USD · 4 unidades disponibles.",
    "description_long": "Marcus Miller by Sire P5 — 5 cuerdas en promoción especial ¡Descuentazoooo! de Fin de Año en Don Bolivia. Precio regular: $960 USD (Bs 11,568.00) — Precio de oferta: $700 USD (Bs 8,435.00), ahorrando $260 USD (27% de descuento). Stock promocional limitado (4 unidades disponibles). Calibrado en nuestro showroom de Cochabamba con envíos asegurados a toda Bolivia.",
    "price": 700.0,
    "price_bs": 8435.0,
    "original_price": 960.0,
    "original_price_bs": 11568.0,
    "discount_percent": 27,
    "savings_usd": 260.0,
    "promo_units": 4,
    "on_sale": true,
    "sale_label": "P5 - 5 cuerdas",
    "sale_group": "offer-04-p5-5c",
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Modelo",
        "value": "P5 - 5 cuerdas"
      },
      {
        "key": "Precio Antes",
        "value": "$960 USD"
      },
      {
        "key": "Precio Oferta Fin de Año",
        "value": "$700 USD (Bs 8,435.00)"
      },
      {
        "key": "Descuento",
        "value": "-27% (Ahorras $260 USD)"
      },
      {
        "key": "Stock Promocional",
        "value": "4 unidades disponibles"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-p5-5c.webp",
        "alt_text": "Marcus Miller by Sire P5 — 5 cuerdas - Oferta Fin de Año Don Bolivia",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "fin_de_ano_2026_pdf",
    "notes": "Oferta Fin de Año (-27%): Antes $960 USD -> Ahora $700 USD. 4 unidades disponibles."
  },
  {
    "id": "sire-v10dx-4c",
    "name": "Marcus Miller by Sire V10 DX — 4 cuerdas",
    "slug": "sire-v10dx-4c",
    "brand": "Sire",
    "category": "bajos",
    "subcategory": "Bajo eléctrico 4 cuerdas Marcus Miller by Sire",
    "model": "V10 DX · 4 cuerdas",
    "description_short": "¡Oferta Fin de Año (-23%)! Antes $1,950 USD · Ahora $1,500 USD (Bs 18,075.00). Ahorras $450 USD · 2 unidades disponibles.",
    "description_long": "Marcus Miller by Sire V10 DX — 4 cuerdas en promoción especial ¡Descuentazoooo! de Fin de Año en Don Bolivia. Precio regular: $1,950 USD (Bs 23,497.50) — Precio de oferta: $1,500 USD (Bs 18,075.00), ahorrando $450 USD (23% de descuento). Stock promocional limitado (2 unidades disponibles). Calibrado en nuestro showroom de Cochabamba con envíos asegurados a toda Bolivia.",
    "price": 1500.0,
    "price_bs": 18075.0,
    "original_price": 1950.0,
    "original_price_bs": 23497.5,
    "discount_percent": 23,
    "savings_usd": 450.0,
    "promo_units": 2,
    "on_sale": true,
    "sale_label": "V10 DX - 4 cuerdas",
    "sale_group": "offer-05-v10dx-4c",
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Modelo",
        "value": "V10 DX - 4 cuerdas"
      },
      {
        "key": "Precio Antes",
        "value": "$1,950 USD"
      },
      {
        "key": "Precio Oferta Fin de Año",
        "value": "$1,500 USD (Bs 18,075.00)"
      },
      {
        "key": "Descuento",
        "value": "-23% (Ahorras $450 USD)"
      },
      {
        "key": "Stock Promocional",
        "value": "2 unidades disponibles"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-v10dx-4c.webp",
        "alt_text": "Marcus Miller by Sire V10 DX — 4 cuerdas - Oferta Fin de Año Don Bolivia",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "fin_de_ano_2026_pdf",
    "notes": "Oferta Fin de Año (-23%): Antes $1,950 USD -> Ahora $1,500 USD. 2 unidades disponibles."
  },
  {
    "id": "sire-v10dx-5c",
    "name": "Marcus Miller by Sire V10 DX — 5 cuerdas",
    "slug": "sire-v10dx-5c",
    "brand": "Sire",
    "category": "bajos",
    "subcategory": "Bajo eléctrico 5 cuerdas Marcus Miller by Sire",
    "model": "V10 DX · 5 cuerdas",
    "description_short": "¡Oferta Fin de Año (-20%)! Antes $2,150 USD · Ahora $1,700 USD (Bs 20,485.00). Ahorras $450 USD · 2 unidades disponibles.",
    "description_long": "Marcus Miller by Sire V10 DX — 5 cuerdas en promoción especial ¡Descuentazoooo! de Fin de Año en Don Bolivia. Precio regular: $2,150 USD (Bs 25,907.50) — Precio de oferta: $1,700 USD (Bs 20,485.00), ahorrando $450 USD (20% de descuento). Stock promocional limitado (2 unidades disponibles). Calibrado en nuestro showroom de Cochabamba con envíos asegurados a toda Bolivia.",
    "price": 1700.0,
    "price_bs": 20485.0,
    "original_price": 2150.0,
    "original_price_bs": 25907.5,
    "discount_percent": 20,
    "savings_usd": 450.0,
    "promo_units": 2,
    "on_sale": true,
    "sale_label": "V10 DX - 5 cuerdas",
    "sale_group": "offer-06-v10dx-5c",
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Modelo",
        "value": "V10 DX - 5 cuerdas"
      },
      {
        "key": "Precio Antes",
        "value": "$2,150 USD"
      },
      {
        "key": "Precio Oferta Fin de Año",
        "value": "$1,700 USD (Bs 20,485.00)"
      },
      {
        "key": "Descuento",
        "value": "-20% (Ahorras $450 USD)"
      },
      {
        "key": "Stock Promocional",
        "value": "2 unidades disponibles"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-v10dx-5c.webp",
        "alt_text": "Marcus Miller by Sire V10 DX — 5 cuerdas - Oferta Fin de Año Don Bolivia",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "fin_de_ano_2026_pdf",
    "notes": "Oferta Fin de Año (-20%): Antes $2,150 USD -> Ahora $1,700 USD. 2 unidades disponibles."
  },
  {
    "id": "sire-m2-4c",
    "name": "Marcus Miller by Sire M2 — 4 cuerdas",
    "slug": "sire-m2-4c",
    "brand": "Sire",
    "category": "bajos",
    "subcategory": "Bajo eléctrico 4 cuerdas Marcus Miller by Sire",
    "model": "M2 · 4 cuerdas",
    "description_short": "¡Oferta Fin de Año (-15%)! Antes $745 USD · Ahora $630 USD (Bs 7,591.50). Ahorras $115 USD · 4 unidades disponibles.",
    "description_long": "Marcus Miller by Sire M2 — 4 cuerdas en promoción especial ¡Descuentazoooo! de Fin de Año en Don Bolivia. Precio regular: $745 USD (Bs 8,977.25) — Precio de oferta: $630 USD (Bs 7,591.50), ahorrando $115 USD (15% de descuento). Stock promocional limitado (4 unidades disponibles). Calibrado en nuestro showroom de Cochabamba con envíos asegurados a toda Bolivia.",
    "price": 630.0,
    "price_bs": 7591.5,
    "original_price": 745.0,
    "original_price_bs": 8977.25,
    "discount_percent": 15,
    "savings_usd": 115.0,
    "promo_units": 4,
    "on_sale": true,
    "sale_label": "M2 - 4 cuerdas",
    "sale_group": "offer-07-m2-4c",
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Modelo",
        "value": "M2 - 4 cuerdas"
      },
      {
        "key": "Precio Antes",
        "value": "$745 USD"
      },
      {
        "key": "Precio Oferta Fin de Año",
        "value": "$630 USD (Bs 7,591.50)"
      },
      {
        "key": "Descuento",
        "value": "-15% (Ahorras $115 USD)"
      },
      {
        "key": "Stock Promocional",
        "value": "4 unidades disponibles"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-m2-4c.webp",
        "alt_text": "Marcus Miller by Sire M2 — 4 cuerdas - Oferta Fin de Año Don Bolivia",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "fin_de_ano_2026_pdf",
    "notes": "Oferta Fin de Año (-15%): Antes $745 USD -> Ahora $630 USD. 4 unidades disponibles."
  },
  {
    "id": "sire-s7-vintage-guitar",
    "name": "Larry Carlton by Sire S7 Vintage — Guitarra Eléctrica",
    "slug": "sire-s7-vintage-guitar",
    "brand": "Sire",
    "category": "guitarras",
    "subcategory": "Guitarra eléctrica Larry Carlton by Sire",
    "model": "S7 Vintage",
    "description_short": "¡Oferta Fin de Año (-12%)! Antes $955 USD · Ahora $840 USD (Bs 10,122.00). Ahorras $115 USD · 1 unidad disponible.",
    "description_long": "Larry Carlton by Sire S7 Vintage — Guitarra Eléctrica en promoción especial ¡Descuentazoooo! de Fin de Año en Don Bolivia. Precio regular: $955 USD (Bs 11,507.75) — Precio de oferta: $840 USD (Bs 10,122.00), ahorrando $115 USD (12% de descuento). Stock promocional limitado (1 unidad disponible). Calibrado en nuestro showroom de Cochabamba con envíos asegurados a toda Bolivia.",
    "price": 840.0,
    "price_bs": 10122.0,
    "original_price": 955.0,
    "original_price_bs": 11507.75,
    "discount_percent": 12,
    "savings_usd": 115.0,
    "promo_units": 1,
    "on_sale": true,
    "sale_label": "Guitarra S7 Vintage",
    "sale_group": "offer-13-s7-vintage",
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Modelo",
        "value": "Guitarra S7 Vintage"
      },
      {
        "key": "Precio Antes",
        "value": "$955 USD"
      },
      {
        "key": "Precio Oferta Fin de Año",
        "value": "$840 USD (Bs 10,122.00)"
      },
      {
        "key": "Descuento",
        "value": "-12% (Ahorras $115 USD)"
      },
      {
        "key": "Stock Promocional",
        "value": "1 unidad disponible"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-s7-vintage-guitar.webp",
        "alt_text": "Larry Carlton by Sire S7 Vintage — Guitarra Eléctrica - Oferta Fin de Año Don Bolivia",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "fin_de_ano_2026_pdf",
    "notes": "Oferta Fin de Año (-12%): Antes $955 USD -> Ahora $840 USD. 1 unidad disponible."
  },
  {
    "id": "sire-t7-fm-guitar",
    "name": "Larry Carlton by Sire T7 FM — Guitarra Eléctrica",
    "slug": "sire-t7-fm-guitar",
    "brand": "Sire",
    "category": "guitarras",
    "subcategory": "Guitarra eléctrica Larry Carlton by Sire",
    "model": "T7 FM",
    "description_short": "¡Oferta Fin de Año (-15%)! Antes $1,015 USD · Ahora $860 USD (Bs 10,363.00). Ahorras $155 USD · 1 unidad disponible.",
    "description_long": "Larry Carlton by Sire T7 FM — Guitarra Eléctrica en promoción especial ¡Descuentazoooo! de Fin de Año en Don Bolivia. Precio regular: $1,015 USD (Bs 12,230.75) — Precio de oferta: $860 USD (Bs 10,363.00), ahorrando $155 USD (15% de descuento). Stock promocional limitado (1 unidad disponible). Calibrado en nuestro showroom de Cochabamba con envíos asegurados a toda Bolivia.",
    "price": 860.0,
    "price_bs": 10363.0,
    "original_price": 1015.0,
    "original_price_bs": 12230.75,
    "discount_percent": 15,
    "savings_usd": 155.0,
    "promo_units": 1,
    "on_sale": true,
    "sale_label": "Guitarra T7 FM",
    "sale_group": "offer-14-t7-fm",
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Modelo",
        "value": "Guitarra T7 FM"
      },
      {
        "key": "Precio Antes",
        "value": "$1,015 USD"
      },
      {
        "key": "Precio Oferta Fin de Año",
        "value": "$860 USD (Bs 10,363.00)"
      },
      {
        "key": "Descuento",
        "value": "-15% (Ahorras $155 USD)"
      },
      {
        "key": "Stock Promocional",
        "value": "1 unidad disponible"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-t7-fm-guitar.webp",
        "alt_text": "Larry Carlton by Sire T7 FM — Guitarra Eléctrica - Oferta Fin de Año Don Bolivia",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "fin_de_ano_2026_pdf",
    "notes": "Oferta Fin de Año (-15%): Antes $1,015 USD -> Ahora $860 USD. 1 unidad disponible."
  },
  {
    "id": "sire-v3p-4c",
    "name": "Marcus Miller by Sire V3P — 4 cuerdas",
    "slug": "sire-v3p-4c",
    "brand": "Sire",
    "category": "bajos",
    "subcategory": "Bajo eléctrico pasivo 4 cuerdas Marcus Miller by Sire",
    "model": "V3P · 4 cuerdas",
    "description_short": "¡Oferta Fin de Año (-10%)! Antes $705 USD · Ahora $630 USD (Bs 7,591.50). Ahorras $75 USD · 1 unidad disponible.",
    "description_long": "Marcus Miller by Sire V3P — 4 cuerdas en promoción especial ¡Descuentazoooo! de Fin de Año en Don Bolivia. Precio regular: $705 USD (Bs 8,495.25) — Precio de oferta: $630 USD (Bs 7,591.50), ahorrando $75 USD (10% de descuento). Stock promocional limitado (1 unidad disponible). Calibrado en nuestro showroom de Cochabamba con envíos asegurados a toda Bolivia.",
    "price": 630.0,
    "price_bs": 7591.5,
    "original_price": 705.0,
    "original_price_bs": 8495.25,
    "discount_percent": 10,
    "savings_usd": 75.0,
    "promo_units": 1,
    "on_sale": true,
    "sale_label": "V3P - 4 cuerdas",
    "sale_group": "offer-17-v3p-4c",
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Modelo",
        "value": "V3P - 4 cuerdas"
      },
      {
        "key": "Precio Antes",
        "value": "$705 USD"
      },
      {
        "key": "Precio Oferta Fin de Año",
        "value": "$630 USD (Bs 7,591.50)"
      },
      {
        "key": "Descuento",
        "value": "-10% (Ahorras $75 USD)"
      },
      {
        "key": "Stock Promocional",
        "value": "1 unidad disponible"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-v3p-4c.webp",
        "alt_text": "Marcus Miller by Sire V3P — 4 cuerdas - Oferta Fin de Año Don Bolivia",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "fin_de_ano_2026_pdf",
    "notes": "Oferta Fin de Año (-10%): Antes $705 USD -> Ahora $630 USD. 1 unidad disponible."
  },
  {
    "id": "sire-v3p-5c",
    "name": "Marcus Miller by Sire V3P — 5 cuerdas",
    "slug": "sire-v3p-5c",
    "brand": "Sire",
    "category": "bajos",
    "subcategory": "Bajo eléctrico pasivo 5 cuerdas Marcus Miller by Sire",
    "model": "V3P · 5 cuerdas",
    "description_short": "¡Oferta Fin de Año (-10%)! Antes $785 USD · Ahora $700 USD (Bs 8,435.00). Ahorras $85 USD · 1 unidad disponible.",
    "description_long": "Marcus Miller by Sire V3P — 5 cuerdas en promoción especial ¡Descuentazoooo! de Fin de Año en Don Bolivia. Precio regular: $785 USD (Bs 9,459.25) — Precio de oferta: $700 USD (Bs 8,435.00), ahorrando $85 USD (10% de descuento). Stock promocional limitado (1 unidad disponible). Calibrado en nuestro showroom de Cochabamba con envíos asegurados a toda Bolivia.",
    "price": 700.0,
    "price_bs": 8435.0,
    "original_price": 785.0,
    "original_price_bs": 9459.25,
    "discount_percent": 10,
    "savings_usd": 85.0,
    "promo_units": 1,
    "on_sale": true,
    "sale_label": "V3P - 5 cuerdas",
    "sale_group": "offer-18-v3p-5c",
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Modelo",
        "value": "V3P - 5 cuerdas"
      },
      {
        "key": "Precio Antes",
        "value": "$785 USD"
      },
      {
        "key": "Precio Oferta Fin de Año",
        "value": "$700 USD (Bs 8,435.00)"
      },
      {
        "key": "Descuento",
        "value": "-10% (Ahorras $85 USD)"
      },
      {
        "key": "Stock Promocional",
        "value": "1 unidad disponible"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-v3p-5c.webp",
        "alt_text": "Marcus Miller by Sire V3P — 5 cuerdas - Oferta Fin de Año Don Bolivia",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "fin_de_ano_2026_pdf",
    "notes": "Oferta Fin de Año (-10%): Antes $785 USD -> Ahora $700 USD. 1 unidad disponible."
  },
  {
    "id": "sire-v5-4c",
    "name": "Marcus Miller by Sire V5 — 4 cuerdas",
    "slug": "sire-v5-4c",
    "brand": "Sire",
    "category": "bajos",
    "subcategory": "Bajo eléctrico 4 cuerdas Marcus Miller by Sire",
    "model": "V5 · 4 cuerdas",
    "description_short": "¡Oferta Fin de Año (-11%)! Antes $850 USD · Ahora $750 USD (Bs 9,037.50). Ahorras $100 USD · 1 unidad disponible.",
    "description_long": "Marcus Miller by Sire V5 — 4 cuerdas en promoción especial ¡Descuentazoooo! de Fin de Año en Don Bolivia. Precio regular: $850 USD (Bs 10,242.50) — Precio de oferta: $750 USD (Bs 9,037.50), ahorrando $100 USD (11% de descuento). Stock promocional limitado (1 unidad disponible). Calibrado en nuestro showroom de Cochabamba con envíos asegurados a toda Bolivia.",
    "price": 750.0,
    "price_bs": 9037.5,
    "original_price": 850.0,
    "original_price_bs": 10242.5,
    "discount_percent": 11,
    "savings_usd": 100.0,
    "promo_units": 1,
    "on_sale": true,
    "sale_label": "V5 - 4 cuerdas",
    "sale_group": "offer-20-v5-4c",
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Modelo",
        "value": "V5 - 4 cuerdas"
      },
      {
        "key": "Precio Antes",
        "value": "$850 USD"
      },
      {
        "key": "Precio Oferta Fin de Año",
        "value": "$750 USD (Bs 9,037.50)"
      },
      {
        "key": "Descuento",
        "value": "-11% (Ahorras $100 USD)"
      },
      {
        "key": "Stock Promocional",
        "value": "1 unidad disponible"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-v5-4c.webp",
        "alt_text": "Marcus Miller by Sire V5 — 4 cuerdas - Oferta Fin de Año Don Bolivia",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "fin_de_ano_2026_pdf",
    "notes": "Oferta Fin de Año (-11%): Antes $850 USD -> Ahora $750 USD. 1 unidad disponible."
  },
  {
    "id": "sire-v5r-4c",
    "name": "Marcus Miller by Sire V5R — 4 cuerdas",
    "slug": "sire-v5r-4c",
    "brand": "Sire",
    "category": "bajos",
    "subcategory": "Bajo eléctrico 4 cuerdas Marcus Miller by Sire",
    "model": "V5R · 4 cuerdas",
    "description_short": "¡Oferta Fin de Año (-11%)! Antes $850 USD · Ahora $750 USD (Bs 9,037.50). Ahorras $100 USD · 1 unidad disponible.",
    "description_long": "Marcus Miller by Sire V5R — 4 cuerdas en promoción especial ¡Descuentazoooo! de Fin de Año en Don Bolivia. Precio regular: $850 USD (Bs 10,242.50) — Precio de oferta: $750 USD (Bs 9,037.50), ahorrando $100 USD (11% de descuento). Stock promocional limitado (1 unidad disponible). Calibrado en nuestro showroom de Cochabamba con envíos asegurados a toda Bolivia.",
    "price": 750.0,
    "price_bs": 9037.5,
    "original_price": 850.0,
    "original_price_bs": 10242.5,
    "discount_percent": 11,
    "savings_usd": 100.0,
    "promo_units": 1,
    "on_sale": true,
    "sale_label": "V5R - 4 cuerdas",
    "sale_group": "offer-21-v5r-4c",
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Modelo",
        "value": "V5R - 4 cuerdas"
      },
      {
        "key": "Precio Antes",
        "value": "$850 USD"
      },
      {
        "key": "Precio Oferta Fin de Año",
        "value": "$750 USD (Bs 9,037.50)"
      },
      {
        "key": "Descuento",
        "value": "-11% (Ahorras $100 USD)"
      },
      {
        "key": "Stock Promocional",
        "value": "1 unidad disponible"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-v5r-4c.webp",
        "alt_text": "Marcus Miller by Sire V5R — 4 cuerdas - Oferta Fin de Año Don Bolivia",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "fin_de_ano_2026_pdf",
    "notes": "Oferta Fin de Año (-11%): Antes $850 USD -> Ahora $750 USD. 1 unidad disponible."
  },
  {
    "id": "sire-v7-alder-5-2nd-gen-bk",
    "name": "Marcus Miller by Sire V7 ALDER-5 (2nd Gen) — BK",
    "slug": "sire-v7-alder-5-2nd-gen-bk",
    "brand": "Sire",
    "category": "bajos",
    "subcategory": "Bajo eléctrico 5 cuerdas Marcus Miller by Sire",
    "model": "V7 ALDER-5 (2nd Gen) · BK",
    "description_short": "Bajo eléctrico 5 cuerdas Marcus Miller by Sire en acabado Black (BK). Precio base con gigbag: $1,355.00 USD (Bs 16,327.75) · Sin gigbag: $1,285.00 USD (Bs 15,484.25).",
    "description_long": "Marcus Miller by Sire V7 ALDER-5 (2nd Gen) — BK disponible en el catálogo oficial de Don Bolivia. Bajo eléctrico 5 cuerdas Marcus Miller by Sire en acabado Black (BK). Precio base con gigbag: $1,355.00 USD (Bs 16,327.75) · Sin gigbag: $1,285.00 USD (Bs 15,484.25).",
    "price": 1355.0,
    "price_bs": 16327.75,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Línea",
        "value": "Marcus Miller by Sire"
      },
      {
        "key": "Modelo",
        "value": "V7 ALDER-5 (2nd Gen)"
      },
      {
        "key": "Acabado / Color",
        "value": "Black (BK)"
      },
      {
        "key": "Precio base USD (con gigbag)",
        "value": "$1,355.00 USD"
      },
      {
        "key": "Precio base Bs (TC 12.05)",
        "value": "Bs 16,327.75"
      },
      {
        "key": "Precio sin gigbag USD",
        "value": "$1,285.00 USD (-$70 USD)"
      },
      {
        "key": "Precio sin gigbag Bs",
        "value": "Bs 15,484.25"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-v7-alder-5-2nd-gen-bk.webp",
        "alt_text": "Marcus Miller by Sire V7 ALDER-5 (2nd Gen) — BK - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_sire_2026",
    "notes": "Incluye gigbag en precio base ($1,355.00 USD / Bs 16,327.75). Opción sin gigbag: $1,285.00 USD (Bs 15,484.25). Existencias por confirmar antes de ofrecer."
  },
  {
    "id": "sire-v7-alder-5-2nd-gen-ts",
    "name": "Marcus Miller by Sire V7 ALDER-5 (2nd Gen) — TS",
    "slug": "sire-v7-alder-5-2nd-gen-ts",
    "brand": "Sire",
    "category": "bajos",
    "subcategory": "Bajo eléctrico 5 cuerdas Marcus Miller by Sire",
    "model": "V7 ALDER-5 (2nd Gen) · TS",
    "description_short": "Bajo eléctrico 5 cuerdas Marcus Miller by Sire en acabado Tobacco Sunburst (TS). Precio base con gigbag: $1,355.00 USD (Bs 16,327.75) · Sin gigbag: $1,285.00 USD (Bs 15,484.25).",
    "description_long": "Marcus Miller by Sire V7 ALDER-5 (2nd Gen) — TS disponible en el catálogo oficial de Don Bolivia. Bajo eléctrico 5 cuerdas Marcus Miller by Sire en acabado Tobacco Sunburst (TS). Precio base con gigbag: $1,355.00 USD (Bs 16,327.75) · Sin gigbag: $1,285.00 USD (Bs 15,484.25).",
    "price": 1355.0,
    "price_bs": 16327.75,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Línea",
        "value": "Marcus Miller by Sire"
      },
      {
        "key": "Modelo",
        "value": "V7 ALDER-5 (2nd Gen)"
      },
      {
        "key": "Acabado / Color",
        "value": "Tobacco Sunburst (TS)"
      },
      {
        "key": "Precio base USD (con gigbag)",
        "value": "$1,355.00 USD"
      },
      {
        "key": "Precio base Bs (TC 12.05)",
        "value": "Bs 16,327.75"
      },
      {
        "key": "Precio sin gigbag USD",
        "value": "$1,285.00 USD (-$70 USD)"
      },
      {
        "key": "Precio sin gigbag Bs",
        "value": "Bs 15,484.25"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-v7-alder-5-2nd-gen-ts.webp",
        "alt_text": "Marcus Miller by Sire V7 ALDER-5 (2nd Gen) — TS - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_sire_2026",
    "notes": "Incluye gigbag en precio base ($1,355.00 USD / Bs 16,327.75). Opción sin gigbag: $1,285.00 USD (Bs 15,484.25). Existencias por confirmar antes de ofrecer."
  },
  {
    "id": "sire-v7-alder-5-2nd-gen-awh",
    "name": "Marcus Miller by Sire V7 ALDER-5 (2nd Gen) — AWH",
    "slug": "sire-v7-alder-5-2nd-gen-awh",
    "brand": "Sire",
    "category": "bajos",
    "subcategory": "Bajo eléctrico 5 cuerdas Marcus Miller by Sire",
    "model": "V7 ALDER-5 (2nd Gen) · AWH",
    "description_short": "Bajo eléctrico 5 cuerdas Marcus Miller by Sire en acabado Antique White (AWH). Precio base con gigbag: $1,355.00 USD (Bs 16,327.75) · Sin gigbag: $1,285.00 USD (Bs 15,484.25).",
    "description_long": "Marcus Miller by Sire V7 ALDER-5 (2nd Gen) — AWH disponible en el catálogo oficial de Don Bolivia. Bajo eléctrico 5 cuerdas Marcus Miller by Sire en acabado Antique White (AWH). Precio base con gigbag: $1,355.00 USD (Bs 16,327.75) · Sin gigbag: $1,285.00 USD (Bs 15,484.25).",
    "price": 1355.0,
    "price_bs": 16327.75,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Línea",
        "value": "Marcus Miller by Sire"
      },
      {
        "key": "Modelo",
        "value": "V7 ALDER-5 (2nd Gen)"
      },
      {
        "key": "Acabado / Color",
        "value": "Antique White (AWH)"
      },
      {
        "key": "Precio base USD (con gigbag)",
        "value": "$1,355.00 USD"
      },
      {
        "key": "Precio base Bs (TC 12.05)",
        "value": "Bs 16,327.75"
      },
      {
        "key": "Precio sin gigbag USD",
        "value": "$1,285.00 USD (-$70 USD)"
      },
      {
        "key": "Precio sin gigbag Bs",
        "value": "Bs 15,484.25"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-v7-alder-5-2nd-gen-awh.webp",
        "alt_text": "Marcus Miller by Sire V7 ALDER-5 (2nd Gen) — AWH - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_sire_2026",
    "notes": "Incluye gigbag en precio base ($1,355.00 USD / Bs 16,327.75). Opción sin gigbag: $1,285.00 USD (Bs 15,484.25). Existencias por confirmar antes de ofrecer."
  },
  {
    "id": "sire-v7-alder-5-2nd-gen-lpb",
    "name": "Marcus Miller by Sire V7 ALDER-5 (2nd Gen) — LPB",
    "slug": "sire-v7-alder-5-2nd-gen-lpb",
    "brand": "Sire",
    "category": "bajos",
    "subcategory": "Bajo eléctrico 5 cuerdas Marcus Miller by Sire",
    "model": "V7 ALDER-5 (2nd Gen) · LPB",
    "description_short": "Bajo eléctrico 5 cuerdas Marcus Miller by Sire en acabado Lake Placid Blue (LPB). Precio base con gigbag: $1,355.00 USD (Bs 16,327.75) · Sin gigbag: $1,285.00 USD (Bs 15,484.25).",
    "description_long": "Marcus Miller by Sire V7 ALDER-5 (2nd Gen) — LPB disponible en el catálogo oficial de Don Bolivia. Bajo eléctrico 5 cuerdas Marcus Miller by Sire en acabado Lake Placid Blue (LPB). Precio base con gigbag: $1,355.00 USD (Bs 16,327.75) · Sin gigbag: $1,285.00 USD (Bs 15,484.25).",
    "price": 1355.0,
    "price_bs": 16327.75,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Línea",
        "value": "Marcus Miller by Sire"
      },
      {
        "key": "Modelo",
        "value": "V7 ALDER-5 (2nd Gen)"
      },
      {
        "key": "Acabado / Color",
        "value": "Lake Placid Blue (LPB)"
      },
      {
        "key": "Precio base USD (con gigbag)",
        "value": "$1,355.00 USD"
      },
      {
        "key": "Precio base Bs (TC 12.05)",
        "value": "Bs 16,327.75"
      },
      {
        "key": "Precio sin gigbag USD",
        "value": "$1,285.00 USD (-$70 USD)"
      },
      {
        "key": "Precio sin gigbag Bs",
        "value": "Bs 15,484.25"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-v7-alder-5-2nd-gen-lpb.webp",
        "alt_text": "Marcus Miller by Sire V7 ALDER-5 (2nd Gen) — LPB - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_sire_2026",
    "notes": "Incluye gigbag en precio base ($1,355.00 USD / Bs 16,327.75). Opción sin gigbag: $1,285.00 USD (Bs 15,484.25). Existencias por confirmar antes de ofrecer."
  },
  {
    "id": "sire-v7-vintage-alder-5-2nd-gen-bk",
    "name": "Marcus Miller by Sire V7 VINTAGE ALDER-5 (2nd Gen) — BK",
    "slug": "sire-v7-vintage-alder-5-2nd-gen-bk",
    "brand": "Sire",
    "category": "bajos",
    "subcategory": "Bajo eléctrico 5 cuerdas Marcus Miller by Sire",
    "model": "V7 VINTAGE ALDER-5 (2nd Gen) · BK",
    "description_short": "Bajo eléctrico 5 cuerdas Marcus Miller by Sire en acabado Black (BK). Precio base con gigbag: $1,385.00 USD (Bs 16,689.25) · Sin gigbag: $1,315.00 USD (Bs 15,845.75).",
    "description_long": "Marcus Miller by Sire V7 VINTAGE ALDER-5 (2nd Gen) — BK disponible en el catálogo oficial de Don Bolivia. Bajo eléctrico 5 cuerdas Marcus Miller by Sire en acabado Black (BK). Precio base con gigbag: $1,385.00 USD (Bs 16,689.25) · Sin gigbag: $1,315.00 USD (Bs 15,845.75).",
    "price": 1385.0,
    "price_bs": 16689.25,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Línea",
        "value": "Marcus Miller by Sire"
      },
      {
        "key": "Modelo",
        "value": "V7 VINTAGE ALDER-5 (2nd Gen)"
      },
      {
        "key": "Acabado / Color",
        "value": "Black (BK)"
      },
      {
        "key": "Precio base USD (con gigbag)",
        "value": "$1,385.00 USD"
      },
      {
        "key": "Precio base Bs (TC 12.05)",
        "value": "Bs 16,689.25"
      },
      {
        "key": "Precio sin gigbag USD",
        "value": "$1,315.00 USD (-$70 USD)"
      },
      {
        "key": "Precio sin gigbag Bs",
        "value": "Bs 15,845.75"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-v7-vintage-alder-5-2nd-gen-bk.webp",
        "alt_text": "Marcus Miller by Sire V7 VINTAGE ALDER-5 (2nd Gen) — BK - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_sire_2026",
    "notes": "Incluye gigbag en precio base ($1,385.00 USD / Bs 16,689.25). Opción sin gigbag: $1,315.00 USD (Bs 15,845.75). Existencias por confirmar antes de ofrecer."
  },
  {
    "id": "sire-v7-vintage-alder-5-2nd-gen-ts",
    "name": "Marcus Miller by Sire V7 VINTAGE ALDER-5 (2nd Gen) — TS",
    "slug": "sire-v7-vintage-alder-5-2nd-gen-ts",
    "brand": "Sire",
    "category": "bajos",
    "subcategory": "Bajo eléctrico 5 cuerdas Marcus Miller by Sire",
    "model": "V7 VINTAGE ALDER-5 (2nd Gen) · TS",
    "description_short": "Bajo eléctrico 5 cuerdas Marcus Miller by Sire en acabado Tobacco Sunburst (TS). Precio base con gigbag: $1,385.00 USD (Bs 16,689.25) · Sin gigbag: $1,315.00 USD (Bs 15,845.75).",
    "description_long": "Marcus Miller by Sire V7 VINTAGE ALDER-5 (2nd Gen) — TS disponible en el catálogo oficial de Don Bolivia. Bajo eléctrico 5 cuerdas Marcus Miller by Sire en acabado Tobacco Sunburst (TS). Precio base con gigbag: $1,385.00 USD (Bs 16,689.25) · Sin gigbag: $1,315.00 USD (Bs 15,845.75).",
    "price": 1385.0,
    "price_bs": 16689.25,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Línea",
        "value": "Marcus Miller by Sire"
      },
      {
        "key": "Modelo",
        "value": "V7 VINTAGE ALDER-5 (2nd Gen)"
      },
      {
        "key": "Acabado / Color",
        "value": "Tobacco Sunburst (TS)"
      },
      {
        "key": "Precio base USD (con gigbag)",
        "value": "$1,385.00 USD"
      },
      {
        "key": "Precio base Bs (TC 12.05)",
        "value": "Bs 16,689.25"
      },
      {
        "key": "Precio sin gigbag USD",
        "value": "$1,315.00 USD (-$70 USD)"
      },
      {
        "key": "Precio sin gigbag Bs",
        "value": "Bs 15,845.75"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-v7-vintage-alder-5-2nd-gen-ts.webp",
        "alt_text": "Marcus Miller by Sire V7 VINTAGE ALDER-5 (2nd Gen) — TS - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_sire_2026",
    "notes": "Incluye gigbag en precio base ($1,385.00 USD / Bs 16,689.25). Opción sin gigbag: $1,315.00 USD (Bs 15,845.75). Existencias por confirmar antes de ofrecer."
  },
  {
    "id": "sire-v7-vintage-swamp-ash-5-2nd-gen-nt",
    "name": "Marcus Miller by Sire V7 VINTAGE SWAMP ASH-5 (2nd Gen) — NT",
    "slug": "sire-v7-vintage-swamp-ash-5-2nd-gen-nt",
    "brand": "Sire",
    "category": "bajos",
    "subcategory": "Bajo eléctrico 5 cuerdas Marcus Miller by Sire",
    "model": "V7 VINTAGE SWAMP ASH-5 (2nd Gen) · NT",
    "description_short": "Bajo eléctrico 5 cuerdas Marcus Miller by Sire en acabado Natural (NT). Precio base con gigbag: $1,637.00 USD (Bs 19,725.85) · Sin gigbag: $1,567.00 USD (Bs 18,882.35).",
    "description_long": "Marcus Miller by Sire V7 VINTAGE SWAMP ASH-5 (2nd Gen) — NT disponible en el catálogo oficial de Don Bolivia. Bajo eléctrico 5 cuerdas Marcus Miller by Sire en acabado Natural (NT). Precio base con gigbag: $1,637.00 USD (Bs 19,725.85) · Sin gigbag: $1,567.00 USD (Bs 18,882.35).",
    "price": 1637.0,
    "price_bs": 19725.85,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Línea",
        "value": "Marcus Miller by Sire"
      },
      {
        "key": "Modelo",
        "value": "V7 VINTAGE SWAMP ASH-5 (2nd Gen)"
      },
      {
        "key": "Acabado / Color",
        "value": "Natural (NT)"
      },
      {
        "key": "Precio base USD (con gigbag)",
        "value": "$1,637.00 USD"
      },
      {
        "key": "Precio base Bs (TC 12.05)",
        "value": "Bs 19,725.85"
      },
      {
        "key": "Precio sin gigbag USD",
        "value": "$1,567.00 USD (-$70 USD)"
      },
      {
        "key": "Precio sin gigbag Bs",
        "value": "Bs 18,882.35"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-v7-vintage-swamp-ash-5-2nd-gen-nt.webp",
        "alt_text": "Marcus Miller by Sire V7 VINTAGE SWAMP ASH-5 (2nd Gen) — NT - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_sire_2026",
    "notes": "Incluye gigbag en precio base ($1,637.00 USD / Bs 19,725.85). Opción sin gigbag: $1,567.00 USD (Bs 18,882.35). Existencias por confirmar antes de ofrecer."
  },
  {
    "id": "sire-v7-vintage-swamp-ash-5-2nd-gen-wb",
    "name": "Marcus Miller by Sire V7 VINTAGE SWAMP ASH-5 (2nd Gen) — WB",
    "slug": "sire-v7-vintage-swamp-ash-5-2nd-gen-wb",
    "brand": "Sire",
    "category": "bajos",
    "subcategory": "Bajo eléctrico 5 cuerdas Marcus Miller by Sire",
    "model": "V7 VINTAGE SWAMP ASH-5 (2nd Gen) · WB",
    "description_short": "Bajo eléctrico 5 cuerdas Marcus Miller by Sire en acabado White Blonde (WB). Precio base con gigbag: $1,637.00 USD (Bs 19,725.85) · Sin gigbag: $1,567.00 USD (Bs 18,882.35).",
    "description_long": "Marcus Miller by Sire V7 VINTAGE SWAMP ASH-5 (2nd Gen) — WB disponible en el catálogo oficial de Don Bolivia. Bajo eléctrico 5 cuerdas Marcus Miller by Sire en acabado White Blonde (WB). Precio base con gigbag: $1,637.00 USD (Bs 19,725.85) · Sin gigbag: $1,567.00 USD (Bs 18,882.35).",
    "price": 1637.0,
    "price_bs": 19725.85,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Línea",
        "value": "Marcus Miller by Sire"
      },
      {
        "key": "Modelo",
        "value": "V7 VINTAGE SWAMP ASH-5 (2nd Gen)"
      },
      {
        "key": "Acabado / Color",
        "value": "White Blonde (WB)"
      },
      {
        "key": "Precio base USD (con gigbag)",
        "value": "$1,637.00 USD"
      },
      {
        "key": "Precio base Bs (TC 12.05)",
        "value": "Bs 19,725.85"
      },
      {
        "key": "Precio sin gigbag USD",
        "value": "$1,567.00 USD (-$70 USD)"
      },
      {
        "key": "Precio sin gigbag Bs",
        "value": "Bs 18,882.35"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-v7-vintage-swamp-ash-5-2nd-gen-wb.webp",
        "alt_text": "Marcus Miller by Sire V7 VINTAGE SWAMP ASH-5 (2nd Gen) — WB - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_sire_2026",
    "notes": "Incluye gigbag en precio base ($1,637.00 USD / Bs 19,725.85). Opción sin gigbag: $1,567.00 USD (Bs 18,882.35). Existencias por confirmar antes de ofrecer."
  },
  {
    "id": "sire-v8-5-nt",
    "name": "Marcus Miller by Sire V8-5 — NT",
    "slug": "sire-v8-5-nt",
    "brand": "Sire",
    "category": "bajos",
    "subcategory": "Bajo eléctrico 5 cuerdas Marcus Miller by Sire",
    "model": "V8-5 · NT",
    "description_short": "¡Oferta Fin de Año (-11%)! Antes $1,450 USD · Ahora $1,290 USD (Bs 15,544.50). Ahorras $160 USD · 1 unidad disponible.",
    "description_long": "Marcus Miller by Sire V8-5 — NT en promoción especial ¡Descuentazoooo! de Fin de Año en Don Bolivia. Precio regular: $1,450 USD (Bs 17,472.50) — Precio de oferta: $1,290 USD (Bs 15,544.50), ahorrando $160 USD (11% de descuento). Stock promocional limitado (1 unidad disponible).",
    "price": 1290.0,
    "price_bs": 15544.5,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Línea",
        "value": "Marcus Miller by Sire"
      },
      {
        "key": "Modelo",
        "value": "V8-5"
      },
      {
        "key": "Acabado / Color",
        "value": "Natural (NT)"
      },
      {
        "key": "Precio base USD (con gigbag)",
        "value": "$1,661.00 USD"
      },
      {
        "key": "Precio base Bs (TC 12.05)",
        "value": "Bs 20,015.05"
      },
      {
        "key": "Precio sin gigbag USD",
        "value": "$1,591.00 USD (-$70 USD)"
      },
      {
        "key": "Precio sin gigbag Bs",
        "value": "Bs 19,171.55"
      },
      {
        "key": "Precio Oferta Fin de Año",
        "value": "$1,290 USD (Antes $1,450 USD)"
      },
      {
        "key": "Descuento",
        "value": "-11% (Ahorras $160 USD)"
      },
      {
        "key": "Stock Promocional",
        "value": "1 unidad disponible"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-v8-5-nt.webp",
        "alt_text": "Marcus Miller by Sire V8-5 — NT - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_sire_2026",
    "notes": "Oferta Fin de Año (-11%): Antes $1,450 USD -> Ahora $1,290 USD. 1 unidad disponible.",
    "original_price": 1450.0,
    "original_price_bs": 17472.5,
    "discount_percent": 11,
    "savings_usd": 160.0,
    "promo_units": 1,
    "on_sale": true,
    "sale_label": "V8 - 5 cuerdas",
    "sale_group": "offer-22-v8-5c"
  },
  {
    "id": "sire-v8-5-ts",
    "name": "Marcus Miller by Sire V8-5 — TS",
    "slug": "sire-v8-5-ts",
    "brand": "Sire",
    "category": "bajos",
    "subcategory": "Bajo eléctrico 5 cuerdas Marcus Miller by Sire",
    "model": "V8-5 · TS",
    "description_short": "¡Oferta Fin de Año (-11%)! Antes $1,450 USD · Ahora $1,290 USD (Bs 15,544.50). Ahorras $160 USD · 1 unidad disponible.",
    "description_long": "Marcus Miller by Sire V8-5 — TS en promoción especial ¡Descuentazoooo! de Fin de Año en Don Bolivia. Precio regular: $1,450 USD (Bs 17,472.50) — Precio de oferta: $1,290 USD (Bs 15,544.50), ahorrando $160 USD (11% de descuento). Stock promocional limitado (1 unidad disponible).",
    "price": 1290.0,
    "price_bs": 15544.5,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Línea",
        "value": "Marcus Miller by Sire"
      },
      {
        "key": "Modelo",
        "value": "V8-5"
      },
      {
        "key": "Acabado / Color",
        "value": "Tobacco Sunburst (TS)"
      },
      {
        "key": "Precio base USD (con gigbag)",
        "value": "$1,661.00 USD"
      },
      {
        "key": "Precio base Bs (TC 12.05)",
        "value": "Bs 20,015.05"
      },
      {
        "key": "Precio sin gigbag USD",
        "value": "$1,591.00 USD (-$70 USD)"
      },
      {
        "key": "Precio sin gigbag Bs",
        "value": "Bs 19,171.55"
      },
      {
        "key": "Precio Oferta Fin de Año",
        "value": "$1,290 USD (Antes $1,450 USD)"
      },
      {
        "key": "Descuento",
        "value": "-11% (Ahorras $160 USD)"
      },
      {
        "key": "Stock Promocional",
        "value": "1 unidad disponible"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-v8-5-ts.webp",
        "alt_text": "Marcus Miller by Sire V8-5 — TS - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_sire_2026",
    "notes": "Oferta Fin de Año (-11%): Antes $1,450 USD -> Ahora $1,290 USD. 1 unidad disponible.",
    "original_price": 1450.0,
    "original_price_bs": 17472.5,
    "discount_percent": 11,
    "savings_usd": 160.0,
    "promo_units": 1,
    "on_sale": true,
    "sale_label": "V8 - 5 cuerdas",
    "sale_group": "offer-22-v8-5c"
  },
  {
    "id": "sire-v5-24-5-ts",
    "name": "Marcus Miller by Sire V5 24-5 — TS",
    "slug": "sire-v5-24-5-ts",
    "brand": "Sire",
    "category": "bajos",
    "subcategory": "Bajo eléctrico 5 cuerdas Marcus Miller by Sire",
    "model": "V5 24-5 · TS",
    "description_short": "¡Oferta Fin de Año (-16%)! Antes $1,130 USD · Ahora $940 USD (Bs 11,327.00). Ahorras $190 USD · 3 unidades disponibles.",
    "description_long": "Marcus Miller by Sire V5 24-5 — TS en promoción especial ¡Descuentazoooo! de Fin de Año en Don Bolivia. Precio regular: $1,130 USD (Bs 13,616.50) — Precio de oferta: $940 USD (Bs 11,327.00), ahorrando $190 USD (16% de descuento). Stock promocional limitado (3 unidades disponibles).",
    "price": 940.0,
    "price_bs": 11327.0,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Línea",
        "value": "Marcus Miller by Sire"
      },
      {
        "key": "Modelo",
        "value": "V5 24-5"
      },
      {
        "key": "Acabado / Color",
        "value": "Tobacco Sunburst (TS)"
      },
      {
        "key": "Precio base USD (con gigbag)",
        "value": "$1,301.00 USD"
      },
      {
        "key": "Precio base Bs (TC 12.05)",
        "value": "Bs 15,677.05"
      },
      {
        "key": "Precio sin gigbag USD",
        "value": "$1,231.00 USD (-$70 USD)"
      },
      {
        "key": "Precio sin gigbag Bs",
        "value": "Bs 14,833.55"
      },
      {
        "key": "Precio Oferta Fin de Año",
        "value": "$940 USD (Antes $1,130 USD)"
      },
      {
        "key": "Descuento",
        "value": "-16% (Ahorras $190 USD)"
      },
      {
        "key": "Stock Promocional",
        "value": "3 unidades disponibles"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-v5-24-5-ts.webp",
        "alt_text": "Marcus Miller by Sire V5 24-5 — TS - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_sire_2026",
    "notes": "Oferta Fin de Año (-16%): Antes $1,130 USD -> Ahora $940 USD. 3 unidades disponibles.",
    "original_price": 1130.0,
    "original_price_bs": 13616.5,
    "discount_percent": 16,
    "savings_usd": 190.0,
    "promo_units": 3,
    "on_sale": true,
    "sale_label": "V5 24 - 5 cuerdas",
    "sale_group": "offer-19-v5-24-5c"
  },
  {
    "id": "sire-v5-24-5-mlg",
    "name": "Marcus Miller by Sire V5 24-5 — MLG",
    "slug": "sire-v5-24-5-mlg",
    "brand": "Sire",
    "category": "bajos",
    "subcategory": "Bajo eléctrico 5 cuerdas Marcus Miller by Sire",
    "model": "V5 24-5 · MLG",
    "description_short": "¡Oferta Fin de Año (-16%)! Antes $1,130 USD · Ahora $940 USD (Bs 11,327.00). Ahorras $190 USD · 3 unidades disponibles.",
    "description_long": "Marcus Miller by Sire V5 24-5 — MLG en promoción especial ¡Descuentazoooo! de Fin de Año en Don Bolivia. Precio regular: $1,130 USD (Bs 13,616.50) — Precio de oferta: $940 USD (Bs 11,327.00), ahorrando $190 USD (16% de descuento). Stock promocional limitado (3 unidades disponibles).",
    "price": 940.0,
    "price_bs": 11327.0,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Línea",
        "value": "Marcus Miller by Sire"
      },
      {
        "key": "Modelo",
        "value": "V5 24-5"
      },
      {
        "key": "Acabado / Color",
        "value": "Mild Green (MLG)"
      },
      {
        "key": "Precio base USD (con gigbag)",
        "value": "$1,301.00 USD"
      },
      {
        "key": "Precio base Bs (TC 12.05)",
        "value": "Bs 15,677.05"
      },
      {
        "key": "Precio sin gigbag USD",
        "value": "$1,231.00 USD (-$70 USD)"
      },
      {
        "key": "Precio sin gigbag Bs",
        "value": "Bs 14,833.55"
      },
      {
        "key": "Precio Oferta Fin de Año",
        "value": "$940 USD (Antes $1,130 USD)"
      },
      {
        "key": "Descuento",
        "value": "-16% (Ahorras $190 USD)"
      },
      {
        "key": "Stock Promocional",
        "value": "3 unidades disponibles"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-v5-24-5-mlg.webp",
        "alt_text": "Marcus Miller by Sire V5 24-5 — MLG - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_sire_2026",
    "notes": "Oferta Fin de Año (-16%): Antes $1,130 USD -> Ahora $940 USD. 3 unidades disponibles.",
    "original_price": 1130.0,
    "original_price_bs": 13616.5,
    "discount_percent": 16,
    "savings_usd": 190.0,
    "promo_units": 3,
    "on_sale": true,
    "sale_label": "V5 24 - 5 cuerdas",
    "sale_group": "offer-19-v5-24-5c"
  },
  {
    "id": "sire-v3-4-2nd-gen-org",
    "name": "Marcus Miller by Sire V3-4 (2nd Gen) — ORG",
    "slug": "sire-v3-4-2nd-gen-org",
    "brand": "Sire",
    "category": "bajos",
    "subcategory": "Bajo eléctrico 4 cuerdas Marcus Miller by Sire",
    "model": "V3-4 (2nd Gen) · ORG",
    "description_short": "¡Oferta Fin de Año (-13%)! Antes $910 USD · Ahora $790 USD (Bs 9,519.50). Ahorras $120 USD · 4 unidades disponibles.",
    "description_long": "Marcus Miller by Sire V3-4 (2nd Gen) — ORG en promoción especial ¡Descuentazoooo! de Fin de Año en Don Bolivia. Precio regular: $910 USD (Bs 10,965.50) — Precio de oferta: $790 USD (Bs 9,519.50), ahorrando $120 USD (13% de descuento). Stock promocional limitado (4 unidades disponibles).",
    "price": 790.0,
    "price_bs": 9519.5,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Línea",
        "value": "Marcus Miller by Sire"
      },
      {
        "key": "Modelo",
        "value": "V3-4 (2nd Gen)"
      },
      {
        "key": "Acabado / Color",
        "value": "Orange (ORG)"
      },
      {
        "key": "Precio base USD (con gigbag)",
        "value": "$1,037.00 USD"
      },
      {
        "key": "Precio base Bs (TC 12.05)",
        "value": "Bs 12,495.85"
      },
      {
        "key": "Precio sin gigbag USD",
        "value": "$967.00 USD (-$70 USD)"
      },
      {
        "key": "Precio sin gigbag Bs",
        "value": "Bs 11,652.35"
      },
      {
        "key": "Precio Oferta Fin de Año",
        "value": "$790 USD (Antes $910 USD)"
      },
      {
        "key": "Descuento",
        "value": "-13% (Ahorras $120 USD)"
      },
      {
        "key": "Stock Promocional",
        "value": "4 unidades disponibles"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-v3-4-2nd-gen-org.webp",
        "alt_text": "Marcus Miller by Sire V3-4 (2nd Gen) — ORG - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_sire_2026",
    "notes": "Oferta Fin de Año (-13%): Antes $910 USD -> Ahora $790 USD. 4 unidades disponibles.",
    "original_price": 910.0,
    "original_price_bs": 10965.5,
    "discount_percent": 13,
    "savings_usd": 120.0,
    "promo_units": 4,
    "on_sale": true,
    "sale_label": "V3 - 4 cuerdas",
    "sale_group": "offer-15-v3-4c"
  },
  {
    "id": "sire-v3-4-2nd-gen-snb",
    "name": "Marcus Miller by Sire V3-4 (2nd Gen) — SNB",
    "slug": "sire-v3-4-2nd-gen-snb",
    "brand": "Sire",
    "category": "bajos",
    "subcategory": "Bajo eléctrico 4 cuerdas Marcus Miller by Sire",
    "model": "V3-4 (2nd Gen) · SNB",
    "description_short": "¡Oferta Fin de Año (-13%)! Antes $910 USD · Ahora $790 USD (Bs 9,519.50). Ahorras $120 USD · 4 unidades disponibles.",
    "description_long": "Marcus Miller by Sire V3-4 (2nd Gen) — SNB en promoción especial ¡Descuentazoooo! de Fin de Año en Don Bolivia. Precio regular: $910 USD (Bs 10,965.50) — Precio de oferta: $790 USD (Bs 9,519.50), ahorrando $120 USD (13% de descuento). Stock promocional limitado (4 unidades disponibles).",
    "price": 790.0,
    "price_bs": 9519.5,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Línea",
        "value": "Marcus Miller by Sire"
      },
      {
        "key": "Modelo",
        "value": "V3-4 (2nd Gen)"
      },
      {
        "key": "Acabado / Color",
        "value": "Sonic Blue (SNB)"
      },
      {
        "key": "Precio base USD (con gigbag)",
        "value": "$1,037.00 USD"
      },
      {
        "key": "Precio base Bs (TC 12.05)",
        "value": "Bs 12,495.85"
      },
      {
        "key": "Precio sin gigbag USD",
        "value": "$967.00 USD (-$70 USD)"
      },
      {
        "key": "Precio sin gigbag Bs",
        "value": "Bs 11,652.35"
      },
      {
        "key": "Precio Oferta Fin de Año",
        "value": "$790 USD (Antes $910 USD)"
      },
      {
        "key": "Descuento",
        "value": "-13% (Ahorras $120 USD)"
      },
      {
        "key": "Stock Promocional",
        "value": "4 unidades disponibles"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-v3-4-2nd-gen-snb.webp",
        "alt_text": "Marcus Miller by Sire V3-4 (2nd Gen) — SNB - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_sire_2026",
    "notes": "Oferta Fin de Año (-13%): Antes $910 USD -> Ahora $790 USD. 4 unidades disponibles.",
    "original_price": 910.0,
    "original_price_bs": 10965.5,
    "discount_percent": 13,
    "savings_usd": 120.0,
    "promo_units": 4,
    "on_sale": true,
    "sale_label": "V3 - 4 cuerdas",
    "sale_group": "offer-15-v3-4c"
  },
  {
    "id": "sire-v3-5-2nd-gen-ts",
    "name": "Marcus Miller by Sire V3-5 (2nd Gen) — TS",
    "slug": "sire-v3-5-2nd-gen-ts",
    "brand": "Sire",
    "category": "bajos",
    "subcategory": "Bajo eléctrico 5 cuerdas Marcus Miller by Sire",
    "model": "V3-5 (2nd Gen) · TS",
    "description_short": "¡Oferta Fin de Año (-11%)! Antes $990 USD · Ahora $880 USD (Bs 10,604.00). Ahorras $110 USD · 5 unidades disponibles.",
    "description_long": "Marcus Miller by Sire V3-5 (2nd Gen) — TS en promoción especial ¡Descuentazoooo! de Fin de Año en Don Bolivia. Precio regular: $990 USD (Bs 11,929.50) — Precio de oferta: $880 USD (Bs 10,604.00), ahorrando $110 USD (11% de descuento). Stock promocional limitado (5 unidades disponibles).",
    "price": 880.0,
    "price_bs": 10604.0,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Línea",
        "value": "Marcus Miller by Sire"
      },
      {
        "key": "Modelo",
        "value": "V3-5 (2nd Gen)"
      },
      {
        "key": "Acabado / Color",
        "value": "Tobacco Sunburst (TS)"
      },
      {
        "key": "Precio base USD (con gigbag)",
        "value": "$1,133.00 USD"
      },
      {
        "key": "Precio base Bs (TC 12.05)",
        "value": "Bs 13,652.65"
      },
      {
        "key": "Precio sin gigbag USD",
        "value": "$1,063.00 USD (-$70 USD)"
      },
      {
        "key": "Precio sin gigbag Bs",
        "value": "Bs 12,809.15"
      },
      {
        "key": "Precio Oferta Fin de Año",
        "value": "$880 USD (Antes $990 USD)"
      },
      {
        "key": "Descuento",
        "value": "-11% (Ahorras $110 USD)"
      },
      {
        "key": "Stock Promocional",
        "value": "5 unidades disponibles"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-v3-5-2nd-gen-ts.webp",
        "alt_text": "Marcus Miller by Sire V3-5 (2nd Gen) — TS - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_sire_2026",
    "notes": "Oferta Fin de Año (-11%): Antes $990 USD -> Ahora $880 USD. 5 unidades disponibles.",
    "original_price": 990.0,
    "original_price_bs": 11929.5,
    "discount_percent": 11,
    "savings_usd": 110.0,
    "promo_units": 5,
    "on_sale": true,
    "sale_label": "V3 - 5 cuerdas",
    "sale_group": "offer-16-v3-5c"
  },
  {
    "id": "sire-v3-5-2nd-gen-awh",
    "name": "Marcus Miller by Sire V3-5 (2nd Gen) — AWH",
    "slug": "sire-v3-5-2nd-gen-awh",
    "brand": "Sire",
    "category": "bajos",
    "subcategory": "Bajo eléctrico 5 cuerdas Marcus Miller by Sire",
    "model": "V3-5 (2nd Gen) · AWH",
    "description_short": "¡Oferta Fin de Año (-11%)! Antes $990 USD · Ahora $880 USD (Bs 10,604.00). Ahorras $110 USD · 5 unidades disponibles.",
    "description_long": "Marcus Miller by Sire V3-5 (2nd Gen) — AWH en promoción especial ¡Descuentazoooo! de Fin de Año en Don Bolivia. Precio regular: $990 USD (Bs 11,929.50) — Precio de oferta: $880 USD (Bs 10,604.00), ahorrando $110 USD (11% de descuento). Stock promocional limitado (5 unidades disponibles).",
    "price": 880.0,
    "price_bs": 10604.0,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Línea",
        "value": "Marcus Miller by Sire"
      },
      {
        "key": "Modelo",
        "value": "V3-5 (2nd Gen)"
      },
      {
        "key": "Acabado / Color",
        "value": "Antique White (AWH)"
      },
      {
        "key": "Precio base USD (con gigbag)",
        "value": "$1,133.00 USD"
      },
      {
        "key": "Precio base Bs (TC 12.05)",
        "value": "Bs 13,652.65"
      },
      {
        "key": "Precio sin gigbag USD",
        "value": "$1,063.00 USD (-$70 USD)"
      },
      {
        "key": "Precio sin gigbag Bs",
        "value": "Bs 12,809.15"
      },
      {
        "key": "Precio Oferta Fin de Año",
        "value": "$880 USD (Antes $990 USD)"
      },
      {
        "key": "Descuento",
        "value": "-11% (Ahorras $110 USD)"
      },
      {
        "key": "Stock Promocional",
        "value": "5 unidades disponibles"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-v3-5-2nd-gen-awh.webp",
        "alt_text": "Marcus Miller by Sire V3-5 (2nd Gen) — AWH - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_sire_2026",
    "notes": "Oferta Fin de Año (-11%): Antes $990 USD -> Ahora $880 USD. 5 unidades disponibles.",
    "original_price": 990.0,
    "original_price_bs": 11929.5,
    "discount_percent": 11,
    "savings_usd": 110.0,
    "promo_units": 5,
    "on_sale": true,
    "sale_label": "V3 - 5 cuerdas",
    "sale_group": "offer-16-v3-5c"
  },
  {
    "id": "sire-v3-5-2nd-gen-ma",
    "name": "Marcus Miller by Sire V3-5 (2nd Gen) — MA",
    "slug": "sire-v3-5-2nd-gen-ma",
    "brand": "Sire",
    "category": "bajos",
    "subcategory": "Bajo eléctrico 5 cuerdas Marcus Miller by Sire",
    "model": "V3-5 (2nd Gen) · MA",
    "description_short": "¡Oferta Fin de Año (-11%)! Antes $990 USD · Ahora $880 USD (Bs 10,604.00). Ahorras $110 USD · 5 unidades disponibles.",
    "description_long": "Marcus Miller by Sire V3-5 (2nd Gen) — MA en promoción especial ¡Descuentazoooo! de Fin de Año en Don Bolivia. Precio regular: $990 USD (Bs 11,929.50) — Precio de oferta: $880 USD (Bs 10,604.00), ahorrando $110 USD (11% de descuento). Stock promocional limitado (5 unidades disponibles).",
    "price": 880.0,
    "price_bs": 10604.0,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Línea",
        "value": "Marcus Miller by Sire"
      },
      {
        "key": "Modelo",
        "value": "V3-5 (2nd Gen)"
      },
      {
        "key": "Acabado / Color",
        "value": "Mahogany (MA)"
      },
      {
        "key": "Precio base USD (con gigbag)",
        "value": "$1,133.00 USD"
      },
      {
        "key": "Precio base Bs (TC 12.05)",
        "value": "Bs 13,652.65"
      },
      {
        "key": "Precio sin gigbag USD",
        "value": "$1,063.00 USD (-$70 USD)"
      },
      {
        "key": "Precio sin gigbag Bs",
        "value": "Bs 12,809.15"
      },
      {
        "key": "Precio Oferta Fin de Año",
        "value": "$880 USD (Antes $990 USD)"
      },
      {
        "key": "Descuento",
        "value": "-11% (Ahorras $110 USD)"
      },
      {
        "key": "Stock Promocional",
        "value": "5 unidades disponibles"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-v3-5-2nd-gen-ma.webp",
        "alt_text": "Marcus Miller by Sire V3-5 (2nd Gen) — MA - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_sire_2026",
    "notes": "Oferta Fin de Año (-11%): Antes $990 USD -> Ahora $880 USD. 5 unidades disponibles.",
    "original_price": 990.0,
    "original_price_bs": 11929.5,
    "discount_percent": 11,
    "savings_usd": 110.0,
    "promo_units": 5,
    "on_sale": true,
    "sale_label": "V3 - 5 cuerdas",
    "sale_group": "offer-16-v3-5c"
  },
  {
    "id": "sire-v3-5-2nd-gen-snb",
    "name": "Marcus Miller by Sire V3-5 (2nd Gen) — SNB",
    "slug": "sire-v3-5-2nd-gen-snb",
    "brand": "Sire",
    "category": "bajos",
    "subcategory": "Bajo eléctrico 5 cuerdas Marcus Miller by Sire",
    "model": "V3-5 (2nd Gen) · SNB",
    "description_short": "¡Oferta Fin de Año (-11%)! Antes $990 USD · Ahora $880 USD (Bs 10,604.00). Ahorras $110 USD · 5 unidades disponibles.",
    "description_long": "Marcus Miller by Sire V3-5 (2nd Gen) — SNB en promoción especial ¡Descuentazoooo! de Fin de Año en Don Bolivia. Precio regular: $990 USD (Bs 11,929.50) — Precio de oferta: $880 USD (Bs 10,604.00), ahorrando $110 USD (11% de descuento). Stock promocional limitado (5 unidades disponibles).",
    "price": 880.0,
    "price_bs": 10604.0,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Línea",
        "value": "Marcus Miller by Sire"
      },
      {
        "key": "Modelo",
        "value": "V3-5 (2nd Gen)"
      },
      {
        "key": "Acabado / Color",
        "value": "Sonic Blue (SNB)"
      },
      {
        "key": "Precio base USD (con gigbag)",
        "value": "$1,133.00 USD"
      },
      {
        "key": "Precio base Bs (TC 12.05)",
        "value": "Bs 13,652.65"
      },
      {
        "key": "Precio sin gigbag USD",
        "value": "$1,063.00 USD (-$70 USD)"
      },
      {
        "key": "Precio sin gigbag Bs",
        "value": "Bs 12,809.15"
      },
      {
        "key": "Precio Oferta Fin de Año",
        "value": "$880 USD (Antes $990 USD)"
      },
      {
        "key": "Descuento",
        "value": "-11% (Ahorras $110 USD)"
      },
      {
        "key": "Stock Promocional",
        "value": "5 unidades disponibles"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-v3-5-2nd-gen-snb.webp",
        "alt_text": "Marcus Miller by Sire V3-5 (2nd Gen) — SNB - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_sire_2026",
    "notes": "Oferta Fin de Año (-11%): Antes $990 USD -> Ahora $880 USD. 5 unidades disponibles.",
    "original_price": 990.0,
    "original_price_bs": 11929.5,
    "discount_percent": 11,
    "savings_usd": 110.0,
    "promo_units": 5,
    "on_sale": true,
    "sale_label": "V3 - 5 cuerdas",
    "sale_group": "offer-16-v3-5c"
  },
  {
    "id": "sire-p7-alder-5-2nd-gen-ts",
    "name": "Marcus Miller by Sire P7 ALDER-5 (2nd Gen) — TS",
    "slug": "sire-p7-alder-5-2nd-gen-ts",
    "brand": "Sire",
    "category": "bajos",
    "subcategory": "Bajo eléctrico 5 cuerdas Marcus Miller by Sire",
    "model": "P7 ALDER-5 (2nd Gen) · TS",
    "description_short": "¡Oferta Fin de Año (-11%)! Antes $1,190 USD · Ahora $1,050 USD (Bs 12,652.50). Ahorras $140 USD · 2 unidades disponibles.",
    "description_long": "Marcus Miller by Sire P7 ALDER-5 (2nd Gen) — TS en promoción especial ¡Descuentazoooo! de Fin de Año en Don Bolivia. Precio regular: $1,190 USD (Bs 14,339.50) — Precio de oferta: $1,050 USD (Bs 12,652.50), ahorrando $140 USD (11% de descuento). Stock promocional limitado (2 unidades disponibles).",
    "price": 1050.0,
    "price_bs": 12652.5,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Línea",
        "value": "Marcus Miller by Sire"
      },
      {
        "key": "Modelo",
        "value": "P7 ALDER-5 (2nd Gen)"
      },
      {
        "key": "Acabado / Color",
        "value": "Tobacco Sunburst (TS)"
      },
      {
        "key": "Precio base USD (con gigbag)",
        "value": "$1,373.00 USD"
      },
      {
        "key": "Precio base Bs (TC 12.05)",
        "value": "Bs 16,544.65"
      },
      {
        "key": "Precio sin gigbag USD",
        "value": "$1,303.00 USD (-$70 USD)"
      },
      {
        "key": "Precio sin gigbag Bs",
        "value": "Bs 15,701.15"
      },
      {
        "key": "Precio Oferta Fin de Año",
        "value": "$1,050 USD (Antes $1,190 USD)"
      },
      {
        "key": "Descuento",
        "value": "-11% (Ahorras $140 USD)"
      },
      {
        "key": "Stock Promocional",
        "value": "2 unidades disponibles"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-p7-alder-5-2nd-gen-ts.webp",
        "alt_text": "Marcus Miller by Sire P7 ALDER-5 (2nd Gen) — TS - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_sire_2026",
    "notes": "Oferta Fin de Año (-11%): Antes $1,190 USD -> Ahora $1,050 USD. 2 unidades disponibles.",
    "original_price": 1190.0,
    "original_price_bs": 14339.5,
    "discount_percent": 11,
    "savings_usd": 140.0,
    "promo_units": 2,
    "on_sale": true,
    "sale_label": "P7 Alder - 5 cuerdas",
    "sale_group": "offer-09-p7-alder-5c"
  },
  {
    "id": "sire-p8-5-nt",
    "name": "Marcus Miller by Sire P8-5 — NT",
    "slug": "sire-p8-5-nt",
    "brand": "Sire",
    "category": "bajos",
    "subcategory": "Bajo eléctrico 5 cuerdas Marcus Miller by Sire",
    "model": "P8-5 · NT",
    "description_short": "¡Oferta Fin de Año (-10%)! Antes $1,440 USD · Ahora $1,290 USD (Bs 15,544.50). Ahorras $150 USD · 2 unidades disponibles.",
    "description_long": "Marcus Miller by Sire P8-5 — NT en promoción especial ¡Descuentazoooo! de Fin de Año en Don Bolivia. Precio regular: $1,440 USD (Bs 17,352.00) — Precio de oferta: $1,290 USD (Bs 15,544.50), ahorrando $150 USD (10% de descuento). Stock promocional limitado (2 unidades disponibles).",
    "price": 1290.0,
    "price_bs": 15544.5,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Línea",
        "value": "Marcus Miller by Sire"
      },
      {
        "key": "Modelo",
        "value": "P8-5"
      },
      {
        "key": "Acabado / Color",
        "value": "Natural (NT)"
      },
      {
        "key": "Precio base USD (con gigbag)",
        "value": "$1,673.00 USD"
      },
      {
        "key": "Precio base Bs (TC 12.05)",
        "value": "Bs 20,159.65"
      },
      {
        "key": "Precio sin gigbag USD",
        "value": "$1,603.00 USD (-$70 USD)"
      },
      {
        "key": "Precio sin gigbag Bs",
        "value": "Bs 19,316.15"
      },
      {
        "key": "Precio Oferta Fin de Año",
        "value": "$1,290 USD (Antes $1,440 USD)"
      },
      {
        "key": "Descuento",
        "value": "-10% (Ahorras $150 USD)"
      },
      {
        "key": "Stock Promocional",
        "value": "2 unidades disponibles"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-p8-5-nt.webp",
        "alt_text": "Marcus Miller by Sire P8-5 — NT - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_sire_2026",
    "notes": "Oferta Fin de Año (-10%): Antes $1,440 USD -> Ahora $1,290 USD. 2 unidades disponibles.",
    "original_price": 1440.0,
    "original_price_bs": 17352.0,
    "discount_percent": 10,
    "savings_usd": 150.0,
    "promo_units": 2,
    "on_sale": true,
    "sale_label": "P8 - 5 cuerdas",
    "sale_group": "offer-10-p8-5c"
  },
  {
    "id": "sire-p8-5-ts",
    "name": "Marcus Miller by Sire P8-5 — TS",
    "slug": "sire-p8-5-ts",
    "brand": "Sire",
    "category": "bajos",
    "subcategory": "Bajo eléctrico 5 cuerdas Marcus Miller by Sire",
    "model": "P8-5 · TS",
    "description_short": "¡Oferta Fin de Año (-10%)! Antes $1,440 USD · Ahora $1,290 USD (Bs 15,544.50). Ahorras $150 USD · 2 unidades disponibles.",
    "description_long": "Marcus Miller by Sire P8-5 — TS en promoción especial ¡Descuentazoooo! de Fin de Año en Don Bolivia. Precio regular: $1,440 USD (Bs 17,352.00) — Precio de oferta: $1,290 USD (Bs 15,544.50), ahorrando $150 USD (10% de descuento). Stock promocional limitado (2 unidades disponibles).",
    "price": 1290.0,
    "price_bs": 15544.5,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Línea",
        "value": "Marcus Miller by Sire"
      },
      {
        "key": "Modelo",
        "value": "P8-5"
      },
      {
        "key": "Acabado / Color",
        "value": "Tobacco Sunburst (TS)"
      },
      {
        "key": "Precio base USD (con gigbag)",
        "value": "$1,673.00 USD"
      },
      {
        "key": "Precio base Bs (TC 12.05)",
        "value": "Bs 20,159.65"
      },
      {
        "key": "Precio sin gigbag USD",
        "value": "$1,603.00 USD (-$70 USD)"
      },
      {
        "key": "Precio sin gigbag Bs",
        "value": "Bs 19,316.15"
      },
      {
        "key": "Precio Oferta Fin de Año",
        "value": "$1,290 USD (Antes $1,440 USD)"
      },
      {
        "key": "Descuento",
        "value": "-10% (Ahorras $150 USD)"
      },
      {
        "key": "Stock Promocional",
        "value": "2 unidades disponibles"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-p8-5-ts.webp",
        "alt_text": "Marcus Miller by Sire P8-5 — TS - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_sire_2026",
    "notes": "Oferta Fin de Año (-10%): Antes $1,440 USD -> Ahora $1,290 USD. 2 unidades disponibles.",
    "original_price": 1440.0,
    "original_price_bs": 17352.0,
    "discount_percent": 10,
    "savings_usd": 150.0,
    "promo_units": 2,
    "on_sale": true,
    "sale_label": "P8 - 5 cuerdas",
    "sale_group": "offer-10-p8-5c"
  },
  {
    "id": "sire-m7-alder-5-2nd-gen-brs",
    "name": "Marcus Miller by Sire M7 ALDER-5 (2nd Gen) — BRS",
    "slug": "sire-m7-alder-5-2nd-gen-brs",
    "brand": "Sire",
    "category": "bajos",
    "subcategory": "Bajo eléctrico 5 cuerdas Marcus Miller by Sire",
    "model": "M7 ALDER-5 (2nd Gen) · BRS",
    "description_short": "Bajo eléctrico 5 cuerdas Marcus Miller by Sire en acabado Brown Sunburst (BRS). Precio base con gigbag: $1,625.00 USD (Bs 19,581.25) · Sin gigbag: $1,555.00 USD (Bs 18,737.75).",
    "description_long": "Marcus Miller by Sire M7 ALDER-5 (2nd Gen) — BRS disponible en el catálogo oficial de Don Bolivia. Bajo eléctrico 5 cuerdas Marcus Miller by Sire en acabado Brown Sunburst (BRS). Precio base con gigbag: $1,625.00 USD (Bs 19,581.25) · Sin gigbag: $1,555.00 USD (Bs 18,737.75).",
    "price": 1625.0,
    "price_bs": 19581.25,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Línea",
        "value": "Marcus Miller by Sire"
      },
      {
        "key": "Modelo",
        "value": "M7 ALDER-5 (2nd Gen)"
      },
      {
        "key": "Acabado / Color",
        "value": "Brown Sunburst (BRS)"
      },
      {
        "key": "Precio base USD (con gigbag)",
        "value": "$1,625.00 USD"
      },
      {
        "key": "Precio base Bs (TC 12.05)",
        "value": "Bs 19,581.25"
      },
      {
        "key": "Precio sin gigbag USD",
        "value": "$1,555.00 USD (-$70 USD)"
      },
      {
        "key": "Precio sin gigbag Bs",
        "value": "Bs 18,737.75"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-m7-alder-5-2nd-gen-brs.webp",
        "alt_text": "Marcus Miller by Sire M7 ALDER-5 (2nd Gen) — BRS - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_sire_2026",
    "notes": "Incluye gigbag en precio base ($1,625.00 USD / Bs 19,581.25). Opción sin gigbag: $1,555.00 USD (Bs 18,737.75). Existencias por confirmar antes de ofrecer."
  },
  {
    "id": "sire-m7-alder-5-2nd-gen-tbl",
    "name": "Marcus Miller by Sire M7 ALDER-5 (2nd Gen) — TBL",
    "slug": "sire-m7-alder-5-2nd-gen-tbl",
    "brand": "Sire",
    "category": "bajos",
    "subcategory": "Bajo eléctrico 5 cuerdas Marcus Miller by Sire",
    "model": "M7 ALDER-5 (2nd Gen) · TBL",
    "description_short": "Bajo eléctrico 5 cuerdas Marcus Miller by Sire en acabado Transparent Blue (TBL). Precio base con gigbag: $1,625.00 USD (Bs 19,581.25) · Sin gigbag: $1,555.00 USD (Bs 18,737.75).",
    "description_long": "Marcus Miller by Sire M7 ALDER-5 (2nd Gen) — TBL disponible en el catálogo oficial de Don Bolivia. Bajo eléctrico 5 cuerdas Marcus Miller by Sire en acabado Transparent Blue (TBL). Precio base con gigbag: $1,625.00 USD (Bs 19,581.25) · Sin gigbag: $1,555.00 USD (Bs 18,737.75).",
    "price": 1625.0,
    "price_bs": 19581.25,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Línea",
        "value": "Marcus Miller by Sire"
      },
      {
        "key": "Modelo",
        "value": "M7 ALDER-5 (2nd Gen)"
      },
      {
        "key": "Acabado / Color",
        "value": "Transparent Blue (TBL)"
      },
      {
        "key": "Precio base USD (con gigbag)",
        "value": "$1,625.00 USD"
      },
      {
        "key": "Precio base Bs (TC 12.05)",
        "value": "Bs 19,581.25"
      },
      {
        "key": "Precio sin gigbag USD",
        "value": "$1,555.00 USD (-$70 USD)"
      },
      {
        "key": "Precio sin gigbag Bs",
        "value": "Bs 18,737.75"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-m7-alder-5-2nd-gen-tbl.webp",
        "alt_text": "Marcus Miller by Sire M7 ALDER-5 (2nd Gen) — TBL - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_sire_2026",
    "notes": "Incluye gigbag en precio base ($1,625.00 USD / Bs 19,581.25). Opción sin gigbag: $1,555.00 USD (Bs 18,737.75). Existencias por confirmar antes de ofrecer."
  },
  {
    "id": "sire-m7-swamp-ash-5-2nd-gen-nt",
    "name": "Marcus Miller by Sire M7 SWAMP ASH-5 (2nd Gen) — NT",
    "slug": "sire-m7-swamp-ash-5-2nd-gen-nt",
    "brand": "Sire",
    "category": "bajos",
    "subcategory": "Bajo eléctrico 5 cuerdas Marcus Miller by Sire",
    "model": "M7 SWAMP ASH-5 (2nd Gen) · NT",
    "description_short": "Bajo eléctrico 5 cuerdas Marcus Miller by Sire en acabado Natural (NT). Precio base con gigbag: $1,889.00 USD (Bs 22,762.45) · Sin gigbag: $1,819.00 USD (Bs 21,918.95).",
    "description_long": "Marcus Miller by Sire M7 SWAMP ASH-5 (2nd Gen) — NT disponible en el catálogo oficial de Don Bolivia. Bajo eléctrico 5 cuerdas Marcus Miller by Sire en acabado Natural (NT). Precio base con gigbag: $1,889.00 USD (Bs 22,762.45) · Sin gigbag: $1,819.00 USD (Bs 21,918.95).",
    "price": 1889.0,
    "price_bs": 22762.45,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Línea",
        "value": "Marcus Miller by Sire"
      },
      {
        "key": "Modelo",
        "value": "M7 SWAMP ASH-5 (2nd Gen)"
      },
      {
        "key": "Acabado / Color",
        "value": "Natural (NT)"
      },
      {
        "key": "Precio base USD (con gigbag)",
        "value": "$1,889.00 USD"
      },
      {
        "key": "Precio base Bs (TC 12.05)",
        "value": "Bs 22,762.45"
      },
      {
        "key": "Precio sin gigbag USD",
        "value": "$1,819.00 USD (-$70 USD)"
      },
      {
        "key": "Precio sin gigbag Bs",
        "value": "Bs 21,918.95"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-m7-swamp-ash-5-2nd-gen-nt.webp",
        "alt_text": "Marcus Miller by Sire M7 SWAMP ASH-5 (2nd Gen) — NT - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_sire_2026",
    "notes": "Incluye gigbag en precio base ($1,889.00 USD / Bs 22,762.45). Opción sin gigbag: $1,819.00 USD (Bs 21,918.95). Existencias por confirmar antes de ofrecer."
  },
  {
    "id": "sire-m7-swamp-ash-5-2nd-gen-tbk",
    "name": "Marcus Miller by Sire M7 SWAMP ASH-5 (2nd Gen) — TBK",
    "slug": "sire-m7-swamp-ash-5-2nd-gen-tbk",
    "brand": "Sire",
    "category": "bajos",
    "subcategory": "Bajo eléctrico 5 cuerdas Marcus Miller by Sire",
    "model": "M7 SWAMP ASH-5 (2nd Gen) · TBK",
    "description_short": "Bajo eléctrico 5 cuerdas Marcus Miller by Sire en acabado Transparent Black (TBK). Precio base con gigbag: $1,889.00 USD (Bs 22,762.45) · Sin gigbag: $1,819.00 USD (Bs 21,918.95).",
    "description_long": "Marcus Miller by Sire M7 SWAMP ASH-5 (2nd Gen) — TBK disponible en el catálogo oficial de Don Bolivia. Bajo eléctrico 5 cuerdas Marcus Miller by Sire en acabado Transparent Black (TBK). Precio base con gigbag: $1,889.00 USD (Bs 22,762.45) · Sin gigbag: $1,819.00 USD (Bs 21,918.95).",
    "price": 1889.0,
    "price_bs": 22762.45,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Línea",
        "value": "Marcus Miller by Sire"
      },
      {
        "key": "Modelo",
        "value": "M7 SWAMP ASH-5 (2nd Gen)"
      },
      {
        "key": "Acabado / Color",
        "value": "Transparent Black (TBK)"
      },
      {
        "key": "Precio base USD (con gigbag)",
        "value": "$1,889.00 USD"
      },
      {
        "key": "Precio base Bs (TC 12.05)",
        "value": "Bs 22,762.45"
      },
      {
        "key": "Precio sin gigbag USD",
        "value": "$1,819.00 USD (-$70 USD)"
      },
      {
        "key": "Precio sin gigbag Bs",
        "value": "Bs 21,918.95"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-m7-swamp-ash-5-2nd-gen-tbk.webp",
        "alt_text": "Marcus Miller by Sire M7 SWAMP ASH-5 (2nd Gen) — TBK - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_sire_2026",
    "notes": "Incluye gigbag en precio base ($1,889.00 USD / Bs 22,762.45). Opción sin gigbag: $1,819.00 USD (Bs 21,918.95). Existencias por confirmar antes de ofrecer."
  },
  {
    "id": "sire-m7-6-tbl",
    "name": "Marcus Miller by Sire M7-6 — TBL",
    "slug": "sire-m7-6-tbl",
    "brand": "Sire",
    "category": "bajos",
    "subcategory": "Bajo eléctrico 6 cuerdas Marcus Miller by Sire",
    "model": "M7-6 · TBL",
    "description_short": "Bajo eléctrico 6 cuerdas Marcus Miller by Sire en acabado Transparent Blue (TBL). Precio base con gigbag: $1,985.00 USD (Bs 23,919.25) · Sin gigbag: $1,915.00 USD (Bs 23,075.75).",
    "description_long": "Marcus Miller by Sire M7-6 — TBL disponible en el catálogo oficial de Don Bolivia. Bajo eléctrico 6 cuerdas Marcus Miller by Sire en acabado Transparent Blue (TBL). Precio base con gigbag: $1,985.00 USD (Bs 23,919.25) · Sin gigbag: $1,915.00 USD (Bs 23,075.75).",
    "price": 1985.0,
    "price_bs": 23919.25,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Línea",
        "value": "Marcus Miller by Sire"
      },
      {
        "key": "Modelo",
        "value": "M7-6"
      },
      {
        "key": "Acabado / Color",
        "value": "Transparent Blue (TBL)"
      },
      {
        "key": "Precio base USD (con gigbag)",
        "value": "$1,985.00 USD"
      },
      {
        "key": "Precio base Bs (TC 12.05)",
        "value": "Bs 23,919.25"
      },
      {
        "key": "Precio sin gigbag USD",
        "value": "$1,915.00 USD (-$70 USD)"
      },
      {
        "key": "Precio sin gigbag Bs",
        "value": "Bs 23,075.75"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-m7-6-tbl.webp",
        "alt_text": "Marcus Miller by Sire M7-6 — TBL - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_sire_2026",
    "notes": "Incluye gigbag en precio base ($1,985.00 USD / Bs 23,919.25). Opción sin gigbag: $1,915.00 USD (Bs 23,075.75). Existencias por confirmar antes de ofrecer."
  },
  {
    "id": "sire-m7-6-tbk",
    "name": "Marcus Miller by Sire M7-6 — TBK",
    "slug": "sire-m7-6-tbk",
    "brand": "Sire",
    "category": "bajos",
    "subcategory": "Bajo eléctrico 6 cuerdas Marcus Miller by Sire",
    "model": "M7-6 · TBK",
    "description_short": "Bajo eléctrico 6 cuerdas Marcus Miller by Sire en acabado Transparent Black (TBK). Precio base con gigbag: $1,985.00 USD (Bs 23,919.25) · Sin gigbag: $1,915.00 USD (Bs 23,075.75).",
    "description_long": "Marcus Miller by Sire M7-6 — TBK disponible en el catálogo oficial de Don Bolivia. Bajo eléctrico 6 cuerdas Marcus Miller by Sire en acabado Transparent Black (TBK). Precio base con gigbag: $1,985.00 USD (Bs 23,919.25) · Sin gigbag: $1,915.00 USD (Bs 23,075.75).",
    "price": 1985.0,
    "price_bs": 23919.25,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Línea",
        "value": "Marcus Miller by Sire"
      },
      {
        "key": "Modelo",
        "value": "M7-6"
      },
      {
        "key": "Acabado / Color",
        "value": "Transparent Black (TBK)"
      },
      {
        "key": "Precio base USD (con gigbag)",
        "value": "$1,985.00 USD"
      },
      {
        "key": "Precio base Bs (TC 12.05)",
        "value": "Bs 23,919.25"
      },
      {
        "key": "Precio sin gigbag USD",
        "value": "$1,915.00 USD (-$70 USD)"
      },
      {
        "key": "Precio sin gigbag Bs",
        "value": "Bs 23,075.75"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-m7-6-tbk.webp",
        "alt_text": "Marcus Miller by Sire M7-6 — TBK - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_sire_2026",
    "notes": "Incluye gigbag en precio base ($1,985.00 USD / Bs 23,919.25). Opción sin gigbag: $1,915.00 USD (Bs 23,075.75). Existencias por confirmar antes de ofrecer."
  },
  {
    "id": "sire-m5-swamp-ash-5-nt",
    "name": "Marcus Miller by Sire M5 SWAMP ASH-5 — NT",
    "slug": "sire-m5-swamp-ash-5-nt",
    "brand": "Sire",
    "category": "bajos",
    "subcategory": "Bajo eléctrico 5 cuerdas Marcus Miller by Sire",
    "model": "M5 SWAMP ASH-5 · NT",
    "description_short": "Bajo eléctrico 5 cuerdas Marcus Miller by Sire en acabado Natural (NT). Precio base con gigbag: $1,529.00 USD (Bs 18,424.45) · Sin gigbag: $1,459.00 USD (Bs 17,580.95).",
    "description_long": "Marcus Miller by Sire M5 SWAMP ASH-5 — NT disponible en el catálogo oficial de Don Bolivia. Bajo eléctrico 5 cuerdas Marcus Miller by Sire en acabado Natural (NT). Precio base con gigbag: $1,529.00 USD (Bs 18,424.45) · Sin gigbag: $1,459.00 USD (Bs 17,580.95).",
    "price": 1529.0,
    "price_bs": 18424.45,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Línea",
        "value": "Marcus Miller by Sire"
      },
      {
        "key": "Modelo",
        "value": "M5 SWAMP ASH-5"
      },
      {
        "key": "Acabado / Color",
        "value": "Natural (NT)"
      },
      {
        "key": "Precio base USD (con gigbag)",
        "value": "$1,529.00 USD"
      },
      {
        "key": "Precio base Bs (TC 12.05)",
        "value": "Bs 18,424.45"
      },
      {
        "key": "Precio sin gigbag USD",
        "value": "$1,459.00 USD (-$70 USD)"
      },
      {
        "key": "Precio sin gigbag Bs",
        "value": "Bs 17,580.95"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-m5-swamp-ash-5-nt.webp",
        "alt_text": "Marcus Miller by Sire M5 SWAMP ASH-5 — NT - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_sire_2026",
    "notes": "Incluye gigbag en precio base ($1,529.00 USD / Bs 18,424.45). Opción sin gigbag: $1,459.00 USD (Bs 17,580.95). Existencias por confirmar antes de ofrecer."
  },
  {
    "id": "sire-m5-swamp-ash-5-tbl",
    "name": "Marcus Miller by Sire M5 SWAMP ASH-5 — TBL",
    "slug": "sire-m5-swamp-ash-5-tbl",
    "brand": "Sire",
    "category": "bajos",
    "subcategory": "Bajo eléctrico 5 cuerdas Marcus Miller by Sire",
    "model": "M5 SWAMP ASH-5 · TBL",
    "description_short": "Bajo eléctrico 5 cuerdas Marcus Miller by Sire en acabado Transparent Blue (TBL). Precio base con gigbag: $1,529.00 USD (Bs 18,424.45) · Sin gigbag: $1,459.00 USD (Bs 17,580.95).",
    "description_long": "Marcus Miller by Sire M5 SWAMP ASH-5 — TBL disponible en el catálogo oficial de Don Bolivia. Bajo eléctrico 5 cuerdas Marcus Miller by Sire en acabado Transparent Blue (TBL). Precio base con gigbag: $1,529.00 USD (Bs 18,424.45) · Sin gigbag: $1,459.00 USD (Bs 17,580.95).",
    "price": 1529.0,
    "price_bs": 18424.45,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Línea",
        "value": "Marcus Miller by Sire"
      },
      {
        "key": "Modelo",
        "value": "M5 SWAMP ASH-5"
      },
      {
        "key": "Acabado / Color",
        "value": "Transparent Blue (TBL)"
      },
      {
        "key": "Precio base USD (con gigbag)",
        "value": "$1,529.00 USD"
      },
      {
        "key": "Precio base Bs (TC 12.05)",
        "value": "Bs 18,424.45"
      },
      {
        "key": "Precio sin gigbag USD",
        "value": "$1,459.00 USD (-$70 USD)"
      },
      {
        "key": "Precio sin gigbag Bs",
        "value": "Bs 17,580.95"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-m5-swamp-ash-5-tbl.webp",
        "alt_text": "Marcus Miller by Sire M5 SWAMP ASH-5 — TBL - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_sire_2026",
    "notes": "Incluye gigbag en precio base ($1,529.00 USD / Bs 18,424.45). Opción sin gigbag: $1,459.00 USD (Bs 17,580.95). Existencias por confirmar antes de ofrecer."
  },
  {
    "id": "sire-m2-5-2nd-gen-tbk",
    "name": "Marcus Miller by Sire M2-5 (2nd Gen) — TBK",
    "slug": "sire-m2-5-2nd-gen-tbk",
    "brand": "Sire",
    "category": "bajos",
    "subcategory": "Bajo eléctrico 5 cuerdas Marcus Miller by Sire",
    "model": "M2-5 (2nd Gen) · TBK",
    "description_short": "¡Oferta Fin de Año (-10%)! Antes $940 USD · Ahora $840 USD (Bs 10,122.00). Ahorras $100 USD · 1 unidad disponible.",
    "description_long": "Marcus Miller by Sire M2-5 (2nd Gen) — TBK en promoción especial ¡Descuentazoooo! de Fin de Año en Don Bolivia. Precio regular: $940 USD (Bs 11,327.00) — Precio de oferta: $840 USD (Bs 10,122.00), ahorrando $100 USD (10% de descuento). Stock promocional limitado (1 unidad disponible).",
    "price": 840.0,
    "price_bs": 10122.0,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Línea",
        "value": "Marcus Miller by Sire"
      },
      {
        "key": "Modelo",
        "value": "M2-5 (2nd Gen)"
      },
      {
        "key": "Acabado / Color",
        "value": "Transparent Black (TBK)"
      },
      {
        "key": "Precio base USD (con gigbag)",
        "value": "$1,073.00 USD"
      },
      {
        "key": "Precio base Bs (TC 12.05)",
        "value": "Bs 12,929.65"
      },
      {
        "key": "Precio sin gigbag USD",
        "value": "$1,003.00 USD (-$70 USD)"
      },
      {
        "key": "Precio sin gigbag Bs",
        "value": "Bs 12,086.15"
      },
      {
        "key": "Precio Oferta Fin de Año",
        "value": "$840 USD (Antes $940 USD)"
      },
      {
        "key": "Descuento",
        "value": "-10% (Ahorras $100 USD)"
      },
      {
        "key": "Stock Promocional",
        "value": "1 unidad disponible"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-m2-5-2nd-gen-tbk.webp",
        "alt_text": "Marcus Miller by Sire M2-5 (2nd Gen) — TBK - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_sire_2026",
    "notes": "Oferta Fin de Año (-10%): Antes $940 USD -> Ahora $840 USD. 1 unidad disponible.",
    "original_price": 940.0,
    "original_price_bs": 11327.0,
    "discount_percent": 10,
    "savings_usd": 100.0,
    "promo_units": 1,
    "on_sale": true,
    "sale_label": "M2 - 5 cuerdas",
    "sale_group": "offer-08-m2-5c"
  },
  {
    "id": "sire-s7-fm-tbk",
    "name": "Larry Carlton by Sire S7 FM — TBK",
    "slug": "sire-s7-fm-tbk",
    "brand": "Sire",
    "category": "guitarras",
    "subcategory": "Guitarra eléctrica Larry Carlton by Sire",
    "model": "S7 FM · TBK",
    "description_short": "¡Oferta Fin de Año (-12%)! Antes $1,135 USD · Ahora $990 USD (Bs 11,929.50). Ahorras $145 USD · 1 unidad disponible.",
    "description_long": "Larry Carlton by Sire S7 FM — TBK en promoción especial ¡Descuentazoooo! de Fin de Año en Don Bolivia. Precio regular: $1,135 USD (Bs 13,676.75) — Precio de oferta: $990 USD (Bs 11,929.50), ahorrando $145 USD (12% de descuento). Stock promocional limitado (1 unidad disponible).",
    "price": 990.0,
    "price_bs": 11929.5,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Línea",
        "value": "Larry Carlton by Sire"
      },
      {
        "key": "Modelo",
        "value": "S7 FM"
      },
      {
        "key": "Acabado / Color",
        "value": "Transparent Black (TBK)"
      },
      {
        "key": "Precio base USD (con gigbag)",
        "value": "$1,307.00 USD"
      },
      {
        "key": "Precio base Bs (TC 12.05)",
        "value": "Bs 15,749.35"
      },
      {
        "key": "Precio sin gigbag USD",
        "value": "$1,237.00 USD (-$70 USD)"
      },
      {
        "key": "Precio sin gigbag Bs",
        "value": "Bs 14,905.85"
      },
      {
        "key": "Precio Oferta Fin de Año",
        "value": "$990 USD (Antes $1,135 USD)"
      },
      {
        "key": "Descuento",
        "value": "-12% (Ahorras $145 USD)"
      },
      {
        "key": "Stock Promocional",
        "value": "1 unidad disponible"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-s7-fm-tbk.webp",
        "alt_text": "Larry Carlton by Sire S7 FM — TBK - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_sire_2026",
    "notes": "Oferta Fin de Año (-12%): Antes $1,135 USD -> Ahora $990 USD. 1 unidad disponible.",
    "original_price": 1135.0,
    "original_price_bs": 13676.75,
    "discount_percent": 12,
    "savings_usd": 145.0,
    "promo_units": 1,
    "on_sale": true,
    "sale_label": "Guitarra S7 FM",
    "sale_group": "offer-12-s7-fm"
  },
  {
    "id": "sire-s3-sss-drd",
    "name": "Larry Carlton by Sire S3 SSS — DRD",
    "slug": "sire-s3-sss-drd",
    "brand": "Sire",
    "category": "guitarras",
    "subcategory": "Guitarra eléctrica Larry Carlton by Sire",
    "model": "S3 SSS · DRD",
    "description_short": "¡Oferta Fin de Año (-16%)! Antes $830 USD · Ahora $690 USD (Bs 8,314.50). Ahorras $140 USD · 3 unidades disponibles.",
    "description_long": "Larry Carlton by Sire S3 SSS — DRD en promoción especial ¡Descuentazoooo! de Fin de Año en Don Bolivia. Precio regular: $830 USD (Bs 10,001.50) — Precio de oferta: $690 USD (Bs 8,314.50), ahorrando $140 USD (16% de descuento). Stock promocional limitado (3 unidades disponibles).",
    "price": 690.0,
    "price_bs": 8314.5,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Línea",
        "value": "Larry Carlton by Sire"
      },
      {
        "key": "Modelo",
        "value": "S3 SSS"
      },
      {
        "key": "Acabado / Color",
        "value": "Dakota Red (DRD)"
      },
      {
        "key": "Precio base USD (con gigbag)",
        "value": "$941.00 USD"
      },
      {
        "key": "Precio base Bs (TC 12.05)",
        "value": "Bs 11,339.05"
      },
      {
        "key": "Precio sin gigbag USD",
        "value": "$871.00 USD (-$70 USD)"
      },
      {
        "key": "Precio sin gigbag Bs",
        "value": "Bs 10,495.55"
      },
      {
        "key": "Precio Oferta Fin de Año",
        "value": "$690 USD (Antes $830 USD)"
      },
      {
        "key": "Descuento",
        "value": "-16% (Ahorras $140 USD)"
      },
      {
        "key": "Stock Promocional",
        "value": "3 unidades disponibles"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-s3-sss-drd.webp",
        "alt_text": "Larry Carlton by Sire S3 SSS — DRD - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_sire_2026",
    "notes": "Oferta Fin de Año (-16%): Antes $830 USD -> Ahora $690 USD. 3 unidades disponibles.",
    "original_price": 830.0,
    "original_price_bs": 10001.5,
    "discount_percent": 16,
    "savings_usd": 140.0,
    "promo_units": 3,
    "on_sale": true,
    "sale_label": "Guitarra S3 SSS",
    "sale_group": "offer-11-s3-sss"
  },
  {
    "id": "sire-s3-sss-mlg",
    "name": "Larry Carlton by Sire S3 SSS — MLG",
    "slug": "sire-s3-sss-mlg",
    "brand": "Sire",
    "category": "guitarras",
    "subcategory": "Guitarra eléctrica Larry Carlton by Sire",
    "model": "S3 SSS · MLG",
    "description_short": "¡Oferta Fin de Año (-16%)! Antes $830 USD · Ahora $690 USD (Bs 8,314.50). Ahorras $140 USD · 3 unidades disponibles.",
    "description_long": "Larry Carlton by Sire S3 SSS — MLG en promoción especial ¡Descuentazoooo! de Fin de Año en Don Bolivia. Precio regular: $830 USD (Bs 10,001.50) — Precio de oferta: $690 USD (Bs 8,314.50), ahorrando $140 USD (16% de descuento). Stock promocional limitado (3 unidades disponibles).",
    "price": 690.0,
    "price_bs": 8314.5,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Línea",
        "value": "Larry Carlton by Sire"
      },
      {
        "key": "Modelo",
        "value": "S3 SSS"
      },
      {
        "key": "Acabado / Color",
        "value": "Mild Green (MLG)"
      },
      {
        "key": "Precio base USD (con gigbag)",
        "value": "$941.00 USD"
      },
      {
        "key": "Precio base Bs (TC 12.05)",
        "value": "Bs 11,339.05"
      },
      {
        "key": "Precio sin gigbag USD",
        "value": "$871.00 USD (-$70 USD)"
      },
      {
        "key": "Precio sin gigbag Bs",
        "value": "Bs 10,495.55"
      },
      {
        "key": "Precio Oferta Fin de Año",
        "value": "$690 USD (Antes $830 USD)"
      },
      {
        "key": "Descuento",
        "value": "-16% (Ahorras $140 USD)"
      },
      {
        "key": "Stock Promocional",
        "value": "3 unidades disponibles"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-s3-sss-mlg.webp",
        "alt_text": "Larry Carlton by Sire S3 SSS — MLG - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_sire_2026",
    "notes": "Oferta Fin de Año (-16%): Antes $830 USD -> Ahora $690 USD. 3 unidades disponibles.",
    "original_price": 830.0,
    "original_price_bs": 10001.5,
    "discount_percent": 16,
    "savings_usd": 140.0,
    "promo_units": 3,
    "on_sale": true,
    "sale_label": "Guitarra S3 SSS",
    "sale_group": "offer-11-s3-sss"
  },
  {
    "id": "sire-sire-strap-brn",
    "name": "Sire Strap — BRN",
    "slug": "sire-sire-strap-brn",
    "brand": "Sire",
    "category": "accesorios",
    "subcategory": "Correa oficial Sire",
    "model": "Sire Strap · BRN",
    "description_short": "Correa oficial Sire en acabado Brown (BRN). Precio único: $60.00 USD (Bs 723.00).",
    "description_long": "Sire Strap — BRN disponible en el catálogo oficial de Don Bolivia. Correa oficial Sire en acabado Brown (BRN). Precio único: $60.00 USD (Bs 723.00).",
    "price": 60.0,
    "price_bs": 723.0,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Línea",
        "value": "Sire"
      },
      {
        "key": "Modelo",
        "value": "Sire Strap"
      },
      {
        "key": "Acabado / Color",
        "value": "Brown (BRN)"
      },
      {
        "key": "Precio USD",
        "value": "$60.00 USD"
      },
      {
        "key": "Precio base Bs (TC 12.05)",
        "value": "Bs 723.00"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-sire-strap-brn.webp",
        "alt_text": "Sire Strap — BRN - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_sire_2026",
    "notes": "Precio único: $60.00 USD (Bs 723.00). Existencias por confirmar."
  },
  {
    "id": "sire-sire-strap-blk",
    "name": "Sire Strap — BLK",
    "slug": "sire-sire-strap-blk",
    "brand": "Sire",
    "category": "accesorios",
    "subcategory": "Correa oficial Sire",
    "model": "Sire Strap · BLK",
    "description_short": "Correa oficial Sire en acabado Black (BLK). Precio único: $60.00 USD (Bs 723.00).",
    "description_long": "Sire Strap — BLK disponible en el catálogo oficial de Don Bolivia. Correa oficial Sire en acabado Black (BLK). Precio único: $60.00 USD (Bs 723.00).",
    "price": 60.0,
    "price_bs": 723.0,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Sire"
      },
      {
        "key": "Línea",
        "value": "Sire"
      },
      {
        "key": "Modelo",
        "value": "Sire Strap"
      },
      {
        "key": "Acabado / Color",
        "value": "Black (BLK)"
      },
      {
        "key": "Precio USD",
        "value": "$60.00 USD"
      },
      {
        "key": "Precio base Bs (TC 12.05)",
        "value": "Bs 723.00"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/sire/sire-sire-strap-blk.webp",
        "alt_text": "Sire Strap — BLK - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_sire_2026",
    "notes": "Precio único: $60.00 USD (Bs 723.00). Existencias por confirmar."
  },
  {
    "id": "donner-ec6866",
    "name": "Donner HUSH-I PRO Guitar Natural Spruce",
    "slug": "donner-hush-i-pro-guitar-natural-spruce-ec6866",
    "brand": "Donner",
    "category": "guitarras",
    "subcategory": "Guitarra Donner",
    "model": "EC6866",
    "description_short": "¡Especial Diciembre (-13%)! Antes $528 USD · Ahora $460 USD (Bs 5,543.00). Ahorras $68 USD · Válido hasta el 31/12/2026.",
    "description_long": "Donner HUSH-I PRO Guitar Natural Spruce en promoción Especial de Diciembre en Don Bolivia. Precio regular: $528 USD (Bs 6,362.40) — Precio promo: $460 USD (Bs 5,543.00), ahorrando $68 USD (13% de descuento). Válido hasta el 31/12/2026. Disponible en showroom Cochabamba con envíos asegurados a toda Bolivia.",
    "price": 460.0,
    "price_bs": 5543.0,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Donner"
      },
      {
        "key": "SKU",
        "value": "EC6866"
      },
      {
        "key": "Categoría",
        "value": "Guitarra Donner"
      },
      {
        "key": "Precio publicado USD",
        "value": "$528.00 USD"
      },
      {
        "key": "Precio publicado Bs (TC 12.05)",
        "value": "Bs 6,362.40"
      },
      {
        "key": "Precio Antes",
        "value": "$528 USD"
      },
      {
        "key": "Precio Oferta Diciembre",
        "value": "$460 USD (Bs 5,543.00)"
      },
      {
        "key": "Descuento",
        "value": "-13% (Ahorras $68 USD)"
      },
      {
        "key": "Vigencia Promoción",
        "value": "Hasta el 31/12/2026"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/donner/donner-ec6866.webp",
        "alt_text": "Donner HUSH-I PRO Guitar Natural Spruce - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_donner_2026",
    "notes": "Especial Diciembre Donner (-13%): Antes $528 USD -> Ahora $460 USD. Hasta el 31/12/2026.",
    "original_price": 528.0,
    "original_price_bs": 6362.4,
    "discount_percent": 13,
    "savings_usd": 68.0,
    "on_sale": true,
    "sale_label": "HUSH-I PRO · Natural",
    "sale_group": "offer-donner-05-hush-i-pro-natural"
  },
  {
    "id": "donner-ec6868",
    "name": "Donner HUSH-I PRO Guitar White",
    "slug": "donner-hush-i-pro-guitar-white-ec6868",
    "brand": "Donner",
    "category": "guitarras",
    "subcategory": "Guitarra Donner",
    "model": "EC6868",
    "description_short": "¡Especial Diciembre (-13%)! Antes $528 USD · Ahora $460 USD (Bs 5,543.00). Ahorras $68 USD · Válido hasta el 31/12/2026.",
    "description_long": "Donner HUSH-I PRO Guitar White en promoción Especial de Diciembre en Don Bolivia. Precio regular: $528 USD (Bs 6,362.40) — Precio promo: $460 USD (Bs 5,543.00), ahorrando $68 USD (13% de descuento). Válido hasta el 31/12/2026. Disponible en showroom Cochabamba con envíos asegurados a toda Bolivia.",
    "price": 460.0,
    "price_bs": 5543.0,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Donner"
      },
      {
        "key": "SKU",
        "value": "EC6868"
      },
      {
        "key": "Categoría",
        "value": "Guitarra Donner"
      },
      {
        "key": "Precio publicado USD",
        "value": "$528.00 USD"
      },
      {
        "key": "Precio publicado Bs (TC 12.05)",
        "value": "Bs 6,362.40"
      },
      {
        "key": "Precio Antes",
        "value": "$528 USD"
      },
      {
        "key": "Precio Oferta Diciembre",
        "value": "$460 USD (Bs 5,543.00)"
      },
      {
        "key": "Descuento",
        "value": "-13% (Ahorras $68 USD)"
      },
      {
        "key": "Vigencia Promoción",
        "value": "Hasta el 31/12/2026"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/donner/donner-ec6868.webp",
        "alt_text": "Donner HUSH-I PRO Guitar White - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_donner_2026",
    "notes": "Especial Diciembre Donner (-13%): Antes $528 USD -> Ahora $460 USD. Hasta el 31/12/2026.",
    "original_price": 528.0,
    "original_price_bs": 6362.4,
    "discount_percent": 13,
    "savings_usd": 68.0,
    "on_sale": true,
    "sale_label": "HUSH-I PRO · Blanca",
    "sale_group": "offer-donner-06-hush-i-pro-blanca"
  },
  {
    "id": "donner-ec7029",
    "name": "Donner HUSH-X PRO Guitar White",
    "slug": "donner-hush-x-pro-guitar-white-ec7029",
    "brand": "Donner",
    "category": "guitarras",
    "subcategory": "Guitarra Donner",
    "model": "EC7029",
    "description_short": "¡Especial Diciembre (-12%)! Antes $605 USD · Ahora $530 USD (Bs 6,386.50). Ahorras $75 USD · Válido hasta el 31/12/2026.",
    "description_long": "Donner HUSH-X PRO Guitar White en promoción Especial de Diciembre en Don Bolivia. Precio regular: $605 USD (Bs 7,290.25) — Precio promo: $530 USD (Bs 6,386.50), ahorrando $75 USD (12% de descuento). Válido hasta el 31/12/2026. Disponible en showroom Cochabamba con envíos asegurados a toda Bolivia.",
    "price": 530.0,
    "price_bs": 6386.5,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Donner"
      },
      {
        "key": "SKU",
        "value": "EC7029"
      },
      {
        "key": "Categoría",
        "value": "Guitarra Donner"
      },
      {
        "key": "Precio publicado USD",
        "value": "$605.00 USD"
      },
      {
        "key": "Precio publicado Bs (TC 12.05)",
        "value": "Bs 7,290.25"
      },
      {
        "key": "Precio Antes",
        "value": "$605 USD"
      },
      {
        "key": "Precio Oferta Diciembre",
        "value": "$530 USD (Bs 6,386.50)"
      },
      {
        "key": "Descuento",
        "value": "-12% (Ahorras $75 USD)"
      },
      {
        "key": "Vigencia Promoción",
        "value": "Hasta el 31/12/2026"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/donner/donner-ec7029.webp",
        "alt_text": "Donner HUSH-X PRO Guitar White - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_donner_2026",
    "notes": "Especial Diciembre Donner (-12%): Antes $605 USD -> Ahora $530 USD. Hasta el 31/12/2026.",
    "original_price": 605.0,
    "original_price_bs": 7290.25,
    "discount_percent": 12,
    "savings_usd": 75.0,
    "on_sale": true,
    "sale_label": "HUSH-X PRO · Blanca",
    "sale_group": "offer-donner-07-hush-x-pro-blanca"
  },
  {
    "id": "donner-ec7030",
    "name": "Donner HUSH-X PRO Guitar Black",
    "slug": "donner-hush-x-pro-guitar-black-ec7030",
    "brand": "Donner",
    "category": "guitarras",
    "subcategory": "Guitarra Donner",
    "model": "EC7030",
    "description_short": "¡Especial Diciembre (-12%)! Antes $605 USD · Ahora $530 USD (Bs 6,386.50). Ahorras $75 USD · Válido hasta el 31/12/2026.",
    "description_long": "Donner HUSH-X PRO Guitar Black en promoción Especial de Diciembre en Don Bolivia. Precio regular: $605 USD (Bs 7,290.25) — Precio promo: $530 USD (Bs 6,386.50), ahorrando $75 USD (12% de descuento). Válido hasta el 31/12/2026. Disponible en showroom Cochabamba con envíos asegurados a toda Bolivia.",
    "price": 530.0,
    "price_bs": 6386.5,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Donner"
      },
      {
        "key": "SKU",
        "value": "EC7030"
      },
      {
        "key": "Categoría",
        "value": "Guitarra Donner"
      },
      {
        "key": "Precio publicado USD",
        "value": "$605.00 USD"
      },
      {
        "key": "Precio publicado Bs (TC 12.05)",
        "value": "Bs 7,290.25"
      },
      {
        "key": "Precio Antes",
        "value": "$605 USD"
      },
      {
        "key": "Precio Oferta Diciembre",
        "value": "$530 USD (Bs 6,386.50)"
      },
      {
        "key": "Descuento",
        "value": "-12% (Ahorras $75 USD)"
      },
      {
        "key": "Vigencia Promoción",
        "value": "Hasta el 31/12/2026"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/donner/donner-ec7030.webp",
        "alt_text": "Donner HUSH-X PRO Guitar Black - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_donner_2026",
    "notes": "Especial Diciembre Donner (-12%): Antes $605 USD -> Ahora $530 USD. Hasta el 31/12/2026.",
    "original_price": 605.0,
    "original_price_bs": 7290.25,
    "discount_percent": 12,
    "savings_usd": 75.0,
    "on_sale": true,
    "sale_label": "HUSH-X PRO · Negra",
    "sale_group": "offer-donner-08-hush-x-pro-negra"
  },
  {
    "id": "donner-ec7251",
    "name": "Donner HUSH-C SUNBURST Classical Guitar",
    "slug": "donner-hush-c-sunburst-classical-guitar-ec7251",
    "brand": "Donner",
    "category": "guitarras",
    "subcategory": "Guitarra Donner",
    "model": "EC7251",
    "description_short": "¡Especial Diciembre (-9%)! Antes $418 USD · Ahora $380 USD (Bs 4,579.00). Ahorras $38 USD · Válido hasta el 31/12/2026.",
    "description_long": "Donner HUSH-C SUNBURST Classical Guitar en promoción Especial de Diciembre en Don Bolivia. Precio regular: $418 USD (Bs 5,036.90) — Precio promo: $380 USD (Bs 4,579.00), ahorrando $38 USD (9% de descuento). Válido hasta el 31/12/2026. Disponible en showroom Cochabamba con envíos asegurados a toda Bolivia.",
    "price": 380.0,
    "price_bs": 4579.0,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Donner"
      },
      {
        "key": "SKU",
        "value": "EC7251"
      },
      {
        "key": "Categoría",
        "value": "Guitarra Donner"
      },
      {
        "key": "Precio publicado USD",
        "value": "$418.00 USD"
      },
      {
        "key": "Precio publicado Bs (TC 12.05)",
        "value": "Bs 5,036.90"
      },
      {
        "key": "Precio Antes",
        "value": "$418 USD"
      },
      {
        "key": "Precio Oferta Diciembre",
        "value": "$380 USD (Bs 4,579.00)"
      },
      {
        "key": "Descuento",
        "value": "-9% (Ahorras $38 USD)"
      },
      {
        "key": "Vigencia Promoción",
        "value": "Hasta el 31/12/2026"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/donner/donner-ec7251.webp",
        "alt_text": "Donner HUSH-C SUNBURST Classical Guitar - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_donner_2026",
    "notes": "Especial Diciembre Donner (-9%): Antes $418 USD -> Ahora $380 USD. Hasta el 31/12/2026.",
    "original_price": 418.0,
    "original_price_bs": 5036.9,
    "discount_percent": 9,
    "savings_usd": 38.0,
    "on_sale": true,
    "sale_label": "HUSH-C · Sunburst",
    "sale_group": "offer-donner-03-hush-c-sunburst"
  },
  {
    "id": "donner-ec7252",
    "name": "Donner HUSH-C BLACK Nylon String Classical Guitar",
    "slug": "donner-hush-c-black-nylon-string-classical-guitar-ec7252",
    "brand": "Donner",
    "category": "guitarras",
    "subcategory": "Guitarra Donner",
    "model": "EC7252",
    "description_short": "¡Especial Diciembre (-9%)! Antes $418 USD · Ahora $380 USD (Bs 4,579.00). Ahorras $38 USD · Válido hasta el 31/12/2026.",
    "description_long": "Donner HUSH-C BLACK Nylon String Classical Guitar en promoción Especial de Diciembre en Don Bolivia. Precio regular: $418 USD (Bs 5,036.90) — Precio promo: $380 USD (Bs 4,579.00), ahorrando $38 USD (9% de descuento). Válido hasta el 31/12/2026. Disponible en showroom Cochabamba con envíos asegurados a toda Bolivia.",
    "price": 380.0,
    "price_bs": 4579.0,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Donner"
      },
      {
        "key": "SKU",
        "value": "EC7252"
      },
      {
        "key": "Categoría",
        "value": "Guitarra Donner"
      },
      {
        "key": "Precio publicado USD",
        "value": "$418.00 USD"
      },
      {
        "key": "Precio publicado Bs (TC 12.05)",
        "value": "Bs 5,036.90"
      },
      {
        "key": "Precio Antes",
        "value": "$418 USD"
      },
      {
        "key": "Precio Oferta Diciembre",
        "value": "$380 USD (Bs 4,579.00)"
      },
      {
        "key": "Descuento",
        "value": "-9% (Ahorras $38 USD)"
      },
      {
        "key": "Vigencia Promoción",
        "value": "Hasta el 31/12/2026"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/donner/donner-ec7252.webp",
        "alt_text": "Donner HUSH-C BLACK Nylon String Classical Guitar - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_donner_2026",
    "notes": "Especial Diciembre Donner (-9%): Antes $418 USD -> Ahora $380 USD. Hasta el 31/12/2026.",
    "original_price": 418.0,
    "original_price_bs": 5036.9,
    "discount_percent": 9,
    "savings_usd": 38.0,
    "on_sale": true,
    "sale_label": "HUSH-C · Negra",
    "sale_group": "offer-donner-04-hush-c-negra"
  },
  {
    "id": "donner-ec6961",
    "name": "Donner DST-80 Matton Black Electric Guitar with Amplifier,Strap,String,Tuner,Cable,Capo and Pick",
    "slug": "donner-dst-80-matton-black-electric-guitar-with-amplifier-strap-string-tuner-cable-capo-and-pick-ec6961",
    "brand": "Donner",
    "category": "guitarras",
    "subcategory": "Guitarra Donner",
    "model": "EC6961",
    "description_short": "¡Especial Diciembre (-22%)! Antes $385 USD · Ahora $300 USD (Bs 3,615.00). Ahorras $85 USD · Válido hasta el 31/12/2026.",
    "description_long": "Donner DST-80 Matton Black Electric Guitar with Amplifier,Strap,String,Tuner,Cable,Capo and Pick en promoción Especial de Diciembre en Don Bolivia. Precio regular: $385 USD (Bs 4,639.25) — Precio promo: $300 USD (Bs 3,615.00), ahorrando $85 USD (22% de descuento). Válido hasta el 31/12/2026. Disponible en showroom Cochabamba con envíos asegurados a toda Bolivia.",
    "price": 300.0,
    "price_bs": 3615.0,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Donner"
      },
      {
        "key": "SKU",
        "value": "EC6961"
      },
      {
        "key": "Categoría",
        "value": "Guitarra Donner"
      },
      {
        "key": "Precio publicado USD",
        "value": "$333.34 USD"
      },
      {
        "key": "Precio publicado Bs (TC 12.05)",
        "value": "Bs 4,016.75"
      },
      {
        "key": "Precio Antes",
        "value": "$385 USD"
      },
      {
        "key": "Precio Oferta Diciembre",
        "value": "$300 USD (Bs 3,615.00)"
      },
      {
        "key": "Descuento",
        "value": "-22% (Ahorras $85 USD)"
      },
      {
        "key": "Vigencia Promoción",
        "value": "Hasta el 31/12/2026"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/donner/donner-ec6961.webp",
        "alt_text": "Donner DST-80 Matton Black Electric Guitar with Amplifier,Strap,String,Tuner,Cable,Capo and Pick - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_donner_2026",
    "notes": "Especial Diciembre Donner (-22%): Antes $385 USD -> Ahora $300 USD. Hasta el 31/12/2026.",
    "original_price": 385.0,
    "original_price_bs": 4639.25,
    "discount_percent": 22,
    "savings_usd": 85.0,
    "on_sale": true,
    "sale_label": "DST-80 · Kit Negro",
    "sale_group": "offer-donner-01-dst80-negro"
  },
  {
    "id": "donner-ec6960",
    "name": "Donner DST-80 Surf Green Electric Guitar with Amplifier,Strap,String,Tuner,Cable,Capo and Pick",
    "slug": "donner-dst-80-surf-green-electric-guitar-with-amplifier-strap-string-tuner-cable-capo-and-pick-ec6960",
    "brand": "Donner",
    "category": "guitarras",
    "subcategory": "Guitarra Donner",
    "model": "EC6960",
    "description_short": "¡Especial Diciembre (-22%)! Antes $385 USD · Ahora $300 USD (Bs 3,615.00). Ahorras $85 USD · Válido hasta el 31/12/2026.",
    "description_long": "Donner DST-80 Surf Green Electric Guitar with Amplifier,Strap,String,Tuner,Cable,Capo and Pick en promoción Especial de Diciembre en Don Bolivia. Precio regular: $385 USD (Bs 4,639.25) — Precio promo: $300 USD (Bs 3,615.00), ahorrando $85 USD (22% de descuento). Válido hasta el 31/12/2026. Disponible en showroom Cochabamba con envíos asegurados a toda Bolivia.",
    "price": 300.0,
    "price_bs": 3615.0,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Donner"
      },
      {
        "key": "SKU",
        "value": "EC6960"
      },
      {
        "key": "Categoría",
        "value": "Guitarra Donner"
      },
      {
        "key": "Precio publicado USD",
        "value": "$333.34 USD"
      },
      {
        "key": "Precio publicado Bs (TC 12.05)",
        "value": "Bs 4,016.75"
      },
      {
        "key": "Precio Antes",
        "value": "$385 USD"
      },
      {
        "key": "Precio Oferta Diciembre",
        "value": "$300 USD (Bs 3,615.00)"
      },
      {
        "key": "Descuento",
        "value": "-22% (Ahorras $85 USD)"
      },
      {
        "key": "Vigencia Promoción",
        "value": "Hasta el 31/12/2026"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/donner/donner-ec6960.webp",
        "alt_text": "Donner DST-80 Surf Green Electric Guitar with Amplifier,Strap,String,Tuner,Cable,Capo and Pick - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_donner_2026",
    "notes": "Especial Diciembre Donner (-22%): Antes $385 USD -> Ahora $300 USD. Hasta el 31/12/2026.",
    "original_price": 385.0,
    "original_price_bs": 4639.25,
    "discount_percent": 22,
    "savings_usd": 85.0,
    "on_sale": true,
    "sale_label": "DST-80 · Kit Surf Green",
    "sale_group": "offer-donner-02-dst80-surf-green"
  },
  {
    "id": "donner-ec1790",
    "name": "Donner Arena Multi-FX Pedal Amp-Modeller",
    "slug": "donner-arena-multi-fx-pedal-amp-modeller-ec1790",
    "brand": "Donner",
    "category": "pedales-efectos",
    "subcategory": "Procesador / Pedal de efectos Donner",
    "model": "EC1790",
    "description_short": "¡Especial Diciembre (-12%)! Antes $385 USD · Ahora $340 USD (Bs 4,097.00). Ahorras $45 USD · Válido hasta el 31/12/2026.",
    "description_long": "Donner Arena Multi-FX Pedal Amp-Modeller en promoción Especial de Diciembre en Don Bolivia. Precio regular: $385 USD (Bs 4,639.25) — Precio promo: $340 USD (Bs 4,097.00), ahorrando $45 USD (12% de descuento). Válido hasta el 31/12/2026. Disponible en showroom Cochabamba con envíos asegurados a toda Bolivia.",
    "price": 340.0,
    "price_bs": 4097.0,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Donner"
      },
      {
        "key": "SKU",
        "value": "EC1790"
      },
      {
        "key": "Categoría",
        "value": "Procesador / Pedal de efectos Donner"
      },
      {
        "key": "Precio publicado USD",
        "value": "$385.00 USD"
      },
      {
        "key": "Precio publicado Bs (TC 12.05)",
        "value": "Bs 4,639.25"
      },
      {
        "key": "Precio Antes",
        "value": "$385 USD"
      },
      {
        "key": "Precio Oferta Diciembre",
        "value": "$340 USD (Bs 4,097.00)"
      },
      {
        "key": "Descuento",
        "value": "-12% (Ahorras $45 USD)"
      },
      {
        "key": "Vigencia Promoción",
        "value": "Hasta el 31/12/2026"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/donner/donner-ec1790.webp",
        "alt_text": "Donner Arena Multi-FX Pedal Amp-Modeller - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_donner_2026",
    "notes": "Especial Diciembre Donner (-12%): Antes $385 USD -> Ahora $340 USD. Hasta el 31/12/2026.",
    "original_price": 385.0,
    "original_price_bs": 4639.25,
    "discount_percent": 12,
    "savings_usd": 45.0,
    "on_sale": true,
    "sale_label": "Arena 2000 · Multiefectos",
    "sale_group": "offer-donner-16-arena-2000"
  },
  {
    "id": "donner-ec6928",
    "name": "Donner Ultra Dual Series Multi Effects Acoustic Preamp Loop",
    "slug": "donner-ultra-dual-series-multi-effects-acoustic-preamp-loop-ec6928",
    "brand": "Donner",
    "category": "pedales-efectos",
    "subcategory": "Procesador / Pedal de efectos Donner",
    "model": "EC6928",
    "description_short": "¡Especial Diciembre (-16%)! Antes $440 USD · Ahora $370 USD (Bs 4,458.50). Ahorras $70 USD · Válido hasta el 31/12/2026.",
    "description_long": "Donner Ultra Dual Series Multi Effects Acoustic Preamp Loop en promoción Especial de Diciembre en Don Bolivia. Precio regular: $440 USD (Bs 5,302.00) — Precio promo: $370 USD (Bs 4,458.50), ahorrando $70 USD (16% de descuento). Válido hasta el 31/12/2026. Disponible en showroom Cochabamba con envíos asegurados a toda Bolivia.",
    "price": 370.0,
    "price_bs": 4458.5,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Donner"
      },
      {
        "key": "SKU",
        "value": "EC6928"
      },
      {
        "key": "Categoría",
        "value": "Procesador / Pedal de efectos Donner"
      },
      {
        "key": "Precio publicado USD",
        "value": "$440.00 USD"
      },
      {
        "key": "Precio publicado Bs (TC 12.05)",
        "value": "Bs 5,302.00"
      },
      {
        "key": "Precio Antes",
        "value": "$440 USD"
      },
      {
        "key": "Precio Oferta Diciembre",
        "value": "$370 USD (Bs 4,458.50)"
      },
      {
        "key": "Descuento",
        "value": "-16% (Ahorras $70 USD)"
      },
      {
        "key": "Vigencia Promoción",
        "value": "Hasta el 31/12/2026"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/donner/donner-ec6928.webp",
        "alt_text": "Donner Ultra Dual Series Multi Effects Acoustic Preamp Loop - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_donner_2026",
    "notes": "Especial Diciembre Donner (-16%): Antes $440 USD -> Ahora $370 USD. Hasta el 31/12/2026.",
    "original_price": 440.0,
    "original_price_bs": 5302.0,
    "discount_percent": 16,
    "savings_usd": 70.0,
    "on_sale": true,
    "sale_label": "Ultra Dual · Preamp Acústico",
    "sale_group": "offer-donner-15-ultra-dual"
  },
  {
    "id": "donner-ec7031",
    "name": "Donner PocketX Guitar/Bass AMP Modeler Multi Effects Processor",
    "slug": "donner-pocketx-guitar-bass-amp-modeler-multi-effects-processor-ec7031",
    "brand": "Donner",
    "category": "pedales-efectos",
    "subcategory": "Procesador / Pedal de efectos Donner",
    "model": "EC7031",
    "description_short": "¡Especial Diciembre (-14%)! Antes $198 USD · Ahora $170 USD (Bs 2,048.50). Ahorras $28 USD · Válido hasta el 31/12/2026.",
    "description_long": "Donner PocketX Guitar/Bass AMP Modeler Multi Effects Processor en promoción Especial de Diciembre en Don Bolivia. Precio regular: $198 USD (Bs 2,385.90) — Precio promo: $170 USD (Bs 2,048.50), ahorrando $28 USD (14% de descuento). Válido hasta el 31/12/2026. Disponible en showroom Cochabamba con envíos asegurados a toda Bolivia.",
    "price": 170.0,
    "price_bs": 2048.5,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Donner"
      },
      {
        "key": "SKU",
        "value": "EC7031"
      },
      {
        "key": "Categoría",
        "value": "Procesador / Pedal de efectos Donner"
      },
      {
        "key": "Precio publicado USD",
        "value": "$198.00 USD"
      },
      {
        "key": "Precio publicado Bs (TC 12.05)",
        "value": "Bs 2,385.90"
      },
      {
        "key": "Precio Antes",
        "value": "$198 USD"
      },
      {
        "key": "Precio Oferta Diciembre",
        "value": "$170 USD (Bs 2,048.50)"
      },
      {
        "key": "Descuento",
        "value": "-14% (Ahorras $28 USD)"
      },
      {
        "key": "Vigencia Promoción",
        "value": "Hasta el 31/12/2026"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/donner/donner-ec7031.webp",
        "alt_text": "Donner PocketX Guitar/Bass AMP Modeler Multi Effects Processor - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_donner_2026",
    "notes": "Especial Diciembre Donner (-14%): Antes $198 USD -> Ahora $170 USD. Hasta el 31/12/2026.",
    "original_price": 198.0,
    "original_price_bs": 2385.9,
    "discount_percent": 14,
    "savings_usd": 28.0,
    "on_sale": true,
    "sale_label": "PocketX · Multiefectos",
    "sale_group": "offer-donner-14-pocketx"
  },
  {
    "id": "donner-ec6681",
    "name": "Donner DDP-60 Semi-weighted Upright Digital Piano",
    "slug": "donner-ddp-60-semi-weighted-upright-digital-piano-ec6681",
    "brand": "Donner",
    "category": "otros-instrumentos",
    "subcategory": "Piano digital / Batería electrónica Donner",
    "model": "EC6681",
    "description_short": "¡Especial Diciembre (-11%)! Antes $550 USD · Ahora $490 USD (Bs 5,904.50). Ahorras $60 USD · Válido hasta el 31/12/2026.",
    "description_long": "Donner DDP-60 Semi-weighted Upright Digital Piano en promoción Especial de Diciembre en Don Bolivia. Precio regular: $550 USD (Bs 6,627.50) — Precio promo: $490 USD (Bs 5,904.50), ahorrando $60 USD (11% de descuento). Válido hasta el 31/12/2026. Disponible en showroom Cochabamba con envíos asegurados a toda Bolivia.",
    "price": 490.0,
    "price_bs": 5904.5,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Donner"
      },
      {
        "key": "SKU",
        "value": "EC6681"
      },
      {
        "key": "Categoría",
        "value": "Piano digital / Batería electrónica Donner"
      },
      {
        "key": "Precio publicado USD",
        "value": "$550.00 USD"
      },
      {
        "key": "Precio publicado Bs (TC 12.05)",
        "value": "Bs 6,627.50"
      },
      {
        "key": "Precio Antes",
        "value": "$550 USD"
      },
      {
        "key": "Precio Oferta Diciembre",
        "value": "$490 USD (Bs 5,904.50)"
      },
      {
        "key": "Descuento",
        "value": "-11% (Ahorras $60 USD)"
      },
      {
        "key": "Vigencia Promoción",
        "value": "Hasta el 31/12/2026"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/donner/donner-ec6681.webp",
        "alt_text": "Donner DDP-60 Semi-weighted Upright Digital Piano - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_donner_2026",
    "notes": "Especial Diciembre Donner (-11%): Antes $550 USD -> Ahora $490 USD. Hasta el 31/12/2026.",
    "original_price": 550.0,
    "original_price_bs": 6627.5,
    "discount_percent": 11,
    "savings_usd": 60.0,
    "on_sale": true,
    "sale_label": "DDP-60 · Piano Digital",
    "sale_group": "offer-donner-11-ddp60"
  },
  {
    "id": "donner-ec7220",
    "name": "Donner DHP-100 PRO Digital Piano Brown",
    "slug": "donner-dhp-100-pro-digital-piano-brown-ec7220",
    "brand": "Donner",
    "category": "otros-instrumentos",
    "subcategory": "Piano digital / Batería electrónica Donner",
    "model": "EC7220",
    "description_short": "¡Especial Diciembre (-12%)! Antes $715 USD · Ahora $630 USD (Bs 7,591.50). Ahorras $85 USD · Válido hasta el 31/12/2026.",
    "description_long": "Donner DHP-100 PRO Digital Piano Brown en promoción Especial de Diciembre en Don Bolivia. Precio regular: $715 USD (Bs 8,615.75) — Precio promo: $630 USD (Bs 7,591.50), ahorrando $85 USD (12% de descuento). Válido hasta el 31/12/2026. Disponible en showroom Cochabamba con envíos asegurados a toda Bolivia.",
    "price": 630.0,
    "price_bs": 7591.5,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Donner"
      },
      {
        "key": "SKU",
        "value": "EC7220"
      },
      {
        "key": "Categoría",
        "value": "Piano digital / Batería electrónica Donner"
      },
      {
        "key": "Precio publicado USD",
        "value": "$715.00 USD"
      },
      {
        "key": "Precio publicado Bs (TC 12.05)",
        "value": "Bs 8,615.75"
      },
      {
        "key": "Precio Antes",
        "value": "$715 USD"
      },
      {
        "key": "Precio Oferta Diciembre",
        "value": "$630 USD (Bs 7,591.50)"
      },
      {
        "key": "Descuento",
        "value": "-12% (Ahorras $85 USD)"
      },
      {
        "key": "Vigencia Promoción",
        "value": "Hasta el 31/12/2026"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/donner/donner-ec7220.webp",
        "alt_text": "Donner DHP-100 PRO Digital Piano Brown - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_donner_2026",
    "notes": "Especial Diciembre Donner (-12%): Antes $715 USD -> Ahora $630 USD. Hasta el 31/12/2026.",
    "original_price": 715.0,
    "original_price_bs": 8615.75,
    "discount_percent": 12,
    "savings_usd": 85.0,
    "on_sale": true,
    "sale_label": "DHP-100 PRO · Piano Digital",
    "sale_group": "offer-donner-12-dhp100-pro"
  },
  {
    "id": "donner-ec6773",
    "name": "DONNER DDP-80 PRO Digital piano",
    "slug": "donner-ddp-80-pro-digital-piano-ec6773",
    "brand": "Donner",
    "category": "otros-instrumentos",
    "subcategory": "Piano digital / Batería electrónica Donner",
    "model": "EC6773",
    "description_short": "¡Especial Diciembre (-12%)! Antes $1,540 USD · Ahora $1,350 USD (Bs 16,267.50). Ahorras $190 USD · Válido hasta el 31/12/2026.",
    "description_long": "DONNER DDP-80 PRO Digital piano en promoción Especial de Diciembre en Don Bolivia. Precio regular: $1,540 USD (Bs 18,557.00) — Precio promo: $1,350 USD (Bs 16,267.50), ahorrando $190 USD (12% de descuento). Válido hasta el 31/12/2026. Disponible en showroom Cochabamba con envíos asegurados a toda Bolivia.",
    "price": 1350.0,
    "price_bs": 16267.5,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Donner"
      },
      {
        "key": "SKU",
        "value": "EC6773"
      },
      {
        "key": "Categoría",
        "value": "Piano digital / Batería electrónica Donner"
      },
      {
        "key": "Precio publicado USD",
        "value": "$1,540.00 USD"
      },
      {
        "key": "Precio publicado Bs (TC 12.05)",
        "value": "Bs 18,557.00"
      },
      {
        "key": "Precio Antes",
        "value": "$1,540 USD"
      },
      {
        "key": "Precio Oferta Diciembre",
        "value": "$1,350 USD (Bs 16,267.50)"
      },
      {
        "key": "Descuento",
        "value": "-12% (Ahorras $190 USD)"
      },
      {
        "key": "Vigencia Promoción",
        "value": "Hasta el 31/12/2026"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/donner/donner-ec6773.webp",
        "alt_text": "DONNER DDP-80 PRO Digital piano - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_donner_2026",
    "notes": "Especial Diciembre Donner (-12%): Antes $1,540 USD -> Ahora $1,350 USD. Hasta el 31/12/2026.",
    "original_price": 1540.0,
    "original_price_bs": 18557.0,
    "discount_percent": 12,
    "savings_usd": 190.0,
    "on_sale": true,
    "sale_label": "DDP-80 PRO · Piano Digital",
    "sale_group": "offer-donner-13-ddp80-pro"
  },
  {
    "id": "donner-ec6724",
    "name": "DONNER DEK-620 61 KEYS ELECTRONIC PIANO Bundle",
    "slug": "donner-dek-620-61-keys-electronic-piano-bundle-ec6724",
    "brand": "Donner",
    "category": "otros-instrumentos",
    "subcategory": "Piano digital / Batería electrónica Donner",
    "model": "EC6724",
    "description_short": "¡Especial Diciembre (-18%)! Antes $352 USD · Ahora $290 USD (Bs 3,494.50). Ahorras $62 USD · Válido hasta el 31/12/2026.",
    "description_long": "DONNER DEK-620 61 KEYS ELECTRONIC PIANO Bundle en promoción Especial de Diciembre en Don Bolivia. Precio regular: $352 USD (Bs 4,241.60) — Precio promo: $290 USD (Bs 3,494.50), ahorrando $62 USD (18% de descuento). Válido hasta el 31/12/2026. Disponible en showroom Cochabamba con envíos asegurados a toda Bolivia.",
    "price": 290.0,
    "price_bs": 3494.5,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Donner"
      },
      {
        "key": "SKU",
        "value": "EC6724"
      },
      {
        "key": "Categoría",
        "value": "Piano digital / Batería electrónica Donner"
      },
      {
        "key": "Precio publicado USD",
        "value": "$352.00 USD"
      },
      {
        "key": "Precio publicado Bs (TC 12.05)",
        "value": "Bs 4,241.60"
      },
      {
        "key": "Precio Antes",
        "value": "$352 USD"
      },
      {
        "key": "Precio Oferta Diciembre",
        "value": "$290 USD (Bs 3,494.50)"
      },
      {
        "key": "Descuento",
        "value": "-18% (Ahorras $62 USD)"
      },
      {
        "key": "Vigencia Promoción",
        "value": "Hasta el 31/12/2026"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/donner/donner-ec6724.webp",
        "alt_text": "DONNER DEK-620 61 KEYS ELECTRONIC PIANO Bundle - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_donner_2026",
    "notes": "Especial Diciembre Donner (-18%): Antes $352 USD -> Ahora $290 USD. Hasta el 31/12/2026.",
    "original_price": 352.0,
    "original_price_bs": 4241.6,
    "discount_percent": 18,
    "savings_usd": 62.0,
    "on_sale": true,
    "sale_label": "DEK-620 · Teclado 61 Teclas",
    "sale_group": "offer-donner-09-dek620"
  },
  {
    "id": "donner-ec3360",
    "name": "Donner DMK-25 PRO MIDI Keyboard",
    "slug": "donner-dmk-25-pro-midi-keyboard-ec3360",
    "brand": "Donner",
    "category": "otros-instrumentos",
    "subcategory": "Piano digital / Batería electrónica Donner",
    "model": "EC3360",
    "description_short": "¡Especial Diciembre (-17%)! Antes $242 USD · Ahora $200 USD (Bs 2,410.00). Ahorras $42 USD · Válido hasta el 31/12/2026.",
    "description_long": "Donner DMK-25 PRO MIDI Keyboard en promoción Especial de Diciembre en Don Bolivia. Precio regular: $242 USD (Bs 2,916.10) — Precio promo: $200 USD (Bs 2,410.00), ahorrando $42 USD (17% de descuento). Válido hasta el 31/12/2026. Disponible en showroom Cochabamba con envíos asegurados a toda Bolivia.",
    "price": 200.0,
    "price_bs": 2410.0,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Donner"
      },
      {
        "key": "SKU",
        "value": "EC3360"
      },
      {
        "key": "Categoría",
        "value": "Piano digital / Batería electrónica Donner"
      },
      {
        "key": "Precio publicado USD",
        "value": "$222.23 USD"
      },
      {
        "key": "Precio publicado Bs (TC 12.05)",
        "value": "Bs 2,677.87"
      },
      {
        "key": "Precio Antes",
        "value": "$242 USD"
      },
      {
        "key": "Precio Oferta Diciembre",
        "value": "$200 USD (Bs 2,410.00)"
      },
      {
        "key": "Descuento",
        "value": "-17% (Ahorras $42 USD)"
      },
      {
        "key": "Vigencia Promoción",
        "value": "Hasta el 31/12/2026"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/donner/donner-ec3360.webp",
        "alt_text": "Donner DMK-25 PRO MIDI Keyboard - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_donner_2026",
    "notes": "Especial Diciembre Donner (-17%): Antes $242 USD -> Ahora $200 USD. Hasta el 31/12/2026.",
    "original_price": 242.0,
    "original_price_bs": 2916.1,
    "discount_percent": 17,
    "savings_usd": 42.0,
    "on_sale": true,
    "sale_label": "DMK-25 PRO · Controlador MIDI",
    "sale_group": "offer-donner-10-dmk25-pro"
  },
  {
    "id": "donner-ec3413",
    "name": "Donner DED-80 Electric Drum Set",
    "slug": "donner-ded-80-electric-drum-set-ec3413",
    "brand": "Donner",
    "category": "otros-instrumentos",
    "subcategory": "Piano digital / Batería electrónica Donner",
    "model": "EC3413",
    "description_short": "¡Especial Diciembre (-9%)! Antes $440 USD · Ahora $400 USD (Bs 4,820.00). Ahorras $40 USD · Válido hasta el 31/12/2026.",
    "description_long": "Donner DED-80 Electric Drum Set en promoción Especial de Diciembre en Don Bolivia. Precio regular: $440 USD (Bs 5,302.00) — Precio promo: $400 USD (Bs 4,820.00), ahorrando $40 USD (9% de descuento). Válido hasta el 31/12/2026. Disponible en showroom Cochabamba con envíos asegurados a toda Bolivia.",
    "price": 400.0,
    "price_bs": 4820.0,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Donner"
      },
      {
        "key": "SKU",
        "value": "EC3413"
      },
      {
        "key": "Categoría",
        "value": "Piano digital / Batería electrónica Donner"
      },
      {
        "key": "Precio publicado USD",
        "value": "$440.00 USD"
      },
      {
        "key": "Precio publicado Bs (TC 12.05)",
        "value": "Bs 5,302.00"
      },
      {
        "key": "Precio Antes",
        "value": "$440 USD"
      },
      {
        "key": "Precio Oferta Diciembre",
        "value": "$400 USD (Bs 4,820.00)"
      },
      {
        "key": "Descuento",
        "value": "-9% (Ahorras $40 USD)"
      },
      {
        "key": "Vigencia Promoción",
        "value": "Hasta el 31/12/2026"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/donner/donner-ec3413.webp",
        "alt_text": "Donner DED-80 Electric Drum Set - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_donner_2026",
    "notes": "Especial Diciembre Donner (-9%): Antes $440 USD -> Ahora $400 USD. Hasta el 31/12/2026.",
    "original_price": 440.0,
    "original_price_bs": 5302.0,
    "discount_percent": 9,
    "savings_usd": 40.0,
    "on_sale": true,
    "sale_label": "DED-80 · Batería Electrónica",
    "sale_group": "offer-donner-20-ded80"
  },
  {
    "id": "donner-ec6782",
    "name": "Donner DED-200Max Electronic Drum Set",
    "slug": "donner-ded-200max-electronic-drum-set-ec6782",
    "brand": "Donner",
    "category": "otros-instrumentos",
    "subcategory": "Piano digital / Batería electrónica Donner",
    "model": "EC6782",
    "description_short": "¡Especial Diciembre (-9%)! Antes $825 USD · Ahora $750 USD (Bs 9,037.50). Ahorras $75 USD · Válido hasta el 31/12/2026.",
    "description_long": "Donner DED-200Max Electronic Drum Set en promoción Especial de Diciembre en Don Bolivia. Precio regular: $825 USD (Bs 9,941.25) — Precio promo: $750 USD (Bs 9,037.50), ahorrando $75 USD (9% de descuento). Válido hasta el 31/12/2026. Disponible en showroom Cochabamba con envíos asegurados a toda Bolivia.",
    "price": 750.0,
    "price_bs": 9037.5,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Donner"
      },
      {
        "key": "SKU",
        "value": "EC6782"
      },
      {
        "key": "Categoría",
        "value": "Piano digital / Batería electrónica Donner"
      },
      {
        "key": "Precio publicado USD",
        "value": "$825.00 USD"
      },
      {
        "key": "Precio publicado Bs (TC 12.05)",
        "value": "Bs 9,941.25"
      },
      {
        "key": "Precio Antes",
        "value": "$825 USD"
      },
      {
        "key": "Precio Oferta Diciembre",
        "value": "$750 USD (Bs 9,037.50)"
      },
      {
        "key": "Descuento",
        "value": "-9% (Ahorras $75 USD)"
      },
      {
        "key": "Vigencia Promoción",
        "value": "Hasta el 31/12/2026"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/donner/donner-ec6782.webp",
        "alt_text": "Donner DED-200Max Electronic Drum Set - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_donner_2026",
    "notes": "Especial Diciembre Donner (-9%): Antes $825 USD -> Ahora $750 USD. Hasta el 31/12/2026.",
    "original_price": 825.0,
    "original_price_bs": 9941.25,
    "discount_percent": 9,
    "savings_usd": 75.0,
    "on_sale": true,
    "sale_label": "DED-200 MAX · Batería Electrónica",
    "sale_group": "offer-donner-21-ded200-max"
  },
  {
    "id": "donner-ec7247",
    "name": "Donner Groove Drum SET",
    "slug": "donner-groove-drum-set-ec7247",
    "brand": "Donner",
    "category": "otros-instrumentos",
    "subcategory": "Piano digital / Batería electrónica Donner",
    "model": "EC7247",
    "description_short": "¡Especial Diciembre (-9%)! Antes $748 USD · Ahora $680 USD (Bs 8,194.00). Ahorras $68 USD · Válido hasta el 31/12/2026.",
    "description_long": "Donner Groove Drum SET en promoción Especial de Diciembre en Don Bolivia. Precio regular: $748 USD (Bs 9,013.40) — Precio promo: $680 USD (Bs 8,194.00), ahorrando $68 USD (9% de descuento). Válido hasta el 31/12/2026. Disponible en showroom Cochabamba con envíos asegurados a toda Bolivia.",
    "price": 680.0,
    "price_bs": 8194.0,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Donner"
      },
      {
        "key": "SKU",
        "value": "EC7247"
      },
      {
        "key": "Categoría",
        "value": "Piano digital / Batería electrónica Donner"
      },
      {
        "key": "Precio publicado USD",
        "value": "$748.00 USD"
      },
      {
        "key": "Precio publicado Bs (TC 12.05)",
        "value": "Bs 9,013.40"
      },
      {
        "key": "Precio Antes",
        "value": "$748 USD"
      },
      {
        "key": "Precio Oferta Diciembre",
        "value": "$680 USD (Bs 8,194.00)"
      },
      {
        "key": "Descuento",
        "value": "-9% (Ahorras $68 USD)"
      },
      {
        "key": "Vigencia Promoción",
        "value": "Hasta el 31/12/2026"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/donner/donner-ec7247.webp",
        "alt_text": "Donner Groove Drum SET - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_donner_2026",
    "notes": "Especial Diciembre Donner (-9%): Antes $748 USD -> Ahora $680 USD. Hasta el 31/12/2026.",
    "original_price": 748.0,
    "original_price_bs": 9013.4,
    "discount_percent": 9,
    "savings_usd": 68.0,
    "on_sale": true,
    "sale_label": "Groove · Batería",
    "sale_group": "offer-donner-22-groove"
  },
  {
    "id": "donner-ec1137",
    "name": "Donner Drum Sticks 5A Classic Maple Wood 3 Pair with Carrying Bag",
    "slug": "donner-drum-sticks-5a-classic-maple-wood-3-pair-with-carrying-bag-ec1137",
    "brand": "Donner",
    "category": "accesorios",
    "subcategory": "Accesorio musical Donner",
    "model": "EC1137",
    "description_short": "¡Especial Diciembre (-11%)! Antes $19 USD · Ahora $17 USD (Bs 204.85). Ahorras $2 USD · Válido hasta el 31/12/2026.",
    "description_long": "Donner Drum Sticks 5A Classic Maple Wood 3 Pair with Carrying Bag en promoción Especial de Diciembre en Don Bolivia. Precio regular: $19 USD (Bs 228.95) — Precio promo: $17 USD (Bs 204.85), ahorrando $2 USD (11% de descuento). Válido hasta el 31/12/2026. Disponible en showroom Cochabamba con envíos asegurados a toda Bolivia.",
    "price": 17.0,
    "price_bs": 204.85,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Donner"
      },
      {
        "key": "SKU",
        "value": "EC1137"
      },
      {
        "key": "Categoría",
        "value": "Accesorio musical Donner"
      },
      {
        "key": "Precio publicado USD",
        "value": "$19.00 USD"
      },
      {
        "key": "Precio publicado Bs (TC 12.05)",
        "value": "Bs 228.95"
      },
      {
        "key": "Precio Antes",
        "value": "$19 USD"
      },
      {
        "key": "Precio Oferta Diciembre",
        "value": "$17 USD (Bs 204.85)"
      },
      {
        "key": "Descuento",
        "value": "-11% (Ahorras $2 USD)"
      },
      {
        "key": "Vigencia Promoción",
        "value": "Hasta el 31/12/2026"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/donner/donner-ec1137.webp",
        "alt_text": "Donner Drum Sticks 5A Classic Maple Wood 3 Pair with Carrying Bag - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_donner_2026",
    "notes": "Especial Diciembre Donner (-11%): Antes $19 USD -> Ahora $17 USD. Hasta el 31/12/2026.",
    "original_price": 19.0,
    "original_price_bs": 228.95,
    "discount_percent": 11,
    "savings_usd": 2.0,
    "on_sale": true,
    "sale_label": "Baquetas 5A · 3 Pares + Estuche",
    "sale_group": "offer-donner-23-baquetas-5a"
  },
  {
    "id": "donner-ec1301",
    "name": "Donner EM1 Personal In-Ear Headphone Amplifier",
    "slug": "donner-em1-personal-in-ear-headphone-amplifier-ec1301",
    "brand": "Donner",
    "category": "accesorios",
    "subcategory": "Accesorio musical Donner",
    "model": "EC1301",
    "description_short": "¡Especial Diciembre (-12%)! Antes $60.50 USD · Ahora $53 USD (Bs 638.65). Ahorras $7.50 USD · Válido hasta el 31/12/2026.",
    "description_long": "Donner EM1 Personal In-Ear Headphone Amplifier en promoción Especial de Diciembre en Don Bolivia. Precio regular: $60.50 USD (Bs 729.03) — Precio promo: $53 USD (Bs 638.65), ahorrando $7.50 USD (12% de descuento). Válido hasta el 31/12/2026. Disponible en showroom Cochabamba con envíos asegurados a toda Bolivia.",
    "price": 53.0,
    "price_bs": 638.65,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Donner"
      },
      {
        "key": "SKU",
        "value": "EC1301"
      },
      {
        "key": "Categoría",
        "value": "Accesorio musical Donner"
      },
      {
        "key": "Precio publicado USD",
        "value": "$60.50 USD"
      },
      {
        "key": "Precio publicado Bs (TC 12.05)",
        "value": "Bs 729.03"
      },
      {
        "key": "Precio Antes",
        "value": "$60.50 USD"
      },
      {
        "key": "Precio Oferta Diciembre",
        "value": "$53 USD (Bs 638.65)"
      },
      {
        "key": "Descuento",
        "value": "-12% (Ahorras $7.50 USD)"
      },
      {
        "key": "Vigencia Promoción",
        "value": "Hasta el 31/12/2026"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/donner/donner-ec1301.webp",
        "alt_text": "Donner EM1 Personal In-Ear Headphone Amplifier - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_donner_2026",
    "notes": "Especial Diciembre Donner (-12%): Antes $60.50 USD -> Ahora $53 USD. Hasta el 31/12/2026.",
    "original_price": 60.5,
    "original_price_bs": 729.03,
    "discount_percent": 12,
    "savings_usd": 7.5,
    "on_sale": true,
    "sale_label": "EM1 · In-Ear (EC1301)",
    "sale_group": "offer-donner-17-em1"
  },
  {
    "id": "donner-ec7200",
    "name": "Donner EM1 Personal In-Ear Headphone Amplifier(Black)",
    "slug": "donner-em1-personal-in-ear-headphone-amplifier-black-ec7200",
    "brand": "Donner",
    "category": "accesorios",
    "subcategory": "Accesorio musical Donner",
    "model": "EC7200",
    "description_short": "¡Especial Diciembre (-12%)! Antes $60.50 USD · Ahora $53 USD (Bs 638.65). Ahorras $7.50 USD · Válido hasta el 31/12/2026.",
    "description_long": "Donner EM1 Personal In-Ear Headphone Amplifier(Black) en promoción Especial de Diciembre en Don Bolivia. Precio regular: $60.50 USD (Bs 729.03) — Precio promo: $53 USD (Bs 638.65), ahorrando $7.50 USD (12% de descuento). Válido hasta el 31/12/2026. Disponible en showroom Cochabamba con envíos asegurados a toda Bolivia.",
    "price": 53.0,
    "price_bs": 638.65,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Donner"
      },
      {
        "key": "SKU",
        "value": "EC7200"
      },
      {
        "key": "Categoría",
        "value": "Accesorio musical Donner"
      },
      {
        "key": "Precio publicado USD",
        "value": "$60.50 USD"
      },
      {
        "key": "Precio publicado Bs (TC 12.05)",
        "value": "Bs 729.03"
      },
      {
        "key": "Precio Antes",
        "value": "$60.50 USD"
      },
      {
        "key": "Precio Oferta Diciembre",
        "value": "$53 USD (Bs 638.65)"
      },
      {
        "key": "Descuento",
        "value": "-12% (Ahorras $7.50 USD)"
      },
      {
        "key": "Vigencia Promoción",
        "value": "Hasta el 31/12/2026"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/donner/donner-ec7200.webp",
        "alt_text": "Donner EM1 Personal In-Ear Headphone Amplifier(Black) - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_donner_2026",
    "notes": "Especial Diciembre Donner (-12%): Antes $60.50 USD -> Ahora $53 USD. Hasta el 31/12/2026.",
    "original_price": 60.5,
    "original_price_bs": 729.03,
    "discount_percent": 12,
    "savings_usd": 7.5,
    "on_sale": true,
    "sale_label": "EM1 · In-Ear Negro (EC7200)",
    "sale_group": "offer-donner-18-em1-negro"
  },
  {
    "id": "donner-ec1302",
    "name": "Donner EM2 Personal In-Ear Headphone Amplifier",
    "slug": "donner-em2-personal-in-ear-headphone-amplifier-ec1302",
    "brand": "Donner",
    "category": "accesorios",
    "subcategory": "Accesorio musical Donner",
    "model": "EC1302",
    "description_short": "¡Especial Diciembre (-15%)! Antes $82 USD · Ahora $70 USD (Bs 843.50). Ahorras $12 USD · Válido hasta el 31/12/2026.",
    "description_long": "Donner EM2 Personal In-Ear Headphone Amplifier en promoción Especial de Diciembre en Don Bolivia. Precio regular: $82 USD (Bs 988.10) — Precio promo: $70 USD (Bs 843.50), ahorrando $12 USD (15% de descuento). Válido hasta el 31/12/2026. Disponible en showroom Cochabamba con envíos asegurados a toda Bolivia.",
    "price": 70.0,
    "price_bs": 843.5,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Donner"
      },
      {
        "key": "SKU",
        "value": "EC1302"
      },
      {
        "key": "Categoría",
        "value": "Accesorio musical Donner"
      },
      {
        "key": "Precio publicado USD",
        "value": "$82.00 USD"
      },
      {
        "key": "Precio publicado Bs (TC 12.05)",
        "value": "Bs 988.10"
      },
      {
        "key": "Precio Antes",
        "value": "$82 USD"
      },
      {
        "key": "Precio Oferta Diciembre",
        "value": "$70 USD (Bs 843.50)"
      },
      {
        "key": "Descuento",
        "value": "-15% (Ahorras $12 USD)"
      },
      {
        "key": "Vigencia Promoción",
        "value": "Hasta el 31/12/2026"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/donner/donner-ec1302.webp",
        "alt_text": "Donner EM2 Personal In-Ear Headphone Amplifier - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_donner_2026",
    "notes": "Especial Diciembre Donner (-15%): Antes $82 USD -> Ahora $70 USD. Hasta el 31/12/2026.",
    "original_price": 82.0,
    "original_price_bs": 988.1,
    "discount_percent": 15,
    "savings_usd": 12.0,
    "on_sale": true,
    "sale_label": "EM2 · In-Ear Personal",
    "sale_group": "offer-donner-19-em2"
  },
  {
    "id": "magma-ge110n",
    "name": "Set Cuerdas Guit Electrica Magma - Extra Light Nickel Plated Steel Guit Electrica Set .009\" - .042\" - (GE110N) - 1 Set",
    "slug": "magma-ge110n-set-cuerdas-guit-electrica-magma-extra-l",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Encordado para Guitarra Eléctrica Magma",
    "model": "GE110N",
    "description_short": "Set Cuerdas Guit Electrica Magma - Extra Light Nickel Plated Steel Guit Electrica Set .009\" - .042\" - (GE110N) - 1 Set. Precio vigente: $9.00 USD (Bs 108.45).",
    "description_long": "Set Cuerdas Guit Electrica Magma - Extra Light Nickel Plated Steel Guit Electrica Set .009\" - .042\" - (GE110N) - 1 Set disponible en Don Bolivia. Set Cuerdas Guit Electrica Magma - Extra Light Nickel Plated Steel Guit Electrica Set .009\" - .042\" - (GE110N) - 1 Set. Precio vigente: $9.00 USD (Bs 108.45).",
    "price": 9.0,
    "price_bs": 108.45,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "GE110N"
      },
      {
        "key": "Tipo",
        "value": "Encordado para Guitarra Eléctrica Magma"
      },
      {
        "key": "Precio USD",
        "value": "$9.00 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 108.45"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-ge110n.webp",
        "alt_text": "Set Cuerdas Guit Electrica Magma - Extra Light Nickel Plated Steel Guit Electrica Set .009\" - .042\" - (GE110N) - 1 Set - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: GE110N · Precio vigente: $9.00 USD (Bs 108.45). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-ge130n",
    "name": "Set Cuerdas Guit Electrica Magma - Custom Light Nickel Plated Steel Guit Electrica Set .009\" - .046\" - (GE130N) - 1 Set",
    "slug": "magma-ge130n-set-cuerdas-guit-electrica-magma-custom",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Encordado para Guitarra Eléctrica Magma",
    "model": "GE130N",
    "description_short": "Set Cuerdas Guit Electrica Magma - Custom Light Nickel Plated Steel Guit Electrica Set .009\" - .046\" - (GE130N) - 1 Set. Precio vigente: $9.00 USD (Bs 108.45).",
    "description_long": "Set Cuerdas Guit Electrica Magma - Custom Light Nickel Plated Steel Guit Electrica Set .009\" - .046\" - (GE130N) - 1 Set disponible en Don Bolivia. Set Cuerdas Guit Electrica Magma - Custom Light Nickel Plated Steel Guit Electrica Set .009\" - .046\" - (GE130N) - 1 Set. Precio vigente: $9.00 USD (Bs 108.45).",
    "price": 9.0,
    "price_bs": 108.45,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "GE130N"
      },
      {
        "key": "Tipo",
        "value": "Encordado para Guitarra Eléctrica Magma"
      },
      {
        "key": "Precio USD",
        "value": "$9.00 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 108.45"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-ge130n.webp",
        "alt_text": "Set Cuerdas Guit Electrica Magma - Custom Light Nickel Plated Steel Guit Electrica Set .009\" - .046\" - (GE130N) - 1 Set - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: GE130N · Precio vigente: $9.00 USD (Bs 108.45). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-ge140n",
    "name": "Set Cuerdas Guit Electrica Magma - Light Nickel Plated Steel Guit Electrica Set .010\" - .046\" - (GE140N) - 1 Set",
    "slug": "magma-ge140n-set-cuerdas-guit-electrica-magma-light-n",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Encordado para Guitarra Eléctrica Magma",
    "model": "GE140N",
    "description_short": "Set Cuerdas Guit Electrica Magma - Light Nickel Plated Steel Guit Electrica Set .010\" - .046\" - (GE140N) - 1 Set. Precio vigente: $8.50 USD (Bs 102.43).",
    "description_long": "Set Cuerdas Guit Electrica Magma - Light Nickel Plated Steel Guit Electrica Set .010\" - .046\" - (GE140N) - 1 Set disponible en Don Bolivia. Set Cuerdas Guit Electrica Magma - Light Nickel Plated Steel Guit Electrica Set .010\" - .046\" - (GE140N) - 1 Set. Precio vigente: $8.50 USD (Bs 102.43).",
    "price": 8.5,
    "price_bs": 102.43,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "GE140N"
      },
      {
        "key": "Tipo",
        "value": "Encordado para Guitarra Eléctrica Magma"
      },
      {
        "key": "Precio USD",
        "value": "$8.50 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 102.43"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-ge140n.webp",
        "alt_text": "Set Cuerdas Guit Electrica Magma - Light Nickel Plated Steel Guit Electrica Set .010\" - .046\" - (GE140N) - 1 Set - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: GE140N · Precio vigente: $8.50 USD (Bs 102.43). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-ge155n",
    "name": "Set Cuerdas Guit Electrica Magma - Heavy Bottom Nickel Plated Steel Guit Electrica Set .010\" - .052\" - (GE155N) - 1 Set",
    "slug": "magma-ge155n-set-cuerdas-guit-electrica-magma-heavy-b",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Encordado para Guitarra Eléctrica Magma",
    "model": "GE155N",
    "description_short": "Set Cuerdas Guit Electrica Magma - Heavy Bottom Nickel Plated Steel Guit Electrica Set .010\" - .052\" - (GE155N) - 1 Set. Precio vigente: $9.00 USD (Bs 108.45).",
    "description_long": "Set Cuerdas Guit Electrica Magma - Heavy Bottom Nickel Plated Steel Guit Electrica Set .010\" - .052\" - (GE155N) - 1 Set disponible en Don Bolivia. Set Cuerdas Guit Electrica Magma - Heavy Bottom Nickel Plated Steel Guit Electrica Set .010\" - .052\" - (GE155N) - 1 Set. Precio vigente: $9.00 USD (Bs 108.45).",
    "price": 9.0,
    "price_bs": 108.45,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "GE155N"
      },
      {
        "key": "Tipo",
        "value": "Encordado para Guitarra Eléctrica Magma"
      },
      {
        "key": "Precio USD",
        "value": "$9.00 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 108.45"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-ge155n.webp",
        "alt_text": "Set Cuerdas Guit Electrica Magma - Heavy Bottom Nickel Plated Steel Guit Electrica Set .010\" - .052\" - (GE155N) - 1 Set - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: GE155N · Precio vigente: $9.00 USD (Bs 108.45). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-ge160n",
    "name": "Set Cuerdas Guit Electrica Magma - Medium Nickel Plated Steel Guit Electrica Set .011\" - .050\" - (GE160N) - 1 Set",
    "slug": "magma-ge160n-set-cuerdas-guit-electrica-magma-medium",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Encordado para Guitarra Eléctrica Magma",
    "model": "GE160N",
    "description_short": "Set Cuerdas Guit Electrica Magma - Medium Nickel Plated Steel Guit Electrica Set .011\" - .050\" - (GE160N) - 1 Set. Precio vigente: $9.00 USD (Bs 108.45).",
    "description_long": "Set Cuerdas Guit Electrica Magma - Medium Nickel Plated Steel Guit Electrica Set .011\" - .050\" - (GE160N) - 1 Set disponible en Don Bolivia. Set Cuerdas Guit Electrica Magma - Medium Nickel Plated Steel Guit Electrica Set .011\" - .050\" - (GE160N) - 1 Set. Precio vigente: $9.00 USD (Bs 108.45).",
    "price": 9.0,
    "price_bs": 108.45,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "GE160N"
      },
      {
        "key": "Tipo",
        "value": "Encordado para Guitarra Eléctrica Magma"
      },
      {
        "key": "Precio USD",
        "value": "$9.00 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 108.45"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-ge160n.webp",
        "alt_text": "Set Cuerdas Guit Electrica Magma - Medium Nickel Plated Steel Guit Electrica Set .011\" - .050\" - (GE160N) - 1 Set - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: GE160N · Precio vigente: $9.00 USD (Bs 108.45). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-be150n",
    "name": "Set Cuerdas Bajo Electrico Magma Light - Nickel Plated Steel Round Wound - Escala Larga 34\" Set, .040 - .100 (BE150N) 1 Set",
    "slug": "magma-be150n-set-cuerdas-bajo-electrico-magma-light-n",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Encordado para Bajo Magma",
    "model": "BE150N",
    "description_short": "Set Cuerdas Bajo Electrico Magma Light - Nickel Plated Steel Round Wound - Escala Larga 34\" Set, .040 - .100 (BE150N) 1 Set. Precio vigente: $30.00 USD (Bs 361.50).",
    "description_long": "Set Cuerdas Bajo Electrico Magma Light - Nickel Plated Steel Round Wound - Escala Larga 34\" Set, .040 - .100 (BE150N) 1 Set disponible en Don Bolivia. Set Cuerdas Bajo Electrico Magma Light - Nickel Plated Steel Round Wound - Escala Larga 34\" Set, .040 - .100 (BE150N) 1 Set. Precio vigente: $30.00 USD (Bs 361.50).",
    "price": 30.0,
    "price_bs": 361.5,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "BE150N"
      },
      {
        "key": "Tipo",
        "value": "Encordado para Bajo Magma"
      },
      {
        "key": "Precio USD",
        "value": "$30.00 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 361.50"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-be150n.webp",
        "alt_text": "Set Cuerdas Bajo Electrico Magma Light - Nickel Plated Steel Round Wound - Escala Larga 34\" Set, .040 - .100 (BE150N) 1 Set - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: BE150N · Precio vigente: $30.00 USD (Bs 361.50). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-be170n",
    "name": "Set Cuerdas Bajo Electrico Magma Medium - Nickel Plated Steel Round Wound - Escala Larga 34\" Set, .045 - .105 (BE170N) 1 Set",
    "slug": "magma-be170n-set-cuerdas-bajo-electrico-magma-medium",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Encordado para Bajo Magma",
    "model": "BE170N",
    "description_short": "Set Cuerdas Bajo Electrico Magma Medium - Nickel Plated Steel Round Wound - Escala Larga 34\" Set, .045 - .105 (BE170N) 1 Set. Precio vigente: $30.00 USD (Bs 361.50).",
    "description_long": "Set Cuerdas Bajo Electrico Magma Medium - Nickel Plated Steel Round Wound - Escala Larga 34\" Set, .045 - .105 (BE170N) 1 Set disponible en Don Bolivia. Set Cuerdas Bajo Electrico Magma Medium - Nickel Plated Steel Round Wound - Escala Larga 34\" Set, .045 - .105 (BE170N) 1 Set. Precio vigente: $30.00 USD (Bs 361.50).",
    "price": 30.0,
    "price_bs": 361.5,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "BE170N"
      },
      {
        "key": "Tipo",
        "value": "Encordado para Bajo Magma"
      },
      {
        "key": "Precio USD",
        "value": "$30.00 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 361.50"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-be170n.webp",
        "alt_text": "Set Cuerdas Bajo Electrico Magma Medium - Nickel Plated Steel Round Wound - Escala Larga 34\" Set, .045 - .105 (BE170N) 1 Set - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: BE170N · Precio vigente: $30.00 USD (Bs 361.50). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-be155n",
    "name": "Set Cuerdas Bajo Electrico Magma Light - Nickel Plated Steel Round Wound - Escala Larga 34\" 5 Cuerdas Set, .040 - .125 (BE155N) 1 Set",
    "slug": "magma-be155n-set-cuerdas-bajo-electrico-magma-light-n",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Encordado para Bajo Magma",
    "model": "BE155N",
    "description_short": "Set Cuerdas Bajo Electrico Magma Light - Nickel Plated Steel Round Wound - Escala Larga 34\" 5 Cuerdas Set, .040 - .125 (BE155N) 1 Set. Precio vigente: $38.00 USD (Bs 457.90).",
    "description_long": "Set Cuerdas Bajo Electrico Magma Light - Nickel Plated Steel Round Wound - Escala Larga 34\" 5 Cuerdas Set, .040 - .125 (BE155N) 1 Set disponible en Don Bolivia. Set Cuerdas Bajo Electrico Magma Light - Nickel Plated Steel Round Wound - Escala Larga 34\" 5 Cuerdas Set, .040 - .125 (BE155N) 1 Set. Precio vigente: $38.00 USD (Bs 457.90).",
    "price": 38.0,
    "price_bs": 457.9,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "BE155N"
      },
      {
        "key": "Tipo",
        "value": "Encordado para Bajo Magma"
      },
      {
        "key": "Precio USD",
        "value": "$38.00 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 457.90"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-be155n.webp",
        "alt_text": "Set Cuerdas Bajo Electrico Magma Light - Nickel Plated Steel Round Wound - Escala Larga 34\" 5 Cuerdas Set, .040 - .125 (BE155N) 1 Set - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: BE155N · Precio vigente: $38.00 USD (Bs 457.90). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-be175n",
    "name": "Set Cuerdas Bajo Electrico Magma Medium - Nickel Plated Steel Round Wound - Escala Larga 34\" 5 Cuerdas Set, .045 - .130 (BE175N) 1 Set",
    "slug": "magma-be175n-set-cuerdas-bajo-electrico-magma-medium",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Encordado para Bajo Magma",
    "model": "BE175N",
    "description_short": "Set Cuerdas Bajo Electrico Magma Medium - Nickel Plated Steel Round Wound - Escala Larga 34\" 5 Cuerdas Set, .045 - .130 (BE175N) 1 Set. Precio vigente: $38.00 USD (Bs 457.90).",
    "description_long": "Set Cuerdas Bajo Electrico Magma Medium - Nickel Plated Steel Round Wound - Escala Larga 34\" 5 Cuerdas Set, .045 - .130 (BE175N) 1 Set disponible en Don Bolivia. Set Cuerdas Bajo Electrico Magma Medium - Nickel Plated Steel Round Wound - Escala Larga 34\" 5 Cuerdas Set, .045 - .130 (BE175N) 1 Set. Precio vigente: $38.00 USD (Bs 457.90).",
    "price": 38.0,
    "price_bs": 457.9,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "BE175N"
      },
      {
        "key": "Tipo",
        "value": "Encordado para Bajo Magma"
      },
      {
        "key": "Precio USD",
        "value": "$38.00 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 457.90"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-be175n.webp",
        "alt_text": "Set Cuerdas Bajo Electrico Magma Medium - Nickel Plated Steel Round Wound - Escala Larga 34\" 5 Cuerdas Set, .045 - .130 (BE175N) 1 Set - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: BE175N · Precio vigente: $38.00 USD (Bs 457.90). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-be156n",
    "name": "Set Cuerdas Bajo Electrico Magma Light - Nickel Plated Steel Round Wound - Escala Larga 34\" 6 Cuerdas Set, .030 - .125 (BE156N) 1 Set",
    "slug": "magma-be156n-set-cuerdas-bajo-electrico-magma-light-n",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Encordado para Bajo Magma",
    "model": "BE156N",
    "description_short": "Set Cuerdas Bajo Electrico Magma Light - Nickel Plated Steel Round Wound - Escala Larga 34\" 6 Cuerdas Set, .030 - .125 (BE156N) 1 Set. Precio vigente: $44.00 USD (Bs 530.20).",
    "description_long": "Set Cuerdas Bajo Electrico Magma Light - Nickel Plated Steel Round Wound - Escala Larga 34\" 6 Cuerdas Set, .030 - .125 (BE156N) 1 Set disponible en Don Bolivia. Set Cuerdas Bajo Electrico Magma Light - Nickel Plated Steel Round Wound - Escala Larga 34\" 6 Cuerdas Set, .030 - .125 (BE156N) 1 Set. Precio vigente: $44.00 USD (Bs 530.20).",
    "price": 44.0,
    "price_bs": 530.2,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "BE156N"
      },
      {
        "key": "Tipo",
        "value": "Encordado para Bajo Magma"
      },
      {
        "key": "Precio USD",
        "value": "$44.00 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 530.20"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-be156n.webp",
        "alt_text": "Set Cuerdas Bajo Electrico Magma Light - Nickel Plated Steel Round Wound - Escala Larga 34\" 6 Cuerdas Set, .030 - .125 (BE156N) 1 Set - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: BE156N · Precio vigente: $44.00 USD (Bs 530.20). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-be176n",
    "name": "Set Cuerdas Bajo Electrico Magma Medium - Nickel Plated Steel Round Wound - Escala Larga 34\" 6 Cuerdas Set, .030 - .130 (BE176N) 1 Set",
    "slug": "magma-be176n-set-cuerdas-bajo-electrico-magma-medium",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Encordado para Bajo Magma",
    "model": "BE176N",
    "description_short": "Set Cuerdas Bajo Electrico Magma Medium - Nickel Plated Steel Round Wound - Escala Larga 34\" 6 Cuerdas Set, .030 - .130 (BE176N) 1 Set. Precio vigente: $44.00 USD (Bs 530.20).",
    "description_long": "Set Cuerdas Bajo Electrico Magma Medium - Nickel Plated Steel Round Wound - Escala Larga 34\" 6 Cuerdas Set, .030 - .130 (BE176N) 1 Set disponible en Don Bolivia. Set Cuerdas Bajo Electrico Magma Medium - Nickel Plated Steel Round Wound - Escala Larga 34\" 6 Cuerdas Set, .030 - .130 (BE176N) 1 Set. Precio vigente: $44.00 USD (Bs 530.20).",
    "price": 44.0,
    "price_bs": 530.2,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "BE176N"
      },
      {
        "key": "Tipo",
        "value": "Encordado para Bajo Magma"
      },
      {
        "key": "Precio USD",
        "value": "$44.00 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 530.20"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-be176n.webp",
        "alt_text": "Set Cuerdas Bajo Electrico Magma Medium - Nickel Plated Steel Round Wound - Escala Larga 34\" 6 Cuerdas Set, .030 - .130 (BE176N) 1 Set - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: BE176N · Precio vigente: $44.00 USD (Bs 530.20). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-be160suf",
    "name": "Set Cuerdas Bajo Electrico Magma Medium Light - Steel Ultra Flat Strings - Escala Larga 34\" 4 Cuerdas Set, .045 - .100 (BE160SUF) 1 Set",
    "slug": "magma-be160suf-set-cuerdas-bajo-electrico-magma-medium-li",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Encordado para Bajo Magma",
    "model": "BE160SUF",
    "description_short": "Set Cuerdas Bajo Electrico Magma Medium Light - Steel Ultra Flat Strings - Escala Larga 34\" 4 Cuerdas Set, .045 - .100 (BE160SUF) 1 Set. Precio vigente: $48.00 USD (Bs 578.40).",
    "description_long": "Set Cuerdas Bajo Electrico Magma Medium Light - Steel Ultra Flat Strings - Escala Larga 34\" 4 Cuerdas Set, .045 - .100 (BE160SUF) 1 Set disponible en Don Bolivia. Set Cuerdas Bajo Electrico Magma Medium Light - Steel Ultra Flat Strings - Escala Larga 34\" 4 Cuerdas Set, .045 - .100 (BE160SUF) 1 Set. Precio vigente: $48.00 USD (Bs 578.40).",
    "price": 48.0,
    "price_bs": 578.4,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "BE160SUF"
      },
      {
        "key": "Tipo",
        "value": "Encordado para Bajo Magma"
      },
      {
        "key": "Precio USD",
        "value": "$48.00 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 578.40"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-be160suf.webp",
        "alt_text": "Set Cuerdas Bajo Electrico Magma Medium Light - Steel Ultra Flat Strings - Escala Larga 34\" 4 Cuerdas Set, .045 - .100 (BE160SUF) 1 Set - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: BE160SUF · Precio vigente: $48.00 USD (Bs 578.40). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-be165suf",
    "name": "Set Cuerdas Bajo Electrico Magma Medium Light - Steel Ultra Flat Strings - Escala Larga 34\" 5 Cuerdas Set, .045 - .125 (BE165SUF) 1 Set",
    "slug": "magma-be165suf-set-cuerdas-bajo-electrico-magma-medium-li",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Encordado para Bajo Magma",
    "model": "BE165SUF",
    "description_short": "Set Cuerdas Bajo Electrico Magma Medium Light - Steel Ultra Flat Strings - Escala Larga 34\" 5 Cuerdas Set, .045 - .125 (BE165SUF) 1 Set. Precio vigente: $60.00 USD (Bs 723.00).",
    "description_long": "Set Cuerdas Bajo Electrico Magma Medium Light - Steel Ultra Flat Strings - Escala Larga 34\" 5 Cuerdas Set, .045 - .125 (BE165SUF) 1 Set disponible en Don Bolivia. Set Cuerdas Bajo Electrico Magma Medium Light - Steel Ultra Flat Strings - Escala Larga 34\" 5 Cuerdas Set, .045 - .125 (BE165SUF) 1 Set. Precio vigente: $60.00 USD (Bs 723.00).",
    "price": 60.0,
    "price_bs": 723.0,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "BE165SUF"
      },
      {
        "key": "Tipo",
        "value": "Encordado para Bajo Magma"
      },
      {
        "key": "Precio USD",
        "value": "$60.00 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 723.00"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-be165suf.webp",
        "alt_text": "Set Cuerdas Bajo Electrico Magma Medium Light - Steel Ultra Flat Strings - Escala Larga 34\" 5 Cuerdas Set, .045 - .125 (BE165SUF) 1 Set - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: BE165SUF · Precio vigente: $60.00 USD (Bs 723.00). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-be400nb",
    "name": "Set Cuerdas Bajo Electrico Magma Light - Flat Black Nylon Tapewound Strings - Escala Larga 34\" 4 Cuerdas Set, .050 - .105 (BE400NB) 1 Set",
    "slug": "magma-be400nb-set-cuerdas-bajo-electrico-magma-light-f",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Encordado para Bajo Magma",
    "model": "BE400NB",
    "description_short": "Set Cuerdas Bajo Electrico Magma Light - Flat Black Nylon Tapewound Strings - Escala Larga 34\" 4 Cuerdas Set, .050 - .105 (BE400NB) 1 Set. Precio vigente: $45.00 USD (Bs 542.25).",
    "description_long": "Set Cuerdas Bajo Electrico Magma Light - Flat Black Nylon Tapewound Strings - Escala Larga 34\" 4 Cuerdas Set, .050 - .105 (BE400NB) 1 Set disponible en Don Bolivia. Set Cuerdas Bajo Electrico Magma Light - Flat Black Nylon Tapewound Strings - Escala Larga 34\" 4 Cuerdas Set, .050 - .105 (BE400NB) 1 Set. Precio vigente: $45.00 USD (Bs 542.25).",
    "price": 45.0,
    "price_bs": 542.25,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "BE400NB"
      },
      {
        "key": "Tipo",
        "value": "Encordado para Bajo Magma"
      },
      {
        "key": "Precio USD",
        "value": "$45.00 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 542.25"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-be400nb.webp",
        "alt_text": "Set Cuerdas Bajo Electrico Magma Light - Flat Black Nylon Tapewound Strings - Escala Larga 34\" 4 Cuerdas Set, .050 - .105 (BE400NB) 1 Set - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: BE400NB · Precio vigente: $45.00 USD (Bs 542.25). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-be140nsf",
    "name": "Set Cuerdas Bajo Electrico Magma Extra Light+ - Nickel Super Flex - Escala Larga 34\" Set, .040 - .095 (BE140NSF) 1 Set",
    "slug": "magma-be140nsf-set-cuerdas-bajo-electrico-magma-extra-lig",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Encordado para Bajo Magma",
    "model": "BE140NSF",
    "description_short": "Set Cuerdas Bajo Electrico Magma Extra Light+ - Nickel Super Flex - Escala Larga 34\" Set, .040 - .095 (BE140NSF) 1 Set. Precio vigente: $38.50 USD (Bs 463.93).",
    "description_long": "Set Cuerdas Bajo Electrico Magma Extra Light+ - Nickel Super Flex - Escala Larga 34\" Set, .040 - .095 (BE140NSF) 1 Set disponible en Don Bolivia. Set Cuerdas Bajo Electrico Magma Extra Light+ - Nickel Super Flex - Escala Larga 34\" Set, .040 - .095 (BE140NSF) 1 Set. Precio vigente: $38.50 USD (Bs 463.93).",
    "price": 38.5,
    "price_bs": 463.93,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "BE140NSF"
      },
      {
        "key": "Tipo",
        "value": "Encordado para Bajo Magma"
      },
      {
        "key": "Precio USD",
        "value": "$38.50 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 463.93"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-be140nsf.webp",
        "alt_text": "Set Cuerdas Bajo Electrico Magma Extra Light+ - Nickel Super Flex - Escala Larga 34\" Set, .040 - .095 (BE140NSF) 1 Set - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: BE140NSF · Precio vigente: $38.50 USD (Bs 463.93). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-be145nsf",
    "name": "Set Cuerdas Bajo Electrico Magma Extra Light+ - Nickel Super Flex - Escala Larga 34\" 5 Cuerdas Set, .040 - .120 (BE145NSF) 1 Set",
    "slug": "magma-be145nsf-set-cuerdas-bajo-electrico-magma-extra-lig",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Encordado para Bajo Magma",
    "model": "BE145NSF",
    "description_short": "Set Cuerdas Bajo Electrico Magma Extra Light+ - Nickel Super Flex - Escala Larga 34\" 5 Cuerdas Set, .040 - .120 (BE145NSF) 1 Set. Precio vigente: $48.50 USD (Bs 584.43).",
    "description_long": "Set Cuerdas Bajo Electrico Magma Extra Light+ - Nickel Super Flex - Escala Larga 34\" 5 Cuerdas Set, .040 - .120 (BE145NSF) 1 Set disponible en Don Bolivia. Set Cuerdas Bajo Electrico Magma Extra Light+ - Nickel Super Flex - Escala Larga 34\" 5 Cuerdas Set, .040 - .120 (BE145NSF) 1 Set. Precio vigente: $48.50 USD (Bs 584.43).",
    "price": 48.5,
    "price_bs": 584.43,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "BE145NSF"
      },
      {
        "key": "Tipo",
        "value": "Encordado para Bajo Magma"
      },
      {
        "key": "Precio USD",
        "value": "$48.50 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 584.43"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-be145nsf.webp",
        "alt_text": "Set Cuerdas Bajo Electrico Magma Extra Light+ - Nickel Super Flex - Escala Larga 34\" 5 Cuerdas Set, .040 - .120 (BE145NSF) 1 Set - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: BE145NSF · Precio vigente: $48.50 USD (Bs 584.43). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-be146nsf",
    "name": "Set Cuerdas Bajo Electrico Magma Extra Light+ - Nickel Super Flex - Escala Larga 34\" 6 Cuerdas Set, .028 - .120 (BE146NSF) 1 Set",
    "slug": "magma-be146nsf-set-cuerdas-bajo-electrico-magma-extra-lig",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Encordado para Bajo Magma",
    "model": "BE146NSF",
    "description_short": "Set Cuerdas Bajo Electrico Magma Extra Light+ - Nickel Super Flex - Escala Larga 34\" 6 Cuerdas Set, .028 - .120 (BE146NSF) 1 Set. Precio vigente: $56.50 USD (Bs 680.83).",
    "description_long": "Set Cuerdas Bajo Electrico Magma Extra Light+ - Nickel Super Flex - Escala Larga 34\" 6 Cuerdas Set, .028 - .120 (BE146NSF) 1 Set disponible en Don Bolivia. Set Cuerdas Bajo Electrico Magma Extra Light+ - Nickel Super Flex - Escala Larga 34\" 6 Cuerdas Set, .028 - .120 (BE146NSF) 1 Set. Precio vigente: $56.50 USD (Bs 680.83).",
    "price": 56.5,
    "price_bs": 680.83,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "BE146NSF"
      },
      {
        "key": "Tipo",
        "value": "Encordado para Bajo Magma"
      },
      {
        "key": "Precio USD",
        "value": "$56.50 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 680.83"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-be146nsf.webp",
        "alt_text": "Set Cuerdas Bajo Electrico Magma Extra Light+ - Nickel Super Flex - Escala Larga 34\" 6 Cuerdas Set, .028 - .120 (BE146NSF) 1 Set - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: BE146NSF · Precio vigente: $56.50 USD (Bs 680.83). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-be170nsf",
    "name": "Set Cuerdas Bajo Electrico Magma Medium - Nickel Super Flex - Escala Larga 34\" Set, .045 - .105 (BE170NSF) 1 Set",
    "slug": "magma-be170nsf-set-cuerdas-bajo-electrico-magma-medium",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Encordado para Bajo Magma",
    "model": "BE170NSF",
    "description_short": "Set Cuerdas Bajo Electrico Magma Medium - Nickel Super Flex - Escala Larga 34\" Set, .045 - .105 (BE170NSF) 1 Set. Precio vigente: $38.50 USD (Bs 463.93).",
    "description_long": "Set Cuerdas Bajo Electrico Magma Medium - Nickel Super Flex - Escala Larga 34\" Set, .045 - .105 (BE170NSF) 1 Set disponible en Don Bolivia. Set Cuerdas Bajo Electrico Magma Medium - Nickel Super Flex - Escala Larga 34\" Set, .045 - .105 (BE170NSF) 1 Set. Precio vigente: $38.50 USD (Bs 463.93).",
    "price": 38.5,
    "price_bs": 463.93,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "BE170NSF"
      },
      {
        "key": "Tipo",
        "value": "Encordado para Bajo Magma"
      },
      {
        "key": "Precio USD",
        "value": "$38.50 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 463.93"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-be170nsf.webp",
        "alt_text": "Set Cuerdas Bajo Electrico Magma Medium - Nickel Super Flex - Escala Larga 34\" Set, .045 - .105 (BE170NSF) 1 Set - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: BE170NSF · Precio vigente: $38.50 USD (Bs 463.93). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-be175nsf",
    "name": "Set Cuerdas Bajo Electrico Magma Medium - Nickel Super Flex - Escala Larga 34\" 5 Cuerdas Set, .045 - .130 (BE175NSF) 1 Set",
    "slug": "magma-be175nsf-set-cuerdas-bajo-electrico-magma-medium",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Encordado para Bajo Magma",
    "model": "BE175NSF",
    "description_short": "Set Cuerdas Bajo Electrico Magma Medium - Nickel Super Flex - Escala Larga 34\" 5 Cuerdas Set, .045 - .130 (BE175NSF) 1 Set. Precio vigente: $48.50 USD (Bs 584.43).",
    "description_long": "Set Cuerdas Bajo Electrico Magma Medium - Nickel Super Flex - Escala Larga 34\" 5 Cuerdas Set, .045 - .130 (BE175NSF) 1 Set disponible en Don Bolivia. Set Cuerdas Bajo Electrico Magma Medium - Nickel Super Flex - Escala Larga 34\" 5 Cuerdas Set, .045 - .130 (BE175NSF) 1 Set. Precio vigente: $48.50 USD (Bs 584.43).",
    "price": 48.5,
    "price_bs": 584.43,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "BE175NSF"
      },
      {
        "key": "Tipo",
        "value": "Encordado para Bajo Magma"
      },
      {
        "key": "Precio USD",
        "value": "$48.50 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 584.43"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-be175nsf.webp",
        "alt_text": "Set Cuerdas Bajo Electrico Magma Medium - Nickel Super Flex - Escala Larga 34\" 5 Cuerdas Set, .045 - .130 (BE175NSF) 1 Set - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: BE175NSF · Precio vigente: $48.50 USD (Bs 584.43). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-be176nsf",
    "name": "Set Cuerdas Bajo Electrico Magma Medium - Nickel Super Flex - Escala Larga 34\" 6 Cuerdas Set, .030 - .130 (BE176NSF) 1 Set",
    "slug": "magma-be176nsf-set-cuerdas-bajo-electrico-magma-medium",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Encordado para Bajo Magma",
    "model": "BE176NSF",
    "description_short": "Set Cuerdas Bajo Electrico Magma Medium - Nickel Super Flex - Escala Larga 34\" 6 Cuerdas Set, .030 - .130 (BE176NSF) 1 Set. Precio vigente: $56.50 USD (Bs 680.83).",
    "description_long": "Set Cuerdas Bajo Electrico Magma Medium - Nickel Super Flex - Escala Larga 34\" 6 Cuerdas Set, .030 - .130 (BE176NSF) 1 Set disponible en Don Bolivia. Set Cuerdas Bajo Electrico Magma Medium - Nickel Super Flex - Escala Larga 34\" 6 Cuerdas Set, .030 - .130 (BE176NSF) 1 Set. Precio vigente: $56.50 USD (Bs 680.83).",
    "price": 56.5,
    "price_bs": 680.83,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "BE176NSF"
      },
      {
        "key": "Tipo",
        "value": "Encordado para Bajo Magma"
      },
      {
        "key": "Precio USD",
        "value": "$56.50 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 680.83"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-be176nsf.webp",
        "alt_text": "Set Cuerdas Bajo Electrico Magma Medium - Nickel Super Flex - Escala Larga 34\" 6 Cuerdas Set, .030 - .130 (BE176NSF) 1 Set - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: BE176NSF · Precio vigente: $56.50 USD (Bs 680.83). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-ba150g",
    "name": "Encordado Bajo Acustico Magma - Light Cuerdas Gold Alloy - Escala Larga 34\" Set .040 - .100 (BA150G) 1 Set",
    "slug": "magma-ba150g-encordado-bajo-acustico-magma-light-cuer",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Encordado para Bajo Magma",
    "model": "BA150G",
    "description_short": "Encordado Bajo Acustico Magma - Light Cuerdas Gold Alloy - Escala Larga 34\" Set .040 - .100 (BA150G) 1 Set. Precio vigente: $30.00 USD (Bs 361.50).",
    "description_long": "Encordado Bajo Acustico Magma - Light Cuerdas Gold Alloy - Escala Larga 34\" Set .040 - .100 (BA150G) 1 Set disponible en Don Bolivia. Encordado Bajo Acustico Magma - Light Cuerdas Gold Alloy - Escala Larga 34\" Set .040 - .100 (BA150G) 1 Set. Precio vigente: $30.00 USD (Bs 361.50).",
    "price": 30.0,
    "price_bs": 361.5,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "BA150G"
      },
      {
        "key": "Tipo",
        "value": "Encordado para Bajo Magma"
      },
      {
        "key": "Precio USD",
        "value": "$30.00 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 361.50"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-ba150g.webp",
        "alt_text": "Encordado Bajo Acustico Magma - Light Cuerdas Gold Alloy - Escala Larga 34\" Set .040 - .100 (BA150G) 1 Set - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: BA150G · Precio vigente: $30.00 USD (Bs 361.50). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-ba160g",
    "name": "Encordado Bajo Acustico Magma - Medium Light Cuerdas Gold Alloy - Escala Larga 34\" Set .045 - .100 (BA160G) 1 Set",
    "slug": "magma-ba160g-encordado-bajo-acustico-magma-medium-lig",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Encordado para Bajo Magma",
    "model": "BA160G",
    "description_short": "Encordado Bajo Acustico Magma - Medium Light Cuerdas Gold Alloy - Escala Larga 34\" Set .045 - .100 (BA160G) 1 Set. Precio vigente: $30.00 USD (Bs 361.50).",
    "description_long": "Encordado Bajo Acustico Magma - Medium Light Cuerdas Gold Alloy - Escala Larga 34\" Set .045 - .100 (BA160G) 1 Set disponible en Don Bolivia. Encordado Bajo Acustico Magma - Medium Light Cuerdas Gold Alloy - Escala Larga 34\" Set .045 - .100 (BA160G) 1 Set. Precio vigente: $30.00 USD (Bs 361.50).",
    "price": 30.0,
    "price_bs": 361.5,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "BA160G"
      },
      {
        "key": "Tipo",
        "value": "Encordado para Bajo Magma"
      },
      {
        "key": "Precio USD",
        "value": "$30.00 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 361.50"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-ba160g.webp",
        "alt_text": "Encordado Bajo Acustico Magma - Medium Light Cuerdas Gold Alloy - Escala Larga 34\" Set .045 - .100 (BA160G) 1 Set - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: BA160G · Precio vigente: $30.00 USD (Bs 361.50). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-ga120b80",
    "name": "Set Cuerdas Guit Acustica Magma - Light Cuerdas Guit Acustica Bronce 80/20 Set .010\" - .048\" - 1 Set (GA120B80)",
    "slug": "magma-ga120b80-set-cuerdas-guit-acustica-magma-light-cu",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Encordado para Guitarra Acústica Magma",
    "model": "GA120B80",
    "description_short": "Set Cuerdas Guit Acustica Magma - Light Cuerdas Guit Acustica Bronce 80/20 Set .010\" - .048\" - 1 Set (GA120B80). Precio vigente: $9.50 USD (Bs 114.48).",
    "description_long": "Set Cuerdas Guit Acustica Magma - Light Cuerdas Guit Acustica Bronce 80/20 Set .010\" - .048\" - 1 Set (GA120B80) disponible en Don Bolivia. Set Cuerdas Guit Acustica Magma - Light Cuerdas Guit Acustica Bronce 80/20 Set .010\" - .048\" - 1 Set (GA120B80). Precio vigente: $9.50 USD (Bs 114.48).",
    "price": 9.5,
    "price_bs": 114.48,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "GA120B80"
      },
      {
        "key": "Tipo",
        "value": "Encordado para Guitarra Acústica Magma"
      },
      {
        "key": "Precio USD",
        "value": "$9.50 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 114.48"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-ga120b80.webp",
        "alt_text": "Set Cuerdas Guit Acustica Magma - Light Cuerdas Guit Acustica Bronce 80/20 Set .010\" - .048\" - 1 Set (GA120B80) - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: GA120B80 · Precio vigente: $9.50 USD (Bs 114.48). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-ga130b80",
    "name": "Set Cuerdas Guit Acustica Magma - Light+ Cuerdas Guit Acustica Bronce 80/20 Set .011\" - .052\" - 1 Set (GA130B80)",
    "slug": "magma-ga130b80-set-cuerdas-guit-acustica-magma-light-c",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Encordado para Guitarra Acústica Magma",
    "model": "GA130B80",
    "description_short": "Set Cuerdas Guit Acustica Magma - Light+ Cuerdas Guit Acustica Bronce 80/20 Set .011\" - .052\" - 1 Set (GA130B80). Precio vigente: $9.50 USD (Bs 114.48).",
    "description_long": "Set Cuerdas Guit Acustica Magma - Light+ Cuerdas Guit Acustica Bronce 80/20 Set .011\" - .052\" - 1 Set (GA130B80) disponible en Don Bolivia. Set Cuerdas Guit Acustica Magma - Light+ Cuerdas Guit Acustica Bronce 80/20 Set .011\" - .052\" - 1 Set (GA130B80). Precio vigente: $9.50 USD (Bs 114.48).",
    "price": 9.5,
    "price_bs": 114.48,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "GA130B80"
      },
      {
        "key": "Tipo",
        "value": "Encordado para Guitarra Acústica Magma"
      },
      {
        "key": "Precio USD",
        "value": "$9.50 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 114.48"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-ga130b80.webp",
        "alt_text": "Set Cuerdas Guit Acustica Magma - Light+ Cuerdas Guit Acustica Bronce 80/20 Set .011\" - .052\" - 1 Set (GA130B80) - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: GA130B80 · Precio vigente: $9.50 USD (Bs 114.48). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-ga120pb",
    "name": "Set Cuerdas Guit Acustica Magma - Light Cuerdas Guit Acustica Phosphor Bronze Set .010\" - .048\" - 1 Set (GA120PB)",
    "slug": "magma-ga120pb-set-cuerdas-guit-acustica-magma-light-cu",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Encordado para Guitarra Acústica Magma",
    "model": "GA120PB",
    "description_short": "Set Cuerdas Guit Acustica Magma - Light Cuerdas Guit Acustica Phosphor Bronze Set .010\" - .048\" - 1 Set (GA120PB). Precio vigente: $11.50 USD (Bs 138.58).",
    "description_long": "Set Cuerdas Guit Acustica Magma - Light Cuerdas Guit Acustica Phosphor Bronze Set .010\" - .048\" - 1 Set (GA120PB) disponible en Don Bolivia. Set Cuerdas Guit Acustica Magma - Light Cuerdas Guit Acustica Phosphor Bronze Set .010\" - .048\" - 1 Set (GA120PB). Precio vigente: $11.50 USD (Bs 138.58).",
    "price": 11.5,
    "price_bs": 138.58,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "GA120PB"
      },
      {
        "key": "Tipo",
        "value": "Encordado para Guitarra Acústica Magma"
      },
      {
        "key": "Precio USD",
        "value": "$11.50 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 138.58"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-ga120pb.webp",
        "alt_text": "Set Cuerdas Guit Acustica Magma - Light Cuerdas Guit Acustica Phosphor Bronze Set .010\" - .048\" - 1 Set (GA120PB) - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: GA120PB · Precio vigente: $11.50 USD (Bs 138.58). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-ga130pb",
    "name": "Set Cuerdas Guit Acustica Magma - Light+ Cuerdas Guit Acustica Phosphor Bronze Set .011\" - .052\" - 1 Set (GA130PB)",
    "slug": "magma-ga130pb-set-cuerdas-guit-acustica-magma-light-c",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Encordado para Guitarra Acústica Magma",
    "model": "GA130PB",
    "description_short": "Set Cuerdas Guit Acustica Magma - Light+ Cuerdas Guit Acustica Phosphor Bronze Set .011\" - .052\" - 1 Set (GA130PB). Precio vigente: $11.50 USD (Bs 138.58).",
    "description_long": "Set Cuerdas Guit Acustica Magma - Light+ Cuerdas Guit Acustica Phosphor Bronze Set .011\" - .052\" - 1 Set (GA130PB) disponible en Don Bolivia. Set Cuerdas Guit Acustica Magma - Light+ Cuerdas Guit Acustica Phosphor Bronze Set .011\" - .052\" - 1 Set (GA130PB). Precio vigente: $11.50 USD (Bs 138.58).",
    "price": 11.5,
    "price_bs": 138.58,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "GA130PB"
      },
      {
        "key": "Tipo",
        "value": "Encordado para Guitarra Acústica Magma"
      },
      {
        "key": "Precio USD",
        "value": "$11.50 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 138.58"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-ga130pb.webp",
        "alt_text": "Set Cuerdas Guit Acustica Magma - Light+ Cuerdas Guit Acustica Phosphor Bronze Set .011\" - .052\" - 1 Set (GA130PB) - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: GA130PB · Precio vigente: $11.50 USD (Bs 138.58). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-ga120sp",
    "name": "Set Cuerdas Guit Acustica Magma - Light Cuerdas Guit Acustica Silver Plated Copper Gypsy Jazz Set .010\" - .048\" - 1 Set (GA120SP)",
    "slug": "magma-ga120sp-set-cuerdas-guit-acustica-magma-light-cu",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Encordado para Guitarra Acústica Magma",
    "model": "GA120SP",
    "description_short": "Set Cuerdas Guit Acustica Magma - Light Cuerdas Guit Acustica Silver Plated Copper Gypsy Jazz Set .010\" - .048\" - 1 Set (GA120SP). Precio vigente: $14.00 USD (Bs 168.70).",
    "description_long": "Set Cuerdas Guit Acustica Magma - Light Cuerdas Guit Acustica Silver Plated Copper Gypsy Jazz Set .010\" - .048\" - 1 Set (GA120SP) disponible en Don Bolivia. Set Cuerdas Guit Acustica Magma - Light Cuerdas Guit Acustica Silver Plated Copper Gypsy Jazz Set .010\" - .048\" - 1 Set (GA120SP). Precio vigente: $14.00 USD (Bs 168.70).",
    "price": 14.0,
    "price_bs": 168.7,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "GA120SP"
      },
      {
        "key": "Tipo",
        "value": "Encordado para Guitarra Acústica Magma"
      },
      {
        "key": "Precio USD",
        "value": "$14.00 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 168.70"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-ga120sp.webp",
        "alt_text": "Set Cuerdas Guit Acustica Magma - Light Cuerdas Guit Acustica Silver Plated Copper Gypsy Jazz Set .010\" - .048\" - 1 Set (GA120SP) - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: GA120SP · Precio vigente: $14.00 USD (Bs 168.70). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-ga130sp",
    "name": "Set Cuerdas Guit Acustica Magma - Light+ Cuerdas Guit Acustica Silver Plated Copper Gypsy Jazz Set .011\" - .052\" - 1 Set (GA130SP)",
    "slug": "magma-ga130sp-set-cuerdas-guit-acustica-magma-light-c",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Encordado para Guitarra Acústica Magma",
    "model": "GA130SP",
    "description_short": "Set Cuerdas Guit Acustica Magma - Light+ Cuerdas Guit Acustica Silver Plated Copper Gypsy Jazz Set .011\" - .052\" - 1 Set (GA130SP). Precio vigente: $14.00 USD (Bs 168.70).",
    "description_long": "Set Cuerdas Guit Acustica Magma - Light+ Cuerdas Guit Acustica Silver Plated Copper Gypsy Jazz Set .011\" - .052\" - 1 Set (GA130SP) disponible en Don Bolivia. Set Cuerdas Guit Acustica Magma - Light+ Cuerdas Guit Acustica Silver Plated Copper Gypsy Jazz Set .011\" - .052\" - 1 Set (GA130SP). Precio vigente: $14.00 USD (Bs 168.70).",
    "price": 14.0,
    "price_bs": 168.7,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "GA130SP"
      },
      {
        "key": "Tipo",
        "value": "Encordado para Guitarra Acústica Magma"
      },
      {
        "key": "Precio USD",
        "value": "$14.00 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 168.70"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-ga130sp.webp",
        "alt_text": "Set Cuerdas Guit Acustica Magma - Light+ Cuerdas Guit Acustica Silver Plated Copper Gypsy Jazz Set .011\" - .052\" - 1 Set (GA130SP) - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: GA130SP · Precio vigente: $14.00 USD (Bs 168.70). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-gc110d",
    "name": "Encordado Magma Guitarra Clásica - Nylon Cristal Especial/Aleación de Bronce Tensión Media (GC110D) 1 Set",
    "slug": "magma-gc110d-encordado-magma-guitarra-clasica-nylon-c",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Encordado para Guitarra Clásica Magma",
    "model": "GC110D",
    "description_short": "Encordado Magma Guitarra Clásica - Nylon Cristal Especial/Aleación de Bronce Tensión Media (GC110D) 1 Set. Precio vigente: $8.00 USD (Bs 96.40).",
    "description_long": "Encordado Magma Guitarra Clásica - Nylon Cristal Especial/Aleación de Bronce Tensión Media (GC110D) 1 Set disponible en Don Bolivia. Encordado Magma Guitarra Clásica - Nylon Cristal Especial/Aleación de Bronce Tensión Media (GC110D) 1 Set. Precio vigente: $8.00 USD (Bs 96.40).",
    "price": 8.0,
    "price_bs": 96.4,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "GC110D"
      },
      {
        "key": "Tipo",
        "value": "Encordado para Guitarra Clásica Magma"
      },
      {
        "key": "Precio USD",
        "value": "$8.00 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 96.40"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-gc110d.webp",
        "alt_text": "Encordado Magma Guitarra Clásica - Nylon Cristal Especial/Aleación de Bronce Tensión Media (GC110D) 1 Set - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: GC110D · Precio vigente: $8.00 USD (Bs 96.40). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-gc120d",
    "name": "Encordado Magma Guitarra Clásica - Nylon Cristal Especial/Aleación de Bronce Tensión Alta (GC120D) 1 Set",
    "slug": "magma-gc120d-encordado-magma-guitarra-clasica-nylon-c",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Encordado para Guitarra Clásica Magma",
    "model": "GC120D",
    "description_short": "Encordado Magma Guitarra Clásica - Nylon Cristal Especial/Aleación de Bronce Tensión Alta (GC120D) 1 Set. Precio vigente: $8.00 USD (Bs 96.40).",
    "description_long": "Encordado Magma Guitarra Clásica - Nylon Cristal Especial/Aleación de Bronce Tensión Alta (GC120D) 1 Set disponible en Don Bolivia. Encordado Magma Guitarra Clásica - Nylon Cristal Especial/Aleación de Bronce Tensión Alta (GC120D) 1 Set. Precio vigente: $8.00 USD (Bs 96.40).",
    "price": 8.0,
    "price_bs": 96.4,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "GC120D"
      },
      {
        "key": "Tipo",
        "value": "Encordado para Guitarra Clásica Magma"
      },
      {
        "key": "Precio USD",
        "value": "$8.00 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 96.40"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-gc120d.webp",
        "alt_text": "Encordado Magma Guitarra Clásica - Nylon Cristal Especial/Aleación de Bronce Tensión Alta (GC120D) 1 Set - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: GC120D · Precio vigente: $8.00 USD (Bs 96.40). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-07mp01",
    "name": "Correa lisa Magma de polipropileno negro (07MP01.)",
    "slug": "magma-07mp01-correa-lisa-magma-de-polipropileno-negro",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Correa Magma",
    "model": "07MP01",
    "description_short": "Correa lisa Magma de polipropileno negro (07MP01.). Precio vigente: $11.00 USD (Bs 132.55).",
    "description_long": "Correa lisa Magma de polipropileno negro (07MP01.) disponible en Don Bolivia. Correa lisa Magma de polipropileno negro (07MP01.). Precio vigente: $11.00 USD (Bs 132.55).",
    "price": 11.0,
    "price_bs": 132.55,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "07MP01."
      },
      {
        "key": "Tipo",
        "value": "Correa Magma"
      },
      {
        "key": "Precio USD",
        "value": "$11.00 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 132.55"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-07mp01.webp",
        "alt_text": "Correa lisa Magma de polipropileno negro (07MP01.) - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: 07MP01. · Precio vigente: $11.00 USD (Bs 132.55). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-07mp02",
    "name": "Correa lisa Magma de polipropileno roja (07MP02.)",
    "slug": "magma-07mp02-correa-lisa-magma-de-polipropileno-roja-0",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Correa Magma",
    "model": "07MP02",
    "description_short": "Correa lisa Magma de polipropileno roja (07MP02.). Precio vigente: $11.00 USD (Bs 132.55).",
    "description_long": "Correa lisa Magma de polipropileno roja (07MP02.) disponible en Don Bolivia. Correa lisa Magma de polipropileno roja (07MP02.). Precio vigente: $11.00 USD (Bs 132.55).",
    "price": 11.0,
    "price_bs": 132.55,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "07MP02."
      },
      {
        "key": "Tipo",
        "value": "Correa Magma"
      },
      {
        "key": "Precio USD",
        "value": "$11.00 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 132.55"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-07mp02.webp",
        "alt_text": "Correa lisa Magma de polipropileno roja (07MP02.) - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: 07MP02. · Precio vigente: $11.00 USD (Bs 132.55). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-07mp03",
    "name": "Correa lisa Magma de polipropileno azul (07MP03.)",
    "slug": "magma-07mp03-correa-lisa-magma-de-polipropileno-azul-0",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Correa Magma",
    "model": "07MP03",
    "description_short": "Correa lisa Magma de polipropileno azul (07MP03.). Precio vigente: $11.00 USD (Bs 132.55).",
    "description_long": "Correa lisa Magma de polipropileno azul (07MP03.) disponible en Don Bolivia. Correa lisa Magma de polipropileno azul (07MP03.). Precio vigente: $11.00 USD (Bs 132.55).",
    "price": 11.0,
    "price_bs": 132.55,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "07MP03."
      },
      {
        "key": "Tipo",
        "value": "Correa Magma"
      },
      {
        "key": "Precio USD",
        "value": "$11.00 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 132.55"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-07mp03.webp",
        "alt_text": "Correa lisa Magma de polipropileno azul (07MP03.) - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: 07MP03. · Precio vigente: $11.00 USD (Bs 132.55). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-07mp04",
    "name": "Correa lisa Magma de polipropileno verde (07MP04.)",
    "slug": "magma-07mp04-correa-lisa-magma-de-polipropileno-verde",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Correa Magma",
    "model": "07MP04",
    "description_short": "Correa lisa Magma de polipropileno verde (07MP04.). Precio vigente: $11.00 USD (Bs 132.55).",
    "description_long": "Correa lisa Magma de polipropileno verde (07MP04.) disponible en Don Bolivia. Correa lisa Magma de polipropileno verde (07MP04.). Precio vigente: $11.00 USD (Bs 132.55).",
    "price": 11.0,
    "price_bs": 132.55,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "07MP04."
      },
      {
        "key": "Tipo",
        "value": "Correa Magma"
      },
      {
        "key": "Precio USD",
        "value": "$11.00 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 132.55"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-07mp04.webp",
        "alt_text": "Correa lisa Magma de polipropileno verde (07MP04.) - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: 07MP04. · Precio vigente: $11.00 USD (Bs 132.55). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-07ms01",
    "name": "Correa Magma polyester Rock (07MS01.)",
    "slug": "magma-07ms01-correa-magma-polyester-rock-07ms01",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Correa Magma",
    "model": "07MS01",
    "description_short": "Correa Magma polyester Rock (07MS01.). Precio vigente: $16.50 USD (Bs 198.83).",
    "description_long": "Correa Magma polyester Rock (07MS01.) disponible en Don Bolivia. Correa Magma polyester Rock (07MS01.). Precio vigente: $16.50 USD (Bs 198.83).",
    "price": 16.5,
    "price_bs": 198.83,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "07MS01."
      },
      {
        "key": "Tipo",
        "value": "Correa Magma"
      },
      {
        "key": "Precio USD",
        "value": "$16.50 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 198.83"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-07ms01.webp",
        "alt_text": "Correa Magma polyester Rock (07MS01.) - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: 07MS01. · Precio vigente: $16.50 USD (Bs 198.83). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-07ms01c",
    "name": "Correa Magma polyester Comic (07MS01C.)",
    "slug": "magma-07ms01c-correa-magma-polyester-comic-07ms01c",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Correa Magma",
    "model": "07MS01C",
    "description_short": "Correa Magma polyester Comic (07MS01C.). Precio vigente: $16.50 USD (Bs 198.83).",
    "description_long": "Correa Magma polyester Comic (07MS01C.) disponible en Don Bolivia. Correa Magma polyester Comic (07MS01C.). Precio vigente: $16.50 USD (Bs 198.83).",
    "price": 16.5,
    "price_bs": 198.83,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "07MS01C."
      },
      {
        "key": "Tipo",
        "value": "Correa Magma"
      },
      {
        "key": "Precio USD",
        "value": "$16.50 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 198.83"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-07ms01c.webp",
        "alt_text": "Correa Magma polyester Comic (07MS01C.) - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: 07MS01C. · Precio vigente: $16.50 USD (Bs 198.83). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-07ms01rt",
    "name": "Correa Magma polyester Retro (07MS01RT.)",
    "slug": "magma-07ms01rt-correa-magma-polyester-retro-07ms01rt",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Correa Magma",
    "model": "07MS01RT",
    "description_short": "Correa Magma polyester Retro (07MS01RT.). Precio vigente: $16.50 USD (Bs 198.83).",
    "description_long": "Correa Magma polyester Retro (07MS01RT.) disponible en Don Bolivia. Correa Magma polyester Retro (07MS01RT.). Precio vigente: $16.50 USD (Bs 198.83).",
    "price": 16.5,
    "price_bs": 198.83,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "07MS01RT."
      },
      {
        "key": "Tipo",
        "value": "Correa Magma"
      },
      {
        "key": "Precio USD",
        "value": "$16.50 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 198.83"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-07ms01rt.webp",
        "alt_text": "Correa Magma polyester Retro (07MS01RT.) - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: 07MS01RT. · Precio vigente: $16.50 USD (Bs 198.83). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-07ms01s",
    "name": "Correa Magma polyester Ska (07MS01S.)",
    "slug": "magma-07ms01s-correa-magma-polyester-ska-07ms01s",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Correa Magma",
    "model": "07MS01S",
    "description_short": "Correa Magma polyester Ska (07MS01S.). Precio vigente: $16.50 USD (Bs 198.83).",
    "description_long": "Correa Magma polyester Ska (07MS01S.) disponible en Don Bolivia. Correa Magma polyester Ska (07MS01S.). Precio vigente: $16.50 USD (Bs 198.83).",
    "price": 16.5,
    "price_bs": 198.83,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "07MS01S."
      },
      {
        "key": "Tipo",
        "value": "Correa Magma"
      },
      {
        "key": "Precio USD",
        "value": "$16.50 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 198.83"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-07ms01s.webp",
        "alt_text": "Correa Magma polyester Ska (07MS01S.) - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: 07MS01S. · Precio vigente: $16.50 USD (Bs 198.83). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-07ms01jh",
    "name": "Correa Magma polyester Jimi Hendrix Woodstock (07MS01JH.)",
    "slug": "magma-07ms01jh-correa-magma-polyester-jimi-hendrix-woodst",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Correa Magma",
    "model": "07MS01JH",
    "description_short": "Correa Magma polyester Jimi Hendrix Woodstock (07MS01JH.). Precio vigente: $18.50 USD (Bs 222.93).",
    "description_long": "Correa Magma polyester Jimi Hendrix Woodstock (07MS01JH.) disponible en Don Bolivia. Correa Magma polyester Jimi Hendrix Woodstock (07MS01JH.). Precio vigente: $18.50 USD (Bs 222.93).",
    "price": 18.5,
    "price_bs": 222.93,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "07MS01JH."
      },
      {
        "key": "Tipo",
        "value": "Correa Magma"
      },
      {
        "key": "Precio USD",
        "value": "$18.50 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 222.93"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-07ms01jh.webp",
        "alt_text": "Correa Magma polyester Jimi Hendrix Woodstock (07MS01JH.) - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: 07MS01JH. · Precio vigente: $18.50 USD (Bs 222.93). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-07ms01bw",
    "name": "Correa Magma polyester Blue Woodstoc (07MS01BW.)",
    "slug": "magma-07ms01bw-correa-magma-polyester-blue-woodstoc-07ms",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Correa Magma",
    "model": "07MS01BW",
    "description_short": "Correa Magma polyester Blue Woodstoc (07MS01BW.). Precio vigente: $18.50 USD (Bs 222.93).",
    "description_long": "Correa Magma polyester Blue Woodstoc (07MS01BW.) disponible en Don Bolivia. Correa Magma polyester Blue Woodstoc (07MS01BW.). Precio vigente: $18.50 USD (Bs 222.93).",
    "price": 18.5,
    "price_bs": 222.93,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "07MS01BW."
      },
      {
        "key": "Tipo",
        "value": "Correa Magma"
      },
      {
        "key": "Precio USD",
        "value": "$18.50 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 222.93"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-07ms01bw.webp",
        "alt_text": "Correa Magma polyester Blue Woodstoc (07MS01BW.) - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: 07MS01BW. · Precio vigente: $18.50 USD (Bs 222.93). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-07ms01rw",
    "name": "Correa Magma polyester Red Woodstoc (07MS01RW.)",
    "slug": "magma-07ms01rw-correa-magma-polyester-red-woodstoc-07ms0",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Correa Magma",
    "model": "07MS01RW",
    "description_short": "Correa Magma polyester Red Woodstoc (07MS01RW.). Precio vigente: $18.50 USD (Bs 222.93).",
    "description_long": "Correa Magma polyester Red Woodstoc (07MS01RW.) disponible en Don Bolivia. Correa Magma polyester Red Woodstoc (07MS01RW.). Precio vigente: $18.50 USD (Bs 222.93).",
    "price": 18.5,
    "price_bs": 222.93,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "07MS01RW."
      },
      {
        "key": "Tipo",
        "value": "Correa Magma"
      },
      {
        "key": "Precio USD",
        "value": "$18.50 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 222.93"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-07ms01rw.webp",
        "alt_text": "Correa Magma polyester Red Woodstoc (07MS01RW.) - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: 07MS01RW. · Precio vigente: $18.50 USD (Bs 222.93). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-07mc01f",
    "name": "Correa Magma lisa cuero negro 5 cm Fina (07MC01F.)",
    "slug": "magma-07mc01f-correa-magma-lisa-cuero-negro-5-cm-fina-0",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Correa Magma",
    "model": "07MC01F",
    "description_short": "Correa Magma lisa cuero negro 5 cm Fina (07MC01F.). Precio vigente: $25.00 USD (Bs 301.25).",
    "description_long": "Correa Magma lisa cuero negro 5 cm Fina (07MC01F.) disponible en Don Bolivia. Correa Magma lisa cuero negro 5 cm Fina (07MC01F.). Precio vigente: $25.00 USD (Bs 301.25).",
    "price": 25.0,
    "price_bs": 301.25,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "07MC01F."
      },
      {
        "key": "Tipo",
        "value": "Correa Magma"
      },
      {
        "key": "Precio USD",
        "value": "$25.00 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 301.25"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-07mc01f.webp",
        "alt_text": "Correa Magma lisa cuero negro 5 cm Fina (07MC01F.) - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: 07MC01F. · Precio vigente: $25.00 USD (Bs 301.25). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-07mb02f",
    "name": "Correa Magma lisa cuero marron 5 cm Fina (07MB02F.)",
    "slug": "magma-07mb02f-correa-magma-lisa-cuero-marron-5-cm-fina",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Correa Magma",
    "model": "07MB02F",
    "description_short": "Correa Magma lisa cuero marron 5 cm Fina (07MB02F.). Precio vigente: $25.00 USD (Bs 301.25).",
    "description_long": "Correa Magma lisa cuero marron 5 cm Fina (07MB02F.) disponible en Don Bolivia. Correa Magma lisa cuero marron 5 cm Fina (07MB02F.). Precio vigente: $25.00 USD (Bs 301.25).",
    "price": 25.0,
    "price_bs": 301.25,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "07MB02F."
      },
      {
        "key": "Tipo",
        "value": "Correa Magma"
      },
      {
        "key": "Precio USD",
        "value": "$25.00 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 301.25"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-07mb02f.webp",
        "alt_text": "Correa Magma lisa cuero marron 5 cm Fina (07MB02F.) - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: 07MB02F. · Precio vigente: $25.00 USD (Bs 301.25). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-07mb02",
    "name": "Correa Magma lisa cuero marron (07MB02.)",
    "slug": "magma-07mb02-correa-magma-lisa-cuero-marron-07mb02",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Correa Magma",
    "model": "07MB02",
    "description_short": "Correa Magma lisa cuero marron (07MB02.). Precio vigente: $30.00 USD (Bs 361.50).",
    "description_long": "Correa Magma lisa cuero marron (07MB02.) disponible en Don Bolivia. Correa Magma lisa cuero marron (07MB02.). Precio vigente: $30.00 USD (Bs 361.50).",
    "price": 30.0,
    "price_bs": 361.5,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "07MB02."
      },
      {
        "key": "Tipo",
        "value": "Correa Magma"
      },
      {
        "key": "Precio USD",
        "value": "$30.00 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 361.50"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-07mb02.webp",
        "alt_text": "Correa Magma lisa cuero marron (07MB02.) - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: 07MB02. · Precio vigente: $30.00 USD (Bs 361.50). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-07mb01",
    "name": "Correa Magma lisa cuero negro (07MB01.)",
    "slug": "magma-07mb01-correa-magma-lisa-cuero-negro-07mb01",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Correa Magma",
    "model": "07MB01",
    "description_short": "Correa Magma lisa cuero negro (07MB01.). Precio vigente: $30.00 USD (Bs 361.50).",
    "description_long": "Correa Magma lisa cuero negro (07MB01.) disponible en Don Bolivia. Correa Magma lisa cuero negro (07MB01.). Precio vigente: $30.00 USD (Bs 361.50).",
    "price": 30.0,
    "price_bs": 361.5,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "07MB01."
      },
      {
        "key": "Tipo",
        "value": "Correa Magma"
      },
      {
        "key": "Precio USD",
        "value": "$30.00 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 361.50"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-07mb01.webp",
        "alt_text": "Correa Magma lisa cuero negro (07MB01.) - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: 07MB01. · Precio vigente: $30.00 USD (Bs 361.50). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-07mb01b",
    "name": "Correa Magma lisa cuero negro para Bajo (07MB01B.)",
    "slug": "magma-07mb01b-correa-magma-lisa-cuero-negro-para-bajo-0",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Correa Magma",
    "model": "07MB01B",
    "description_short": "Correa Magma lisa cuero negro para Bajo (07MB01B.). Precio vigente: $38.00 USD (Bs 457.90).",
    "description_long": "Correa Magma lisa cuero negro para Bajo (07MB01B.) disponible en Don Bolivia. Correa Magma lisa cuero negro para Bajo (07MB01B.). Precio vigente: $38.00 USD (Bs 457.90).",
    "price": 38.0,
    "price_bs": 457.9,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "07MB01B."
      },
      {
        "key": "Tipo",
        "value": "Correa Magma"
      },
      {
        "key": "Precio USD",
        "value": "$38.00 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 457.90"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-07mb01b.webp",
        "alt_text": "Correa Magma lisa cuero negro para Bajo (07MB01B.) - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: 07MB01B. · Precio vigente: $38.00 USD (Bs 457.90). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-07mb02b",
    "name": "Correa Magma lisa cuero marron para Bajo (07MB02B.)",
    "slug": "magma-07mb02b-correa-magma-lisa-cuero-marron-para-bajo",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Correa Magma",
    "model": "07MB02B",
    "description_short": "Correa Magma lisa cuero marron para Bajo (07MB02B.). Precio vigente: $38.00 USD (Bs 457.90).",
    "description_long": "Correa Magma lisa cuero marron para Bajo (07MB02B.) disponible en Don Bolivia. Correa Magma lisa cuero marron para Bajo (07MB02B.). Precio vigente: $38.00 USD (Bs 457.90).",
    "price": 38.0,
    "price_bs": 457.9,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": false,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "07MB02B."
      },
      {
        "key": "Tipo",
        "value": "Correa Magma"
      },
      {
        "key": "Precio USD",
        "value": "$38.00 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 457.90"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-07mb02b.webp",
        "alt_text": "Correa Magma lisa cuero marron para Bajo (07MB02B.) - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: 07MB02B. · Precio vigente: $38.00 USD (Bs 457.90). Confirmar existencias antes de ofrecer."
  },
  {
    "id": "magma-07scs01",
    "name": "Correa Magma de seguridad negra con cliplock (07SCS01.)",
    "slug": "magma-07scs01-correa-magma-de-seguridad-negra-con-cliplo",
    "brand": "Magma",
    "category": "accesorios",
    "subcategory": "Correa Magma",
    "model": "07SCS01",
    "description_short": "Correa Magma de seguridad negra con cliplock (07SCS01.). Precio vigente: $36.00 USD (Bs 433.80).",
    "description_long": "Correa Magma de seguridad negra con cliplock (07SCS01.) disponible en Don Bolivia. Correa Magma de seguridad negra con cliplock (07SCS01.). Precio vigente: $36.00 USD (Bs 433.80).",
    "price": 36.0,
    "price_bs": 433.8,
    "currency": "USD",
    "availability": "available",
    "status": "published",
    "featured": true,
    "specs": [
      {
        "key": "Marca",
        "value": "Magma"
      },
      {
        "key": "SKU",
        "value": "07SCS01."
      },
      {
        "key": "Tipo",
        "value": "Correa Magma"
      },
      {
        "key": "Precio USD",
        "value": "$36.00 USD"
      },
      {
        "key": "Precio Bs (TC 12.05)",
        "value": "Bs 433.80"
      }
    ],
    "images": [
      {
        "url": "/catalog-images/magma/magma-07scs01.webp",
        "alt_text": "Correa Magma de seguridad negra con cliplock (07SCS01.) - Don Bolivia Oficial",
        "is_primary": true,
        "order": 0
      }
    ],
    "source": "google_sheets_magma_2026",
    "notes": "SKU: 07SCS01. · Precio vigente: $36.00 USD (Bs 433.80). Confirmar existencias antes de ofrecer."
  }
]
function buildProducts(): Product[] {
  return RAW_PRODUCTS.map((raw, index) => {
    const brandId = BRAND_NAME_MAP[raw.brand] || 'brand-sire'
    const categoryId = CATEGORY_SLUG_MAP[raw.category] || 'cat-bajos'
    const brand = STATIC_BRANDS.find(b => b.id === brandId)
    const category = STATIC_CATEGORIES.find(c => c.id === categoryId)

    const images: ProductImage[] = (raw.images || []).map((img, i) => ({
      id: `${raw.id}-img-${i}`,
      product_id: raw.id,
      url: img.url,
      alt_text: img.alt_text,
      order: img.order ?? i,
      is_primary: img.is_primary ?? i === 0,
      created_at: '2026-11-17T00:00:00Z',
    }))

    const primaryImage = images.find(img => img.is_primary) || images[0]

    return {
      id: raw.id,
      name: raw.name,
      slug: raw.slug,
      brand_id: brandId,
      brand,
      category_id: categoryId,
      category,
      subcategory: raw.subcategory,
      model: raw.model,
      description_short: raw.description_short,
      description_long: raw.description_long,
      price: raw.price,
      price_bs: raw.price_bs,
      original_price: raw.original_price,
      original_price_bs: raw.original_price_bs,
      discount_percent: raw.discount_percent,
      savings_usd: raw.savings_usd,
      promo_units: raw.promo_units,
      on_sale: raw.on_sale,
      sale_label: raw.sale_label,
      sale_group: raw.sale_group,
      currency: raw.currency,
      availability: raw.availability,
      status: raw.status,
      featured: raw.featured,
      order: index + 1,
      specs: raw.specs || [],
      images,
      primary_image_url: primaryImage?.url,
      source_catalog: raw.source,
      notes: raw.notes,
      tags: [],
      created_at: '2026-11-17T00:00:00Z',
      updated_at: '2026-11-17T00:00:00Z',
    }
  })
}

export const STATIC_PRODUCTS: Product[] = buildProducts()

export function getProductBySlug(slug: string): Product | undefined {
  return STATIC_PRODUCTS.find(p => p.slug === slug && p.status === 'published')
}

export function getProductsByCategory(categorySlug: string): Product[] {
  const category = STATIC_CATEGORIES.find(c => c.slug === categorySlug)
  if (!category) return []
  return STATIC_PRODUCTS.filter(p => p.category_id === category.id && p.status === 'published')
}

export function getFeaturedProducts(): Product[] {
  return STATIC_PRODUCTS.filter(p => p.featured && p.status === 'published')
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return STATIC_PRODUCTS
    .filter(p => p.id !== product.id && p.status === 'published' &&
      (p.category_id === product.category_id || p.brand_id === product.brand_id))
    .slice(0, limit)
}

export function searchProducts(query: string, filters?: { category?: string; brand?: string }): Product[] {
  const q = query.toLowerCase()
  return STATIC_PRODUCTS.filter(p => {
    if (p.status !== 'published') return false
    if (filters?.category) {
      const cat = STATIC_CATEGORIES.find(c => c.slug === filters.category)
      if (cat && p.category_id !== cat.id) return false
    }
    if (filters?.brand) {
      const brand = STATIC_BRANDS.find(b => b.slug === filters.brand)
      if (brand && p.brand_id !== brand.id) return false
    }
    if (!q) return true
    return (
      p.name.toLowerCase().includes(q) ||
      p.model?.toLowerCase().includes(q) ||
      p.brand?.name.toLowerCase().includes(q) ||
      p.description_short?.toLowerCase().includes(q) ||
      p.category?.name.toLowerCase().includes(q)
    )
  })
}

export function getDashboardStats() {
  return {
    totalProducts: STATIC_PRODUCTS.length,
    publishedProducts: STATIC_PRODUCTS.filter(p => p.status === 'published').length,
    draftProducts: STATIC_PRODUCTS.filter(p => p.status === 'draft').length,
    featuredProducts: STATIC_PRODUCTS.filter(p => p.featured).length,
    totalCategories: STATIC_CATEGORIES.length,
    totalBrands: STATIC_BRANDS.length,
  }
}
