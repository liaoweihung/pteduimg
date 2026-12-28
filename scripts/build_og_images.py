"""由官方單色大鬍子母圖批次產生全站社群分享預覽圖（1200×630 OG / Twitter Image）。

特色：
- 共用同一套模板，只替換副標題文字；不重畫大鬍子。
- 資料驅動：自動掃描網站公開 HTML，依 data/og-pages.json、data/favorite-pages.json、
  HTML <h1> 與 <title> 自動解析副標題，未來新增網頁無須手動維護圖片。
- 個別衛教圖卡（cards/*.html）維持既有專屬圖卡，不覆寫。

用法：
  python -B scripts/build_og_images.py                檢查所有 OG 圖檔與 HTML 標籤是否一致
  python -B scripts/build_og_images.py --write        重新產生所有 OG 圖檔（assets/brand/og/*.png）
  python -B scripts/build_og_images.py --write --sync-html
                                                      同時產生 OG 圖檔並更新獨立 HTML 的 OG/Twitter 標籤
"""
from __future__ import annotations

import argparse
import io
import json
import math
import os
import re
import sys
from pathlib import Path
from typing import Iterable

from PIL import Image, ImageChops, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
CONFIG_PATH = ROOT / "data/og-pages.json"
FAV_PAGES_PATH = ROOT / "data/favorite-pages.json"

# 品牌視覺常數（與 scripts/build_brand_icons.py 完全對齊）
HEAD_MASTER = ROOT / "docs/brand/assets/logo_monochrome_black_light_background.png"
HEAD_BOX = (262, 163, 862, 763)

CANVAS_W = 1200
CANVAS_H = 630

COLOR_BG = (253, 253, 253)        # #FDFDFD 淺白底
COLOR_INK = (16, 16, 16)          # #101010 品牌黑（主標題、大鬍子）
COLOR_SUBTITLE = (51, 65, 85)     # #334155 深石板灰（副標題）
COLOR_MUTED = (100, 116, 139)     # #64748B 網域標示
COLOR_DIVIDER = (226, 232, 240)   # #E2E8F0 細分隔線
COLOR_ACCENT = (232, 68, 62)      # #E8443E 品牌紅點／飾條（與 brand-header.css 一致）

BRAND_TITLE = "藥局衛教助手"
BRAND_DOMAIN = "rxaid.tw"

# 由 build.py / scripts/card_archive.py 產生的檔案，改模板而非由 --sync-html 覆寫
GENERATED_HTML_PATHS = {"all-cards.html", "retired-cards.html"}


def load_config() -> dict:
    return json.loads(CONFIG_PATH.read_text(encoding="utf-8"))


def load_favorite_pages_map() -> dict[str, dict]:
    if not FAV_PAGES_PATH.exists():
        return {}
    data = json.loads(FAV_PAGES_PATH.read_text(encoding="utf-8"))
    mapping: dict[str, dict] = {}
    for item in data.get("pages", []):
        for mp in item.get("matchPaths", []):
            mapping[mp.lstrip("./")] = item
        href = item.get("href", "").lstrip("./")
        if href:
            mapping[href] = item
    return mapping


def load_font(size: int, weight: int = 400) -> ImageFont.FreeTypeFont:
    vf_candidates = [
        Path(r"C:\Windows\Fonts\NotoSansTC-VF.ttf"),
        Path(r"C:\Windows\Fonts\NotoSansHK-VF.ttf"),
    ]
    for p in vf_candidates:
        if p.exists():
            font = ImageFont.truetype(str(p), size=size)
            try:
                font.set_variation_by_axes([weight])
            except Exception:
                pass
            return font

    fallback = (
        Path(r"C:\Windows\Fonts\msjhbd.ttc")
        if weight >= 600
        else Path(r"C:\Windows\Fonts\msjh.ttc")
    )
    if fallback.exists():
        return ImageFont.truetype(str(fallback), size=size)
    raise FileNotFoundError("找不到可用的繁體中文字型（NotoSansTC-VF.ttf 或 msjh.ttc）。")


