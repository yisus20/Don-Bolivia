#!/usr/bin/env python3
"""
Apply Fin de Año 2026 Sire discounts from user PDF, download & vertically standardize
the 13 additional Sire offer models, convert all catalog images to compact 720x720 WebP,
and update src/lib/data.ts.
"""

import io
import json
import os
import ssl
import urllib.request
from PIL import Image

CTX = ssl._create_unverified_context()
HEADERS = {
    'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
}
EXCHANGE_RATE = 12.05

# 13 new Sire models from the Fin de Año PDF
NEW_SIRE_OFFERS = [
    {
        'id': 'sire-d5-4c',
        'name': 'Marcus Miller by Sire D5 — 4 cuerdas',
        'slug': 'sire-d5-4c',
        'brand': 'Sire',
        'category': 'bajos',
        'subcategory': 'Bajo eléctrico 4 cuerdas Marcus Miller by Sire',
        'model': 'D5 · 4 cuerdas',
        'antes': 850.0,
        'ahora': 600.0,
        'ahorro': 250.0,
        'descuento': 29,
        'unidades': 3,
        'sale_label': 'D5 - 4 cuerdas',
        'sale_group': 'offer-01-d5-4c',
        'img_url': 'https://cdn.shopify.com/s/files/1/0368/3149/4282/files/D54sBBI.png',
    },
    {
        'id': 'sire-h7-guitar',
        'name': 'Larry Carlton by Sire H7 — Guitarra Semi-Hollow',
        'slug': 'sire-h7-guitar',
        'brand': 'Sire',
        'category': 'guitarras',
        'subcategory': 'Guitarra eléctrica Semi-Hollow Larry Carlton by Sire',
        'model': 'H7',
        'antes': 1015.0,
        'ahora': 750.0,
        'ahorro': 265.0,
        'descuento': 26,
        'unidades': 2,
        'sale_label': 'Guitarra H7',
        'sale_group': 'offer-02-h7',
        'img_url': 'https://cdn.shopify.com/s/files/1/0368/3149/4282/files/H7BLKI.png',
    },
    {
        'id': 'sire-p10dx-5c',
        'name': 'Marcus Miller by Sire P10 DX — 5 cuerdas',
        'slug': 'sire-p10dx-5c',
        'brand': 'Sire',
        'category': 'bajos',
        'subcategory': 'Bajo eléctrico 5 cuerdas Marcus Miller by Sire',
        'model': 'P10 DX · 5 cuerdas',
        'antes': 2150.0,
        'ahora': 1700.0,
        'ahorro': 450.0,
        'descuento': 20,
        'unidades': 2,
        'sale_label': 'P10 DX - 5 cuerdas',
        'sale_group': 'offer-03-p10dx-5c',
        'img_url': 'https://cdn.shopify.com/s/files/1/0368/3149/4282/files/P10DX5sNTI.png',
    },
    {
        'id': 'sire-p5-5c',
        'name': 'Marcus Miller by Sire P5 — 5 cuerdas',
        'slug': 'sire-p5-5c',
        'brand': 'Sire',
        'category': 'bajos',
        'subcategory': 'Bajo eléctrico 5 cuerdas Marcus Miller by Sire',
        'model': 'P5 · 5 cuerdas',
        'antes': 960.0,
        'ahora': 700.0,
        'ahorro': 260.0,
        'descuento': 27,
        'unidades': 4,
        'sale_label': 'P5 - 5 cuerdas',
        'sale_group': 'offer-04-p5-5c',
        'img_url': 'https://cdn.shopify.com/s/files/1/0368/3149/4282/files/P55sDRDI.png',
    },
    {
        'id': 'sire-v10dx-4c',
        'name': 'Marcus Miller by Sire V10 DX — 4 cuerdas',
        'slug': 'sire-v10dx-4c',
        'brand': 'Sire',
        'category': 'bajos',
        'subcategory': 'Bajo eléctrico 4 cuerdas Marcus Miller by Sire',
        'model': 'V10 DX · 4 cuerdas',
        'antes': 1950.0,
        'ahora': 1500.0,
        'ahorro': 450.0,
        'descuento': 23,
        'unidades': 2,
        'sale_label': 'V10 DX - 4 cuerdas',
        'sale_group': 'offer-05-v10dx-4c',
        'img_url': 'https://cdn.shopify.com/s/files/1/0368/3149/4282/files/V10DX4stNTI.png',
    },
    {
        'id': 'sire-v10dx-5c',
        'name': 'Marcus Miller by Sire V10 DX — 5 cuerdas',
        'slug': 'sire-v10dx-5c',
        'brand': 'Sire',
        'category': 'bajos',
        'subcategory': 'Bajo eléctrico 5 cuerdas Marcus Miller by Sire',
        'model': 'V10 DX · 5 cuerdas',
        'antes': 2150.0,
        'ahora': 1700.0,
        'ahorro': 450.0,
        'descuento': 20,
        'unidades': 2,
        'sale_label': 'V10 DX - 5 cuerdas',
        'sale_group': 'offer-06-v10dx-5c',
        'img_url': 'https://cdn.shopify.com/s/files/1/0368/3149/4282/files/V10DX5sTSI.png',
    },
    {
        'id': 'sire-m2-4c',
        'name': 'Marcus Miller by Sire M2 — 4 cuerdas',
        'slug': 'sire-m2-4c',
        'brand': 'Sire',
        'category': 'bajos',
        'subcategory': 'Bajo eléctrico 4 cuerdas Marcus Miller by Sire',
        'model': 'M2 · 4 cuerdas',
        'antes': 745.0,
        'ahora': 630.0,
        'ahorro': 115.0,
        'descuento': 15,
        'unidades': 4,
        'sale_label': 'M2 - 4 cuerdas',
        'sale_group': 'offer-07-m2-4c',
        'img_url': 'https://cdn.shopify.com/s/files/1/0368/3149/4282/files/M24sTBKI.png',
    },
    {
        'id': 'sire-s7-vintage-guitar',
        'name': 'Larry Carlton by Sire S7 Vintage — Guitarra Eléctrica',
        'slug': 'sire-s7-vintage-guitar',
        'brand': 'Sire',
        'category': 'guitarras',
        'subcategory': 'Guitarra eléctrica Larry Carlton by Sire',
        'model': 'S7 Vintage',
        'antes': 955.0,
        'ahora': 840.0,
        'ahorro': 115.0,
        'descuento': 12,
        'unidades': 1,
        'sale_label': 'Guitarra S7 Vintage',
        'sale_group': 'offer-13-s7-vintage',
        'img_url': 'https://cdn.shopify.com/s/files/1/0368/3149/4282/files/S7VINTAGE-MLGI.png',
    },
    {
        'id': 'sire-t7-fm-guitar',
        'name': 'Larry Carlton by Sire T7 FM — Guitarra Eléctrica',
        'slug': 'sire-t7-fm-guitar',
        'brand': 'Sire',
        'category': 'guitarras',
        'subcategory': 'Guitarra eléctrica Larry Carlton by Sire',
        'model': 'T7 FM',
        'antes': 1015.0,
        'ahora': 860.0,
        'ahorro': 155.0,
        'descuento': 15,
        'unidades': 1,
        'sale_label': 'Guitarra T7 FM',
        'sale_group': 'offer-14-t7-fm',
        'img_url': 'https://cdn.shopify.com/s/files/1/0368/3149/4282/files/T7FMNTI.png',
    },
    {
        'id': 'sire-v3p-4c',
        'name': 'Marcus Miller by Sire V3P — 4 cuerdas',
        'slug': 'sire-v3p-4c',
        'brand': 'Sire',
        'category': 'bajos',
        'subcategory': 'Bajo eléctrico pasivo 4 cuerdas Marcus Miller by Sire',
        'model': 'V3P · 4 cuerdas',
        'antes': 705.0,
        'ahora': 630.0,
        'ahorro': 75.0,
        'descuento': 10,
        'unidades': 1,
        'sale_label': 'V3P - 4 cuerdas',
        'sale_group': 'offer-17-v3p-4c',
        'img_url': 'https://cdn.shopify.com/s/files/1/0368/3149/4282/files/V3P-4STSNBIWebsite.png',
    },
    {
        'id': 'sire-v3p-5c',
        'name': 'Marcus Miller by Sire V3P — 5 cuerdas',
        'slug': 'sire-v3p-5c',
        'brand': 'Sire',
        'category': 'bajos',
        'subcategory': 'Bajo eléctrico pasivo 5 cuerdas Marcus Miller by Sire',
        'model': 'V3P · 5 cuerdas',
        'antes': 785.0,
        'ahora': 700.0,
        'ahorro': 85.0,
        'descuento': 10,
        'unidades': 1,
        'sale_label': 'V3P - 5 cuerdas',
        'sale_group': 'offer-18-v3p-5c',
        'img_url': 'https://cdn.shopify.com/s/files/1/0368/3149/4282/files/1_2de7d640-deb1-45f8-8002-a9cf749c99d2.png',
    },
    {
        'id': 'sire-v5-4c',
        'name': 'Marcus Miller by Sire V5 — 4 cuerdas',
        'slug': 'sire-v5-4c',
        'brand': 'Sire',
        'category': 'bajos',
        'subcategory': 'Bajo eléctrico 4 cuerdas Marcus Miller by Sire',
        'model': 'V5 · 4 cuerdas',
        'antes': 850.0,
        'ahora': 750.0,
        'ahorro': 100.0,
        'descuento': 11,
        'unidades': 1,
        'sale_label': 'V5 - 4 cuerdas',
        'sale_group': 'offer-20-v5-4c',
        'img_url': 'https://cdn.shopify.com/s/files/1/0368/3149/4282/files/V5Alder4STCGMIWebsite.png',
    },
    {
        'id': 'sire-v5r-4c',
        'name': 'Marcus Miller by Sire V5R — 4 cuerdas',
        'slug': 'sire-v5r-4c',
        'brand': 'Sire',
        'category': 'bajos',
        'subcategory': 'Bajo eléctrico 4 cuerdas Marcus Miller by Sire',
        'model': 'V5R · 4 cuerdas',
        'antes': 850.0,
        'ahora': 750.0,
        'ahorro': 100.0,
        'descuento': 11,
        'unidades': 1,
        'sale_label': 'V5R - 4 cuerdas',
        'sale_group': 'offer-21-v5r-4c',
        'img_url': 'https://cdn.shopify.com/s/files/1/0368/3149/4282/files/1_e2370c6d-9456-48b7-9001-b85f867ecb13.png',
    },
]

