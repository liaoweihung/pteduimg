"""由正式單色 Logo 母圖產生頁首 Logo 與所有外部品牌圖示（只縮放、置中、上色，不重畫）。

python -B scripts/build_brand_icons.py          檢查現有檔案是否與母圖產生的結果一致
python -B scripts/build_brand_icons.py --write  重新產生
需要 Pillow。規格與更新步驟見 docs/brand/site-identity.md。
"""
from pathlib import Path
import io
import math
import sys

from PIL import Image, ImageChops

ROOT = Path(__file__).resolve().parents[1]
MASTERS = ROOT / "docs/brand/assets"
HEAD_MASTER = MASTERS / "logo_monochrome_black_light_background.png"
LOGO_MASTER = MASTERS / "logo_black_transparent.png"
# 母圖中大鬍子頭像（不含「助手」手寫字）的範圍
HEAD_BOX = (262, 163, 862, 763)
INK = (16, 16, 16)        # #101010
PAPER = (253, 253, 253)   # #FDFDFD
LOGO_SIZE = (364, 192)    # 頁首以 44px 高顯示，保留高解析度螢幕所需像素

# 路徑: (寬, 高, 頭像外接圓直徑占短邊比例)
ICONS = {
    "assets/brand/favicon-mono-32.png": (32, 32, 0.98),
    "assets/brand/favicon-mono-192.png": (192, 192, 0.88),
    "assets/brand/apple-touch-icon.png": (180, 180, 0.84),
    "assets/brand/icon-192.png": (192, 192, 0.84),
    "assets/brand/icon-512.png": (512, 512, 0.84),
    # Android 只保證中央直徑 80% 的圓形安全區
    "assets/brand/icon-maskable-512.png": (512, 512, 0.74),
    # 沒有宣告圖示的頁面，瀏覽器會到網站根目錄找這兩個檔名
    "apple-touch-icon.png": (180, 180, 0.84),
}
ICO_SIZES = (16, 32, 48)


def head_mask():
    """回傳 (筆畫濃度圖, 外接圓中心, 外接圓半徑)。"""
    grey = Image.open(HEAD_MASTER).convert("L").crop(HEAD_BOX)
    # 淺色底的細微紋理歸零，筆畫內部歸為全黑，只保留邊緣反鋸齒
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


def render(master, width, height, ratio):
    mask, (cx, cy), radius = master
    scale = min(width, height) * ratio / (2 * radius)
    size = tuple(max(1, round(v * scale)) for v in mask.size)
    tiny = min(width, height) <= 48
    small = mask.resize(size, Image.Resampling.HAMMING if tiny else Image.Resampling.LANCZOS)
    if tiny:
        # 極小尺寸的細線會被平均成灰色，提高濃度以利辨識；輪廓不變
        small = small.point(lambda v: round(255 * (v / 255) ** 0.75))
    canvas = Image.new("L", (width, height), 0)
    canvas.paste(small, (round(width / 2 - cx * scale), round(height / 2 - cy * scale)))
    return Image.composite(Image.new("RGB", canvas.size, INK),
                           Image.new("RGB", canvas.size, PAPER), canvas)


def png(image):
    out = io.BytesIO()
    image.save(out, "PNG", optimize=True)
    return out.getvalue()


def outputs():
    master = head_mask()
    files = {path: png(render(master, *spec)) for path, spec in ICONS.items()}
    frames = [render(master, size, size, 0.98) for size in ICO_SIZES]
    ico = io.BytesIO()
    frames[-1].save(ico, "ICO", sizes=[(s, s) for s in ICO_SIZES], append_images=frames[:-1])
    files["favicon.ico"] = ico.getvalue()
    # 黑白 Logo 共用同一份透明度，輪廓、畫布與留白必然一致
    alpha = Image.open(LOGO_MASTER).getchannel("A").resize(LOGO_SIZE, Image.Resampling.LANCZOS)
    for name, colour in (("black", INK), ("white", (255, 255, 255))):
        logo = Image.new("RGBA", LOGO_SIZE, colour + (0,))
        logo.putalpha(alpha)
        files[f"assets/brand/logo-mono-{name}.png"] = png(logo)
    return files


def same(path, data):
    if not path.exists():
        return False
    if path.suffix == ".ico":
        return path.read_bytes() == data
    a, b = Image.open(path), Image.open(io.BytesIO(data))
    return (a.size, a.mode) == (b.size, b.mode) and not any(
        hi for _, hi in ImageChops.difference(a, b).getextrema())


def main():
    stale = []
    for name, data in outputs().items():
        path = ROOT / name
        if same(path, data):
            continue
        if "--write" in sys.argv:
            path.write_bytes(data)
            print("wrote", name, len(data))
        else:
            stale.append(name)
    if stale:
        sys.exit("與母圖不一致：" + "、".join(stale) + "；請執行 --write")
    print("品牌圖示與母圖一致。")


if __name__ == "__main__":
    main()