def extract_head_mask() -> tuple[Image.Image, tuple[float, float], float]:
    grey = Image.open(HEAD_MASTER).convert("L").crop(HEAD_BOX)
    mask = grey.point(lambda v: max(0, min(255, round((236 - v) * 255 / (236 - 32)))))
    solid = mask.point(lambda v: 255 if v > 127 else 0)
    w, h = solid.size
    px = solid.load()
    edge = []
    for y in range(h):
        row = [x for x in range(w) if px[x, y]]
        if row:
            edge += [(row[0], y), (row[-1], y)]
    cx, cy = w / 2, h / 2
    step = 64.0
    radius = lambda x, y: max(math.hypot(x - a, y - b) for a, b in edge)
    best = radius(cx, cy)
    while step > 0.05:
        for dx, dy in ((step, 0), (-step, 0), (0, step), (0, -step)):
            r = radius(cx + dx, cy + dy)
            if r < best:
                best, cx, cy = r, cx + dx, cy + dy
                break
        else:
            step /= 2
    return mask, (cx, cy), best + 1


def measure_text(draw: ImageDraw.ImageDraw, text: str, font: ImageFont.FreeTypeFont) -> tuple[int, int]:
    bbox = draw.textbbox((0, 0), text, font=font)
    return bbox[2] - bbox[0], bbox[3] - bbox[1]


def smart_wrap_two_lines(
    draw: ImageDraw.ImageDraw,
    text: str,
    font: ImageFont.FreeTypeFont,
    max_width: int,
) -> list[str] | None:
    text = text.strip()
    if measure_text(draw, text, font)[0] <= max_width:
        return [text]

    punct_breaks = [m.end() for m in re.finditer(r"[：｜？！・、／\s]", text)]
    candidates: list[tuple[float, list[str]]] = []
    for idx in punct_breaks:
        left = text[:idx].strip()
        right = text[idx:].strip()
        if len(left) < 2 or len(right) < 2:
            continue
        w1 = measure_text(draw, left, font)[0]
        w2 = measure_text(draw, right, font)[0]
        if w1 <= max_width and w2 <= max_width:
            balance = abs(w1 - w2)
            bonus = -200 if text[idx - 1] in "：｜？" else -80
            candidates.append((balance + bonus, [left, right]))

    if candidates:
        candidates.sort(key=lambda item: item[0])
        return candidates[0][1]

    for idx in range(3, len(text) - 2):
        left = text[:idx].strip()
        right = text[idx:].strip()
        w1 = measure_text(draw, left, font)[0]
        w2 = measure_text(draw, right, font)[0]
        if w1 <= max_width and w2 <= max_width:
            candidates.append((abs(w1 - w2), [left, right]))

    if candidates:
        candidates.sort(key=lambda item: item[0])
        return candidates[0][1]

    return None


def fit_subtitle(
    draw: ImageDraw.ImageDraw,
    subtitle: str,
    max_width: int,
) -> tuple[ImageFont.FreeTypeFont, list[str], int]:
    clean = re.sub(r"\s+", " ", subtitle).strip()

    for size in (42, 40, 38, 36):
        font = load_font(size, weight=500)
        if measure_text(draw, clean, font)[0] <= max_width:
            return font, [clean], size

    for size in (38, 36, 34, 32, 30, 28):
        font = load_font(size, weight=500)
        lines = smart_wrap_two_lines(draw, clean, font, max_width)
        if lines is not None:
            return font, lines, size

    font = load_font(26, weight=500)
    line1 = ""
    rest = clean
    for i in range(1, len(clean) + 1):
        if measure_text(draw, clean[:i], font)[0] <= max_width:
            line1 = clean[:i]
            rest = clean[i:].strip()
        else:
            break
    line2 = rest
    while line2 and measure_text(draw, line2 + "…", font)[0] > max_width:
        line2 = line2[:-1]
    if line2 != rest:
        line2 = line2 + "…"
    return font, [line1, line2], 26


