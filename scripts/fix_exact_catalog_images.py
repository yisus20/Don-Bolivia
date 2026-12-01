#!/usr/bin/env python3
"""
Replace every mismatched Sire and Donner product image with the EXACT model + exact
colorway cutout from the official Sire & Donner catalog PDFs, using border-connected
flood-fill background removal and uniform vertical headstock-up 720x720 WebP framing.
"""

from collections import deque
import os
from PIL import Image

EXACT_SIRE_LOCAL = {
    # V7 Alder-5 (2nd Gen)
    "sire-v7-alder-5-2nd-gen-bk": "public/catalog-images/sire/p023_img04.jpeg",
    "sire-v7-alder-5-2nd-gen-ts": "public/catalog-images/sire/p023_img03.jpeg",
    "sire-v7-alder-5-2nd-gen-awh": "public/catalog-images/sire/p023_img06.jpeg",
    "sire-v7-alder-5-2nd-gen-lpb": "public/catalog-images/sire/p023_img05.jpeg",
    # V7 Vintage Alder-5 (2nd Gen) — BK is already verified studio PNG; update TS to exact p024_img03
    "sire-v7-vintage-alder-5-2nd-gen-ts": "public/catalog-images/sire/p024_img03.jpeg",
    # V7 Vintage Swamp Ash-5 (2nd Gen)
    "sire-v7-vintage-swamp-ash-5-2nd-gen-nt": "public/catalog-images/sire/p025_img04.jpeg",
    "sire-v7-vintage-swamp-ash-5-2nd-gen-wb": "public/catalog-images/sire/p025_img03.jpeg",
    # V8-5
    "sire-v8-5-nt": "public/catalog-images/sire/p026_img04.jpeg",
    "sire-v8-5-ts": "public/catalog-images/sire/p026_img03.jpeg",
    # V5 24-5
    "sire-v5-24-5-ts": "public/catalog-images/sire/p022_img04.jpeg",
    "sire-v5-24-5-mlg": "public/catalog-images/sire/p022_img03.jpeg",
    # V3-4 (2nd Gen)
    "sire-v3-4-2nd-gen-org": "public/catalog-images/sire/p021_img05.jpeg",
    "sire-v3-4-2nd-gen-snb": "public/catalog-images/sire/p021_img04.jpeg",
    # V3-5 (2nd Gen)
    "sire-v3-5-2nd-gen-ts": "public/catalog-images/sire/p020_img04.jpeg",
    "sire-v3-5-2nd-gen-awh": "public/catalog-images/sire/p020_img06.jpeg",
    "sire-v3-5-2nd-gen-ma": "public/catalog-images/sire/p020_img03.jpeg",
    "sire-v3-5-2nd-gen-snb": "public/catalog-images/sire/p020_img05.jpeg",
    # P7 Alder-5 (2nd Gen)
    "sire-p7-alder-5-2nd-gen-ts": "public/catalog-images/sire/p018_img03.jpeg",
    # P8-5
    "sire-p8-5-nt": "public/catalog-images/sire/p019_img04.jpeg",
    "sire-p8-5-ts": "public/catalog-images/sire/p019_img03.jpeg",
    # M7 Alder-5 (2nd Gen)
    "sire-m7-alder-5-2nd-gen-brs": "public/catalog-images/sire/p016_img04.jpeg",
    "sire-m7-alder-5-2nd-gen-tbl": "public/catalog-images/sire/p016_img03.jpeg",
    # M7 Swamp Ash-5 (2nd Gen)
    "sire-m7-swamp-ash-5-2nd-gen-nt": "public/catalog-images/sire/p017_img04.jpeg",
    "sire-m7-swamp-ash-5-2nd-gen-tbk": "public/catalog-images/sire/p017_img03.jpeg",
    # M7-6
    "sire-m7-6-tbl": "public/catalog-images/sire/p015_img04.jpeg",
    "sire-m7-6-tbk": "public/catalog-images/sire/p015_img03.jpeg",
    # M5 Swamp Ash-5
    "sire-m5-swamp-ash-5-nt": "public/catalog-images/sire/p014_img03.jpeg",
    "sire-m5-swamp-ash-5-tbl": "public/catalog-images/sire/p014_img04.jpeg",
    # Larry Carlton Guitars
    "sire-s7-fm-tbk": "public/catalog-images/sire/p032_img03.jpeg",
    "sire-s3-sss-drd": "public/catalog-images/sire/p031_img03.jpeg",
    "sire-s3-sss-mlg": "public/catalog-images/sire/p031_img04.jpeg",
}

