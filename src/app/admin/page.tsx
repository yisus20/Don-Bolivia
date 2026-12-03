'use client'

import Link from 'next/link'
import { AdminSidebar } from '@/components/AdminSidebar'
import { STATIC_CATEGORIES, STATIC_BRANDS } from '@/lib/data'
import { useCatalogProducts } from '@/lib/admin-storage'
import { Package, Tag, Layers, Star, Percent, CheckCircle } from 'lucide-react'

export default function AdminDashboard() {
  const { products } = useCatalogProducts()

  const publishedCount = products.filter(p => p.status === 'published').length
  const discountedCount = products.filter(p => p.on_sale).length
  const featuredCount = products.filter(p => p.featured).length
  const multiPhotoCount = products.filter(p => (p.images?.length || 0) > 1).length

  const statItems = [
    { label: 'Total productos', value: products.length, icon: Package, color: '' },
    { label: 'Con descuento', value: discountedCount, icon: Percent, color: 'red' },
    { label: 'Publicados', value: publishedCount, icon: CheckCircle, color: '' },
    { label: 'Destacados', value: featuredCount, icon: Star, color: '' },
    { label: 'Con varias fotos', value: multiPhotoCount, icon: Layers, color: '' },
    { label: 'Marcas', value: STATIC_BRANDS.length, icon: Tag, color: '' },
  ]

  const sireCount = products.filter(p => p.brand_id === 'brand-sire').length
  const sireDiscounted = products.filter(p => p.brand_id === 'brand-sire' && p.on_sale).length
  const donnerCount = products.filter(p => p.brand_id === 'brand-donner').length
  const donnerDiscounted = products.filter(p => p.brand_id === 'brand-donner' && p.on_sale).length
  const magmaCount = products.filter(p => p.brand_id === 'brand-magma').length

  return (
    <div className="admin-shell">
      <AdminSidebar />
      <main className="admin-content">
        <div className="admin-header">
          <h1 className="admin-title">Dashboard</h1>
          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            <Link href="/admin/productos?descuentos=1" className="btn-admin btn-admin-secondary">
              ✦ Ver descuentos ({discountedCount})
            </Link>
            <Link href="/admin/productos/nuevo" className="btn-admin btn-admin-primary">
              + Nuevo producto
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="stat-grid">
          {statItems.map(item => (
            <div key={item.label} className="stat-box">
              <div className={`stat-box__num ${item.color}`}>{item.value}</div>
              <div className="stat-box__label">{item.label}</div>
            </div>
          ))}
        </div>

        {/* Quick links */}
        <div className="admin-card">
          <h2 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1rem', color: '#222223' }}>
            Accesos rápidos
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))', gap: '0.75rem' }}>
            {[
              { href: '/admin/productos?descuentos=1', label: '✦ Productos con descuento', desc: `${discountedCount} productos en oferta activa` },
              { href: '/admin/productos', label: 'Gestionar productos', desc: `${products.length} productos · precios, descuentos y fotos` },
              { href: '/admin/productos/nuevo', label: 'Añadir producto', desc: 'Crear con galería múltiple y oferta' },
              { href: '/admin/categorias', label: 'Gestionar categorías', desc: `${STATIC_CATEGORIES.length} categorías` },
              { href: '/admin/marcas', label: 'Gestionar marcas', desc: `${STATIC_BRANDS.length} marcas` },
              { href: '/catalogo?descuentos=1', label: 'Ver descuentos en tienda', desc: 'Abre en nueva pestaña', external: true },
            ].map(link => (
              <a
                key={link.href}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                className="admin-quick-link"
              >
                <div style={{ fontWeight: 600, fontSize: '0.875rem', color: '#222223', marginBottom: '0.25rem' }}>{link.label}</div>
                <div style={{ fontSize: '0.75rem', color: '#6B6B68' }}>{link.desc}</div>
              </a>
            ))}
          </div>
        </div>

        {/* Catalog source summary */}
        <div className="admin-card">
          <h2 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.75rem', color: '#222223' }}>
            Resumen por marca oficial (TC 12.05 Bs/USD)
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {[
              { source: 'Sire (Marcus Miller & Larry Carlton)', count: sireCount, note: `Bajos, guitarras y correas · ${sireDiscounted} en oferta Fin de Año` },
              { source: 'Donner', count: donnerCount, note: `Guitarras HUSH/DST-80, pianos DDP/DHP/DEK, pedales, baterías y monitores · ${donnerDiscounted} en Especial Diciembre` },
              { source: 'Magma', count: magmaCount, note: 'Sets de cuerdas profesionales y correas de cuero y polipropileno' },
            ].map(s => (
              <div key={s.source} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', background: '#F4F4F2', borderRadius: '4px', gap: '1rem', flexWrap: 'wrap' }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{s.source}</div>
                  <div style={{ fontSize: '0.75rem', color: '#6B6B68' }}>{s.note}</div>
                </div>
                <span className="badge badge-green">{s.count} productos</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