def render_og_card(
    subtitle: str,
    head_master: tuple[Image.Image, tuple[float, float], float],
) -> Image.Image:
    canvas = Image.new("RGB", (CANVAS_W, CANVAS_H), COLOR_BG)

    mask, (cx, cy), radius = head_master
    head_diameter = 276
    scale = head_diameter / (2 * radius)
    head_size = (max(1, round(mask.size[0] * scale)), max(1, round(mask.size[1] * scale)))
    scaled_mask = mask.resize(head_size, Image.Resampling.LANCZOS)

    head_center_x = 246
    head_center_y = CANVAS_H // 2 - 4
    paste_x = round(head_center_x - cx * scale)
    paste_y = round(head_center_y - cy * scale)

    alpha_layer = Image.new("L", (CANVAS_W, CANVAS_H), 0)
    alpha_layer.paste(scaled_mask, (paste_x, paste_y))
    canvas = Image.composite(Image.new("RGB", (CANVAS_W, CANVAS_H), COLOR_INK), canvas, alpha_layer)

    draw = ImageDraw.Draw(canvas)

    divider_x = 438
    draw.line([(divider_x, 196), (divider_x, 426)], fill=COLOR_DIVIDER, width=2)

    text_x = 492
    max_text_w = CANVAS_W - text_x - 88

    title_font = load_font(76, weight=700)
    title_bbox = draw.textbbox((0, 0), BRAND_TITLE, font=title_font)
    title_h = title_bbox[3] - title_bbox[1]

    sub_font, sub_lines, sub_size = fit_subtitle(draw, subtitle, max_text_w)
    line_gap = round(sub_size * 0.42)
    sub_bboxes = [draw.textbbox((0, 0), ln, font=sub_font) for ln in sub_lines]
    sub_line_heights = [b[3] - b[1] for b in sub_bboxes]
    sub_total_h = sum(sub_line_heights) + line_gap * (len(sub_lines) - 1)

    gap_title_bar = 28
    bar_h = 5
    bar_w = 52
    gap_bar_sub = 26

    block_h = title_h + gap_title_bar + bar_h + gap_bar_sub + sub_total_h
    block_top = round((CANVAS_H - block_h) / 2) - 10

    draw.text((text_x - title_bbox[0], block_top - title_bbox[1]), BRAND_TITLE, font=title_font, fill=COLOR_INK)

    bar_y = block_top + title_h + gap_title_bar
    draw.rounded_rectangle([text_x, bar_y, text_x + bar_w, bar_y + bar_h], radius=3, fill=COLOR_ACCENT)

    cur_y = bar_y + bar_h + gap_bar_sub
    for ln, bbox, lh in zip(sub_lines, sub_bboxes, sub_line_heights):
        draw.text((text_x - bbox[0], cur_y - bbox[1]), ln, font=sub_font, fill=COLOR_SUBTITLE)
        cur_y += lh + line_gap

    domain_font = load_font(24, weight=500)
    dom_bbox = draw.textbbox((0, 0), BRAND_DOMAIN, font=domain_font)
    dom_w = dom_bbox[2] - dom_bbox[0]
    dom_h = dom_bbox[3] - dom_bbox[1]
    dom_x = CANVAS_W - 88 - dom_w
    dom_y = CANVAS_H - 56 - dom_h

    dot_r = 4
    dot_cx = dom_x - 14
    dot_cy = dom_y + dom_h // 2 + 1
    draw.ellipse([dot_cx - dot_r, dot_cy - dot_r, dot_cx + dot_r, dot_cy + dot_r], fill=COLOR_ACCENT)
    draw.text((dom_x - dom_bbox[0], dom_y - dom_bbox[1]), BRAND_DOMAIN, font=domain_font, fill=COLOR_MUTED)

    return canvas


def png_bytes(img: Image.Image) -> bytes:
    buf = io.BytesIO()
    img.save(buf, format="PNG", optimize=True)
    return buf.getvalue()


def slug_for_page(rel_path: str) -> str:
    p = Path(rel_path)
    if p.parts[0] == "topics":
        return f"topic-{p.stem}"
    return p.stem


def resolve_subtitle(rel_path: str, html_text: str, config: dict, fav_map: dict[str, dict]) -> tuple[str, str]:
    overrides = config.get("subtitleOverrides", {})
    if rel_path in overrides:
        return overrides[rel_path], "override"

    if rel_path in fav_map and fav_map[rel_path].get("title"):
        return fav_map[rel_path]["title"].strip(), "favorite-pages.json"

    m_h1 = re.search(r"<h1[^>]*>(.*?)</h1>", html_text, re.I | re.S)
    if m_h1:
        h1 = re.sub(r"<[^>]+>", "", m_h1.group(1))
        h1 = re.sub(r"\s+", " ", h1).strip()
        h1 = re.sub(r"^[^\w\u4e00-\u9fff]+", "", h1).strip()
        if h1:
            return h1, "html:h1"

    m_title = re.search(r"<title>(.*?)</title>", html_text, re.I | re.S)
    if m_title:
        title = re.sub(r"\s+", " ", m_title.group(1)).strip()
        title = re.sub(r"\s*[｜|]\s*(藥局衛教助手|藥局衛教|DiamondL.*)$", "", title).strip()
        if title:
            return title, "html:title"

    return config["defaultImage"]["subtitle"], "fallback"