# Existing Sire products in data.ts that match the 9 other PDF rows
EXISTING_OFFER_RULES = [
    {
        'ids': ['sire-m2-5-2nd-gen-tbk'],
        'antes': 940.0, 'ahora': 840.0, 'ahorro': 100.0, 'descuento': 10, 'unidades': 1,
        'sale_label': 'M2 - 5 cuerdas', 'sale_group': 'offer-08-m2-5c',
    },
    {
        'ids': ['sire-p7-alder-5-2nd-gen-ts'],
        'antes': 1190.0, 'ahora': 1050.0, 'ahorro': 140.0, 'descuento': 11, 'unidades': 2,
        'sale_label': 'P7 Alder - 5 cuerdas', 'sale_group': 'offer-09-p7-alder-5c',
    },
    {
        'ids': ['sire-p8-5-nt', 'sire-p8-5-ts'],
        'antes': 1440.0, 'ahora': 1290.0, 'ahorro': 150.0, 'descuento': 10, 'unidades': 2,
        'sale_label': 'P8 - 5 cuerdas', 'sale_group': 'offer-10-p8-5c',
    },
    {
        'ids': ['sire-s3-sss-drd', 'sire-s3-sss-mlg'],
        'antes': 830.0, 'ahora': 690.0, 'ahorro': 140.0, 'descuento': 16, 'unidades': 3,
        'sale_label': 'Guitarra S3 SSS', 'sale_group': 'offer-11-s3-sss',
    },
    {
        'ids': ['sire-s7-fm-tbk'],
        'antes': 1135.0, 'ahora': 990.0, 'ahorro': 145.0, 'descuento': 12, 'unidades': 1,
        'sale_label': 'Guitarra S7 FM', 'sale_group': 'offer-12-s7-fm',
    },
    {
        'ids': ['sire-v3-4-2nd-gen-org', 'sire-v3-4-2nd-gen-snb'],
        'antes': 910.0, 'ahora': 790.0, 'ahorro': 120.0, 'descuento': 13, 'unidades': 4,
        'sale_label': 'V3 - 4 cuerdas', 'sale_group': 'offer-15-v3-4c',
    },
    {
        'ids': ['sire-v3-5-2nd-gen-ts', 'sire-v3-5-2nd-gen-awh', 'sire-v3-5-2nd-gen-ma', 'sire-v3-5-2nd-gen-snb'],
        'antes': 990.0, 'ahora': 880.0, 'ahorro': 110.0, 'descuento': 11, 'unidades': 5,
        'sale_label': 'V3 - 5 cuerdas', 'sale_group': 'offer-16-v3-5c',
    },
    {
        'ids': ['sire-v5-24-5-ts', 'sire-v5-24-5-mlg'],
        'antes': 1130.0, 'ahora': 940.0, 'ahorro': 190.0, 'descuento': 16, 'unidades': 3,
        'sale_label': 'V5 24 - 5 cuerdas', 'sale_group': 'offer-19-v5-24-5c',
    },
    {
        'ids': ['sire-v8-5-nt', 'sire-v8-5-ts'],
        'antes': 1450.0, 'ahora': 1290.0, 'ahorro': 160.0, 'descuento': 11, 'unidades': 1,
        'sale_label': 'V8 - 5 cuerdas', 'sale_group': 'offer-22-v8-5c',
    },
]