EXACT_DONNER_LOCAL = {
    # (source_path, is_vertical_guitar)
    "donner-ec6866": ("public/catalog-images/donner/p002_img00.jpeg", True),   # HUSH-I PRO Natural Spruce
    "donner-ec6868": ("public/catalog-images/donner/p002_img01.jpeg", True),   # HUSH-I PRO White
    "donner-ec7029": ("public/catalog-images/donner/p003_img00.jpeg", True),   # HUSH-X PRO White
    "donner-ec7030": ("public/catalog-images/donner/p003_img01.jpeg", True),   # HUSH-X PRO Black
    "donner-ec7251": ("public/catalog-images/donner/p004_img01.jpeg", True),   # HUSH-C Sunburst
    "donner-ec7252": ("public/catalog-images/donner/p004_img00.jpeg", True),   # HUSH-C Black
    "donner-ec6960": ("public/catalog-images/donner/p005_img01.jpeg", False),  # DST-80 Surf Green kit
    "donner-ec6961": ("public/catalog-images/donner/p005_img02.jpeg", False),  # DST-80 Matte Black kit
    "donner-ec1790": ("public/catalog-images/donner/p006_img01.jpeg", False),  # Arena Multi-FX
    "donner-ec6928": ("public/catalog-images/donner/p007_img01.jpeg", False),  # Ultra Dual Acoustic Preamp
    "donner-ec7031": ("public/catalog-images/donner/p008_img02.jpeg", False),  # PocketX
    "donner-ec6681": ("public/catalog-images/donner/p009_img01.jpeg", False),  # DDP-60
    "donner-ec7220": ("public/catalog-images/donner/p010_img01.jpeg", False),  # DHP-100 PRO Brown
    "donner-ec6773": ("public/catalog-images/donner/p011_img01.jpeg", False),  # DDP-80 PRO
    "donner-ec6724": ("public/catalog-images/donner/p012_img01.jpeg", False),  # DEK-620
    "donner-ec3360": ("public/catalog-images/donner/p013_img01.jpeg", False),  # DMK-25 PRO
    "donner-ec3413": ("public/catalog-images/donner/p014_img02.jpeg", False),  # DED-80
    "donner-ec6782": ("public/catalog-images/donner/p015_img02.jpeg", False),  # DED-200Max
    "donner-ec7247": ("public/catalog-images/donner/p016_img02.jpeg", False),  # Groove Drum SET
    "donner-ec1137": ("public/catalog-images/donner/p018_img00.jpeg", False),  # Drum Sticks 5A + Bag
    "donner-ec1301": ("public/catalog-images/donner/p019_img00.jpeg", False),  # EM1 Silver/Grey
    "donner-ec7200": ("public/catalog-images/donner/p019_img02.jpeg", False),  # EM1 Black
    "donner-ec1302": ("public/catalog-images/donner/p020_img00.jpeg", False),  # EM2
}


def remove_border_background(im: Image.Image, tolerance: int = 16) -> Image.Image:
    """
    Flood-fill from all 4 image edges to remove solid black (PDF transparent export)
    or solid white studio backgrounds WITHOUT touching dark/light pixels inside the product.
    """
    rgba = im.convert("RGBA")
    w, h = rgba.size
    px = rgba.load()

    # Sample corner color
    corners = [px[0, 0], px[w - 1, 0], px[0, h - 1], px[w - 1, h - 1]]
    bg_r = sum(c[0] for c in corners) // 4
    bg_g = sum(c[1] for c in corners) // 4
    bg_b = sum(c[2] for c in corners) // 4

    # Only strip if corners are clearly uniform dark (<30) or uniform light (>225)
    is_dark_bg = bg_r < 30 and bg_g < 30 and bg_b < 30
    is_light_bg = bg_r > 225 and bg_g > 225 and bg_b > 225
    if not (is_dark_bg or is_light_bg):
        return rgba

    visited = bytearray(w * h)
    q = deque()

    def matches_bg(r, g, b):
        return (
            abs(r - bg_r) <= tolerance
            and abs(g - bg_g) <= tolerance
            and abs(b - bg_b) <= tolerance
        )

    # Seed from all 4 borders
    for x in range(w):
        for y in (0, h - 1):
            r, g, b, a = px[x, y]
            if matches_bg(r, g, b):
                idx = y * w + x
                if not visited[idx]:
                    visited[idx] = 1
                    q.append((x, y))
    for y in range(h):
        for x in (0, w - 1):
            r, g, b, a = px[x, y]
            if matches_bg(r, g, b):
                idx = y * w + x
                if not visited[idx]:
                    visited[idx] = 1
                    q.append((x, y))

    while q:
        cx, cy = q.popleft()
        px[cx, cy] = (0, 0, 0, 0)
        for nx, ny in ((cx - 1, cy), (cx + 1, cy), (cx, cy - 1), (cx, cy + 1)):
            if 0 <= nx < w and 0 <= ny < h:
                nidx = ny * w + nx
                if not visited[nidx]:
                    r, g, b, a = px[nx, ny]
                    if matches_bg(r, g, b):
                        visited[nidx] = 1
                        q.append((nx, ny))

    return rgba