def discover_pages(config: dict) -> list[dict]:
    exclude_dirs = set(config.get("excludeDirs", []))
    exclude_paths = set(config.get("excludePaths", []))
    fav_map = load_favorite_pages_map()
    out_dir = config["outputDir"].strip("/")
    site_url = config["siteUrl"].rstrip("/") + "/"

    pages: list[dict] = []
    for dirpath, dirnames, filenames in os.walk(ROOT):
        dirnames[:] = sorted(d for d in dirnames if d not in exclude_dirs and not d.startswith("."))
        for fn in sorted(filenames):
            if not fn.endswith(".html"):
                continue
            p = Path(dirpath) / fn
            rel = p.relative_to(ROOT).as_posix()
            if rel in exclude_paths:
                continue
            html_text = p.read_text(encoding="utf-8", errors="replace")
            subtitle, source = resolve_subtitle(rel, html_text, config, fav_map)
            slug = slug_for_page(rel)
            img_rel = f"{out_dir}/{slug}.png"
            pages.append({
                "path": rel,
                "slug": slug,
                "subtitle": subtitle,
                "source": source,
                "imageRel": img_rel,
                "imageUrl": site_url + img_rel,
            })
    return pages


def get_meta(html_text: str, key: str) -> str:
    patterns = [
        rf'<meta[^>]+(?:property|name)=["\']{re.escape(key)}["\'][^>]*content=["\']([^"\']*)["\']',
        rf'<meta[^>]+content=["\']([^"\']*)["\'][^>]*(?:property|name)=["\']{re.escape(key)}["\']',
    ]
    for pat in patterns:
        m = re.search(pat, html_text, re.I)
        if m:
            return m.group(1).strip()
    return ""


def upsert_head_social_tags(html_text: str, image_url: str) -> str:
    """精準更新或補齊 og:image、og:image:width/height、twitter:card、twitter:image。

    絕不更動 <title>、description、canonical、robots、og:title、og:description、og:url 或任何內文。
    """
    newline = "\r\n" if "\r\n" in html_text else "\n"
    m_head = re.search(r"<head[^>]*>(.*?)</head>", html_text, re.I | re.S)
    if not m_head:
        return html_text

    head_start, head_end = m_head.span(1)
    head = html_text[head_start:head_end]

    # 偵測縮排風格
    m_indent = re.search(r"\n([ \t]+)<(?:meta|link|title)\b", head, re.I)
    indent = m_indent.group(1) if m_indent else "  "

    # 1. 移除既有的這五個分享圖標籤（稍後統一放回原位或 </head> 前，避免重複）
    target_keys = ("og:image", "og:image:width", "og:image:height", "twitter:card", "twitter:image")
    first_pos: int | None = None

    def strip_tag(match: re.Match) -> str:
        nonlocal first_pos
        if first_pos is None:
            first_pos = match.start()
        return ""

    key_alt = "|".join(re.escape(k) for k in target_keys)
    tag_pat = re.compile(
        rf'[ \t]*<meta\b[^>]*(?:property|name)=["\'](?:{key_alt})["\'][^>]*>\r?\n?',
        re.I,
    )
    cleaned_head = tag_pat.sub(strip_tag, head)

    block = (
        f'{indent}<meta property="og:image" content="{image_url}">{newline}'
        f'{indent}<meta property="og:image:width" content="{CANVAS_W}">{newline}'
        f'{indent}<meta property="og:image:height" content="{CANVAS_H}">{newline}'
        f'{indent}<meta name="twitter:card" content="summary_large_image">{newline}'
        f'{indent}<meta name="twitter:image" content="{image_url}">{newline}'
    )

    # 2. 決定插入點：優先插回原分享圖標籤位置；否則插在最後一個 og:* meta 後、或 canonical / title 後
    if first_pos is not None:
        # 確保不會因為前面的移除導致位移越界
        pos = min(first_pos, len(cleaned_head))
        new_head = cleaned_head[:pos] + block + cleaned_head[pos:]
    else:
        anchor = None
        for pat in (
            r'<meta\b[^>]*property=["\']og:[^"\']+["\'][^>]*>\r?\n?',
            r'<link\b[^>]*rel=["\']canonical["\'][^>]*>\r?\n?',
            r'<meta\b[^>]*name=["\']description["\'][^>]*>\r?\n?',
            r'<title>.*?</title>\r?\n?',
        ):
            matches = list(re.finditer(pat, cleaned_head, re.I | re.S))
            if matches:
                anchor = matches[-1].end()
                break
        if anchor is not None:
            # 若 anchor 前沒有換行，補一個換行
            prefix = "" if cleaned_head[:anchor].endswith(("\n", "\r")) else newline
            new_head = cleaned_head[:anchor] + prefix + block + cleaned_head[anchor:]
        else:
            prefix = "" if cleaned_head.endswith(("\n", "\r")) else newline
            new_head = cleaned_head + prefix + block

    return html_text[:head_start] + new_head + html_text[head_end:]