def load_image_from_url(url: str):
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, context=CTX, timeout=20) as resp:
        return Image.open(io.BytesIO(resp.read()))

def standardize_vertical_webp(im: Image.Image, out_path: str, size=720):
    if im.mode != 'RGBA':
        im = im.convert('RGBA')

    corner = im.getpixel((0, 0))
    if corner[3] == 255 and corner[0] > 220 and corner[1] > 220 and corner[2] > 220:
        data = list(im.getdata())
        new_data = [
            (255, 255, 255, 0)
            if abs(p[0] - corner[0]) < 18 and abs(p[1] - corner[1]) < 18 and abs(p[2] - corner[2]) < 18
            else p
            for p in data
        ]
        im.putdata(new_data)

    bbox = im.getbbox() or (0, 0, im.width, im.height)
    crop = im.crop(bbox)

    if crop.width > crop.height:
        left_slice = crop.crop((0, 0, max(1, int(crop.width * 0.15)), crop.height)).getbbox()
        right_slice = crop.crop((crop.width - max(1, int(crop.width * 0.15)), 0, crop.width, crop.height)).getbbox()
        left_h = (left_slice[3] - left_slice[1]) if left_slice else 0
        right_h = (right_slice[3] - right_slice[1]) if right_slice else 0
        if right_h < left_h:
            crop = crop.rotate(90, expand=True)
        else:
            crop = crop.rotate(270, expand=True)
        bb2 = crop.getbbox()
        if bb2:
            crop = crop.crop(bb2)

    top_slice = crop.crop((0, 0, crop.width, max(1, int(crop.height * 0.15)))).getbbox()
    bot_slice = crop.crop((0, crop.height - max(1, int(crop.height * 0.15)), crop.width, crop.height)).getbbox()
    top_w = (top_slice[2] - top_slice[0]) if top_slice else 0
    bot_w = (bot_slice[2] - bot_slice[0]) if bot_slice else 0
    if top_w > bot_w:
        crop = crop.rotate(180, expand=True)
        bb3 = crop.getbbox()
        if bb3:
            crop = crop.crop(bb3)

    target_h = int(size * 0.88)
    scale = target_h / max(crop.height, 1)
    target_w = max(1, int(crop.width * scale))
    if target_w > int(size * 0.88):
        scale = (size * 0.88) / crop.width
        target_w = int(size * 0.88)
        target_h = max(1, int(crop.height * scale))

    resized = crop.resize((target_w, target_h), Image.LANCZOS)
    canvas = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    canvas.paste(resized, ((size - target_w) // 2, (size - target_h) // 2), resized)
    canvas.save(out_path, 'WEBP', quality=84, method=6)

def convert_existing_png_to_webp(png_path: str, webp_path: str, size=720):
    with Image.open(png_path) as im:
        if im.mode != 'RGBA':
            im = im.convert('RGBA')
        if im.size != (size, size):
            im = im.resize((size, size), Image.LANCZOS)
        im.save(webp_path, 'WEBP', quality=84, method=6)

def main():
    # 1. Read data.ts
    with open('src/lib/data.ts', 'r', encoding='utf-8') as f:
        content = f.read()

    # Ensure RawProductEntry and buildProducts support promo fields
    if 'original_price?: number' not in content:
        content = content.replace(
            '  price: number\n  price_bs: number\n  currency: Currency',
            '  price: number\n  price_bs: number\n  original_price?: number\n  original_price_bs?: number\n  discount_percent?: number\n  savings_usd?: number\n  promo_units?: number\n  on_sale?: boolean\n  sale_label?: string\n  sale_group?: string\n  currency: Currency'
        )
    if 'original_price: raw.original_price' not in content:
        content = content.replace(
            '      price: raw.price,\n      price_bs: raw.price_bs,\n      currency: raw.currency,',
            '      price: raw.price,\n      price_bs: raw.price_bs,\n      original_price: raw.original_price,\n      original_price_bs: raw.original_price_bs,\n      discount_percent: raw.discount_percent,\n      savings_usd: raw.savings_usd,\n      promo_units: raw.promo_units,\n      on_sale: raw.on_sale,\n      sale_label: raw.sale_label,\n      sale_group: raw.sale_group,\n      currency: raw.currency,'
        )

    start = content.find('const RAW_PRODUCTS: RawProductEntry[] = [')
    end = content.find('\nfunction buildProducts', start)
    raw_json = content[start + len('const RAW_PRODUCTS: RawProductEntry[] = '):end].strip().rstrip(';')
    products = json.loads(raw_json)
    print(f'Loaded {len(products)} existing products.')

    # 2. Download & standardize the 13 new Sire offer models as 720x720 WebP
    existing_ids = {p['id'] for p in products}
    new_entries = []
    for item in NEW_SIRE_OFFERS:
        webp_rel = f"/catalog-images/sire/{item['id']}.webp"
        webp_fs = f"public{webp_rel}"
        if not os.path.exists(webp_fs):
            print(f"Downloading & standardizing {item['id']}...", end=' ')
            im = load_image_from_url(item['img_url'])
            standardize_vertical_webp(im, webp_fs, size=720)
            print(f"OK ({os.path.getsize(webp_fs)/1024:.1f} KB)")
        else:
            print(f"Already exists: {webp_fs}")

        if item['id'] not in existing_ids:
            ahora_bs = round(item['ahora'] * EXCHANGE_RATE, 2)
            antes_bs = round(item['antes'] * EXCHANGE_RATE, 2)
            unidades_txt = f"{item['unidades']} unidad disponible" if item['unidades'] == 1 else f"{item['unidades']} unidades disponibles"
            desc_short = (
                f"¡Oferta Fin de Año (-{item['descuento']}%)! Antes ${item['antes']:,.0f} USD · "
                f"Ahora ${item['ahora']:,.0f} USD (Bs {ahora_bs:,.2f}). Ahorras ${item['ahorro']:,.0f} USD · {unidades_txt}."
            )
            desc_long = (
                f"{item['name']} en promoción especial ¡Descuentazoooo! de Fin de Año en Don Bolivia. "
                f"Precio regular: ${item['antes']:,.0f} USD (Bs {antes_bs:,.2f}) — Precio de oferta: "
                f"${item['ahora']:,.0f} USD (Bs {ahora_bs:,.2f}), ahorrando ${item['ahorro']:,.0f} USD "
                f"({item['descuento']}% de descuento). Stock promocional limitado ({unidades_txt}). "
                f"Calibrado en nuestro showroom de Cochabamba con envíos asegurados a toda Bolivia."
            )
            entry = {
                'id': item['id'],
                'name': item['name'],
                'slug': item['slug'],
                'brand': 'Sire',
                'category': item['category'],
                'subcategory': item['subcategory'],
                'model': item['model'],
                'description_short': desc_short,
                'description_long': desc_long,
                'price': item['ahora'],
                'price_bs': ahora_bs,
                'original_price': item['antes'],
                'original_price_bs': antes_bs,
                'discount_percent': item['descuento'],
                'savings_usd': item['ahorro'],
                'promo_units': item['unidades'],
                'on_sale': True,
                'sale_label': item['sale_label'],
                'sale_group': item['sale_group'],
                'currency': 'USD',
                'availability': 'available',
                'status': 'published',
                'featured': True,
                'specs': [
                    {'key': 'Marca', 'value': 'Sire'},
                    {'key': 'Modelo', 'value': item['sale_label']},
                    {'key': 'Precio Antes', 'value': f"${item['antes']:,.0f} USD"},
                    {'key': 'Precio Oferta Fin de Año', 'value': f"${item['ahora']:,.0f} USD (Bs {ahora_bs:,.2f})"},
                    {'key': 'Descuento', 'value': f"-{item['descuento']}% (Ahorras ${item['ahorro']:,.0f} USD)"},
                    {'key': 'Stock Promocional', 'value': unidades_txt},
                ],
                'images': [
                    {
                        'url': webp_rel,
                        'alt_text': f"{item['name']} - Oferta Fin de Año Don Bolivia",
                        'is_primary': True,
                        'order': 0,
                    }
                ],
                'source': 'fin_de_ano_2026_pdf',
                'notes': f"Oferta Fin de Año (-{item['descuento']}%): Antes ${item['antes']:,.0f} USD -> Ahora ${item['ahora']:,.0f} USD. {unidades_txt}.",
            }
            new_entries.append(entry)

    # 3. Apply discounts to the 9 matching existing Sire models
    id_to_rule = {}
    for rule in EXISTING_OFFER_RULES:
        for pid in rule['ids']:
            id_to_rule[pid] = rule

    updated_discount_count = 0
    for p in products:
        rule = id_to_rule.get(p['id'])
        if rule:
            ahora_bs = round(rule['ahora'] * EXCHANGE_RATE, 2)
            antes_bs = round(rule['antes'] * EXCHANGE_RATE, 2)
            unidades_txt = f"{rule['unidades']} unidad disponible" if rule['unidades'] == 1 else f"{rule['unidades']} unidades disponibles"
            p['price'] = rule['ahora']
            p['price_bs'] = ahora_bs
            p['original_price'] = rule['antes']
            p['original_price_bs'] = antes_bs
            p['discount_percent'] = rule['descuento']
            p['savings_usd'] = rule['ahorro']
            p['promo_units'] = rule['unidades']
            p['on_sale'] = True
            p['sale_label'] = rule['sale_label']
            p['sale_group'] = rule['sale_group']
            p['featured'] = True
            p['description_short'] = (
                f"¡Oferta Fin de Año (-{rule['descuento']}%)! Antes ${rule['antes']:,.0f} USD · "
                f"Ahora ${rule['ahora']:,.0f} USD (Bs {ahora_bs:,.2f}). Ahorras ${rule['ahorro']:,.0f} USD · {unidades_txt}."
            )
            p['description_long'] = (
                f"{p['name']} en promoción especial ¡Descuentazoooo! de Fin de Año en Don Bolivia. "
                f"Precio regular: ${rule['antes']:,.0f} USD (Bs {antes_bs:,.2f}) — Precio de oferta: "
                f"${rule['ahora']:,.0f} USD (Bs {ahora_bs:,.2f}), ahorrando ${rule['ahorro']:,.0f} USD "
                f"({rule['descuento']}% de descuento). Stock promocional limitado ({unidades_txt})."
            )
            p['notes'] = f"Oferta Fin de Año (-{rule['descuento']}%): Antes ${rule['antes']:,.0f} USD -> Ahora ${rule['ahora']:,.0f} USD. {unidades_txt}."
            # Add/refresh discount spec
            p['specs'] = [s for s in p.get('specs', []) if s.get('key') not in ('Precio Oferta Fin de Año', 'Descuento', 'Stock Promocional')]
            p['specs'].extend([
                {'key': 'Precio Oferta Fin de Año', 'value': f"${rule['ahora']:,.0f} USD (Antes ${rule['antes']:,.0f} USD)"},
                {'key': 'Descuento', 'value': f"-{rule['descuento']}% (Ahorras ${rule['ahorro']:,.0f} USD)"},
                {'key': 'Stock Promocional', 'value': unidades_txt},
            ])
            updated_discount_count += 1

    # Put new_entries at the start so featured/sale products are crisp and easy to find
    all_products = new_entries + products
    print(f'Added {len(new_entries)} new Sire offers, updated {updated_discount_count} existing Sire variants. Total: {len(all_products)}')

    # 4. Convert all product PNGs to 720x720 WebP and update image URLs
    converted = 0
    total_png_kb = 0.0
    total_webp_kb = 0.0
    for p in all_products:
        for img in p.get('images', []):
            url = img.get('url', '')
            if url.endswith('.png'):
                png_fs = f"public{url}"
                webp_url = url[:-4] + '.webp'
                webp_fs = f"public{webp_url}"
                if os.path.exists(png_fs):
                    total_png_kb += os.path.getsize(png_fs) / 1024.0
                    if not os.path.exists(webp_fs):
                        convert_existing_png_to_webp(png_fs, webp_fs, size=720)
                    total_webp_kb += os.path.getsize(webp_fs) / 1024.0
                    img['url'] = webp_url
                    converted += 1

    print(f'Converted {converted} product PNGs to 720x720 WebP: {total_png_kb/1024:.2f} MB -> {total_webp_kb/1024:.2f} MB ({(1 - total_webp_kb/max(total_png_kb,1))*100:.1f}% smaller!)')

    # Verify unique sale_groups == 22
    groups = sorted({p['sale_group'] for p in all_products if p.get('on_sale') and p.get('sale_group')})
    print(f'Distinct Fin de Año PDF offers active: {len(groups)}/22')
    assert len(groups) == 22, f'Expected 22 distinct offers, got {len(groups)}'

    # 5. Write back src/lib/data.ts
    formatted = json.dumps(all_products, indent=2, ensure_ascii=False)
    new_content = content[:start + len('const RAW_PRODUCTS: RawProductEntry[] = ')] + formatted + content[end:]
    with open('src/lib/data.ts', 'w', encoding='utf-8') as f:
        f.write(new_content)
    print('Successfully updated src/lib/data.ts!')

if __name__ == '__main__':
    main()