def save_standardized_webp(src_path: str, out_path: str, is_vertical_instrument: bool, size: int = 720):
    with Image.open(src_path) as raw:
        im = remove_border_background(raw, tolerance=16)

    bbox = im.getbbox()
    if bbox:
        crop = im.crop(bbox)
    else:
        crop = im

    if is_vertical_instrument:
        # Rotate horizontal instruments so headstock is at TOP and body is at BOTTOM
        if crop.width > crop.height:
            left_slice = crop.crop((0, 0, max(1, int(crop.width * 0.16)), crop.height)).getbbox()
            right_slice = crop.crop((crop.width - max(1, int(crop.width * 0.16)), 0, crop.width, crop.height)).getbbox()
            left_h = (left_slice[3] - left_slice[1]) if left_slice else 0
            right_h = (right_slice[3] - right_slice[1]) if right_slice else 0
            if right_h < left_h:
                crop = crop.rotate(90, expand=True)
            else:
                crop = crop.rotate(270, expand=True)
            bb2 = crop.getbbox()
            if bb2:
                crop = crop.crop(bb2)

        # Ensure headstock is at top (narrower top vs wider body bottom)
        top_slice = crop.crop((0, 0, crop.width, max(1, int(crop.height * 0.16)))).getbbox()
        bot_slice = crop.crop((0, crop.height - max(1, int(crop.height * 0.16)), crop.width, crop.height)).getbbox()
        top_w = (top_slice[2] - top_slice[0]) if top_slice else 0
        bot_w = (bot_slice[2] - bot_slice[0]) if bot_slice else 0
        if top_w > bot_w and bot_w > 0:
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
    else:
        max_dim = int(size * 0.86)
        scale = max_dim / max(crop.width, crop.height, 1)
        target_w = max(1, int(crop.width * scale))
        target_h = max(1, int(crop.height * scale))

    resized = crop.resize((target_w, target_h), Image.LANCZOS)
    canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    canvas.paste(resized, ((size - target_w) // 2, (size - target_h) // 2), resized)
    canvas.save(out_path, "WEBP", quality=86, method=6)


def main():
    print("=== FIXING SIRE EXACT MODEL + COLORWAY IMAGES ===")
    for pid, src in EXACT_SIRE_LOCAL.items():
        assert os.path.exists(src), f"Missing source: {src}"
        out = f"public/catalog-images/sire/{pid}.webp"
        save_standardized_webp(src, out, is_vertical_instrument=True, size=720)
        print(f"  [SIRE]   {pid:40} <- {os.path.basename(src)} ({os.path.getsize(out)/1024:.1f} KB)")

    print("\n=== FIXING DONNER EXACT MODEL + COLORWAY IMAGES ===")
    for pid, (src, is_vert) in EXACT_DONNER_LOCAL.items():
        assert os.path.exists(src), f"Missing source: {src}"
        out = f"public/catalog-images/donner/{pid}.webp"
        save_standardized_webp(src, out, is_vertical_instrument=is_vert, size=720)
        print(f"  [DONNER] {pid:20} <- {os.path.basename(src)} ({os.path.getsize(out)/1024:.1f} KB)")

    print("\nALL EXACT SIRE & DONNER CUTOUTS UPDATED SUCCESSFULLY!")


if __name__ == "__main__":
    main()