def same_png(path: Path, data: bytes) -> bool:
    if not path.exists():
        return False
    a = Image.open(path)
    b = Image.open(io.BytesIO(data))
    return (a.size, a.mode) == (b.size, b.mode) and not any(
        hi for _, hi in ImageChops.difference(a, b).getextrema()
    )


def main(argv: Iterable[str] | None = None) -> None:
    parser = argparse.ArgumentParser(description="藥局衛教助手社群分享預覽圖批次產生與檢查工具")
    parser.add_argument("--write", action="store_true", help="寫入產生的 OG PNG 圖檔")
    parser.add_argument("--sync-html", action="store_true", help="同步更新獨立 HTML 頁面的 og:image / twitter:image")
    args = parser.parse_args(list(argv) if argv is not None else None)

    config = load_config()
    pages = discover_pages(config)
    head_master = extract_head_mask()

    # 準備所有待產圖片清單（各頁面 + default.png）
    out_dir = config["outputDir"].strip("/")
    default_spec = config["defaultImage"]
    targets = [(p["imageRel"], p["subtitle"]) for p in pages]
    targets.append((f"{out_dir}/{default_spec['slug']}.png", default_spec["subtitle"]))

    stale_images: list[str] = []
    written_images = 0
    for img_rel, subtitle in targets:
        data = png_bytes(render_og_card(subtitle, head_master))
        dest = ROOT / img_rel
        if same_png(dest, data):
            continue
        if args.write:
            dest.parent.mkdir(parents=True, exist_ok=True)
            dest.write_bytes(data)
            written_images += 1
            print(f"[IMG] wrote {img_rel} ({len(data):,} bytes) -> {subtitle}")
        else:
            stale_images.append(img_rel)

    stale_html: list[str] = []
    updated_html = 0
    for page in pages:
        rel = page["path"]
        p = ROOT / rel
        raw = p.read_text(encoding="utf-8")
        expected_url = page["imageUrl"]
        cur_og = get_meta(raw, "og:image")
        cur_tw = get_meta(raw, "twitter:image")
        cur_card = get_meta(raw, "twitter:card")
        cur_w = get_meta(raw, "og:image:width")
        cur_h = get_meta(raw, "og:image:height")
        ok = (
            cur_og == expected_url
            and cur_tw == expected_url
            and cur_card == "summary_large_image"
            and cur_w == str(CANVAS_W)
            and cur_h == str(CANVAS_H)
        )
        if ok:
            continue
        if args.sync_html and rel not in GENERATED_HTML_PATHS:
            new_html = upsert_head_social_tags(raw, expected_url)
            p.write_text(new_html, encoding="utf-8", newline="")
            updated_html += 1
            print(f"[HTML] updated {rel} -> {expected_url}")
        else:
            stale_html.append(rel)

    if args.write or args.sync_html:
        print(f"完成：寫入圖片 {written_images}/{len(targets)} 張，更新獨立 HTML {updated_html} 頁。")
        if stale_html:
            print("尚待由建置腳本（build.py / card_archive.py）更新的 HTML：" + "、".join(stale_html))
        return

    errors = []
    if stale_images:
        errors.append("圖片與母圖不一致：" + "、".join(stale_images))
    if stale_html:
        errors.append("HTML 分享圖標籤未同步：" + "、".join(stale_html))
    if errors:
        sys.exit("\n".join(errors))
    print(f"社群分享預覽檢查通過：{len(targets)} 張圖片與 {len(pages)} 頁 HTML 標籤均一致。")


if __name__ == "__main__":
    main()
