from __future__ import annotations

from collections import defaultdict
from difflib import SequenceMatcher
import datetime as dt
import hashlib
import html as html_module
import json
import re
import sys
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit
from publish_scheduled_cards import parse_datetime
from site_footer import sync_footer
from card_text_check import text_problems


ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from build import interactive_faq_items, is_guide_layout
_TEXT_CACHE: dict[Path, str] | None = None
_JSON_CACHE: dict[Path, object] | None = None


def rel(path: Path) -> str:
    return path.relative_to(ROOT).as_posix()


def read_text(path: Path) -> str:
    if _TEXT_CACHE is not None:
        cached = _TEXT_CACHE.get(path)
        if cached is not None:
            return cached
        text = path.read_text(encoding="utf-8")
        _TEXT_CACHE[path] = text
        return text
    return path.read_text(encoding="utf-8")


def load_json(path: Path):
    if _JSON_CACHE is not None:
        if path in _JSON_CACHE:
            return _JSON_CACHE[path]
        with path.open(encoding="utf-8") as handle:
            data = json.load(handle)
        _JSON_CACHE[path] = data
        return data
    with path.open(encoding="utf-8") as handle:
        return json.load(handle)


def page_for_image(image_path: str) -> Path:
    return ROOT / "cards" / f"{Path(image_path).stem}.html"


def is_scheduled_hidden(card: dict) -> bool:
    return isinstance(card, dict) and card.get("hidden") is True and bool(card.get("publish_at"))


def is_awaiting_publication(card: dict, now: dt.datetime | None = None) -> bool:
    """A scheduled card may lack its page only until publish_at; an unreadable time is no excuse."""
    if not is_scheduled_hidden(card):
        return False
    try:
        return parse_datetime(card["publish_at"]) > (now or dt.datetime.now(dt.timezone.utc))
    except ValueError:
        return False


def check(condition: bool, ok: str, fail: str, failures: list[str]) -> None:
    if condition:
        print(f"OK   {ok}")
    else:
        print(f"FAIL {fail}")
        failures.append(fail)


def check_json_files(failures: list[str]) -> tuple[dict, dict]:
    cards = load_json(ROOT / "cards.json")
    manual = load_json(ROOT / "cards.manual.json")
    retired = load_json(ROOT / "cards.retired.json")
    content_records = load_json(ROOT / "data" / "card_content.json")
    check(isinstance(cards, dict), "cards.json is valid", "cards.json must be an object", failures)
    check(
        isinstance(manual, dict),
        "cards.manual.json is valid",
        "cards.manual.json must be an object",
        failures,
    )
    check(
        isinstance(retired, list),
        "cards.retired.json is valid",
        "cards.retired.json must be a list",
        failures,
    )
    check(
        isinstance(content_records, list),
        "data/card_content.json is valid",
        "data/card_content.json must be a list",
        failures,
    )
    return cards, manual


def check_card_pages(cards: dict, failures: list[str], now: dt.datetime | None = None) -> list[Path]:
    pages: list[Path] = []
    missing_pages: list[str] = []
    missing_images: list[str] = []

    for card in cards.values():
        scheduled = is_scheduled_hidden(card)
        may_be_missing = is_awaiting_publication(card, now)
        for step in card.get("steps", []):
            if not isinstance(step, str) or not step.startswith("img/"):
                continue
            image_path = ROOT / step
            page_path = page_for_image(step)
            if not scheduled:
                pages.append(page_path)
            if not image_path.exists():
                missing_images.append(step)
            if not may_be_missing and not page_path.exists():
                missing_pages.append(rel(page_path))

    check(not missing_images, "all referenced images exist", f"missing images: {missing_images[:5]}", failures)
    check(not missing_pages, "all card pages exist", f"missing card pages: {missing_pages[:5]}", failures)
    return pages


def check_home_viewer(failures: list[str]) -> None:
    base_css = read_text(ROOT / "css" / "base.css")
    for name in ("index.html", "public.html"):
        html = read_text(ROOT / name)
        check(
            "side-nav-zone side-nav-left" in html and "side-nav-zone side-nav-right" in html,
            f"{name} keeps transparent side tap zones",
            f"{name} is missing transparent side tap zones",
            failures,
        )
        check(
            'class="nav-btn left-btn"' in html and 'class="nav-btn right-btn"' in html,
            f"{name} keeps visible bottom nav buttons",
            f"{name} is missing visible bottom nav buttons",
            failures,
        )
        check(
            "EDUCATION_DATA_CACHE_KEY" in html and "loadCachedEducationData" in html,
            f"{name} renders cached card data first",
            f"{name} is missing cached-data rendering",
            failures,
        )
        check(
            "cards.json?v=" not in html and "no-store" not in html,
            f"{name} does not bypass cards.json cache",
            f"{name} bypasses cards.json cache",
            failures,
        )
        check(
            "id=\"update-light\"" in html and "updatefound" in html and "window.location.reload()" in html,
            f"{name} keeps the user-initiated update pill",
            f"{name} is missing the update pill or its update flow",
            failures,
        )

    check(
        ".side-nav-zone" in base_css and "background: transparent" in base_css,
        "transparent side zones are styled",
        "css/base.css is missing transparent side zone styles",
        failures,
    )


def check_static_card_template(pages: list[Path], failures: list[str]) -> None:
    sample_pages = [page for page in pages if page.exists()][:10]
    missing_sw: list[str] = []
    missing_side_links: list[str] = []
    missing_bottom_nav: list[str] = []
    noisy_h1: list[str] = []

    for page in sample_pages:
        html = read_text(page)
        if "navigator.serviceWorker.register('../sw.js')" not in html:
            missing_sw.append(rel(page))
        if "image-side-link prev" not in html or "image-side-link next" not in html:
            missing_side_links.append(rel(page))
        if "page-arrow" not in html or "page-count" not in html:
            missing_bottom_nav.append(rel(page))
        h1_match = re.search(r"<h1>(.*?)</h1>", html, flags=re.S)
        if h1_match and re.search(r"第\s*\d+\s*張圖卡", h1_match.group(1)):
            noisy_h1.append(rel(page))

    check(not missing_sw, "sample card pages register service worker", f"card pages missing SW: {missing_sw}", failures)
    check(
        not missing_side_links,
        "sample card pages keep transparent side links",
        f"card pages missing side links: {missing_side_links}",
        failures,
    )
    check(
        not missing_bottom_nav,
        "sample card pages keep bottom page navigation",
        f"card pages missing bottom nav: {missing_bottom_nav}",
        failures,
    )
    check(
        not noisy_h1,
        "sample card page titles omit step-number suffix",
        f"card page h1 still contains step suffix: {noisy_h1}",
        failures,
    )


def check_static_card_text_content(cards: dict, failures: list[str], now: dt.datetime | None = None) -> None:
    content_records = load_json(ROOT / "data" / "card_content.json")
    retired_images = {item['image'] for item in load_json(ROOT / 'cards.retired.json')}
    high_records = [
        record for record in content_records
        if isinstance(record, dict) and record.get("matchConfidence") == "high" and record.get('image') not in retired_images
    ]
    high_images = {record.get("image") for record in high_records if record.get("image")}
    # Pages of not-yet-due scheduled cards are not generated, unless another series shows the image.
    awaiting: set[str] = set()
    expected: set[str] = set()
    for card in cards.values():
        (awaiting if is_awaiting_publication(card, now) else expected).update(card.get("steps", []))
    awaiting -= expected
    high_records = [record for record in high_records if record.get("image") not in awaiting]
    content_errors: list[str] = []

    for record in high_records:
        image = record.get("image")
        page = page_for_image(image) if isinstance(image, str) else None
        if not page or not page.exists():
            content_errors.append(f"missing page for {image}")
            continue
        page_html = read_text(page)
        decoded = html_module.unescape(page_html)
        title = str(record.get("title") or "").strip()
        summary = str(record.get("summary") or "").strip()
        alt_text = str(record.get("altText") or "").strip()
        h1_matches = re.findall(r"<h1>(.*?)</h1>", page_html, flags=re.S)
        guide = record.get("layout") == "guide"  # Structure is compared in full by text_problems below.
        required = [
            title and re.search(r"<title>[^<]+</title>", page_html),
            summary and f'<meta name="description" content="' in page_html and summary in decoded,
            len(h1_matches) == 1 and title in html_module.unescape(h1_matches[0]),
            alt_text and alt_text in decoded,
            '<article class="card-text-content">' in page_html,
            guide or bool(re.search(r'<details class="card-text-details"(?: open)?>', page_html)),
            '<p class="card-summary">' in page_html,
            guide or bool(re.search(r"<section>\s*<h2>.+?</h2>\s*<p>.+?</p>\s*</section>", page_html, flags=re.S)),
            f'<link rel="canonical" href="https://rxaid.tw/cards/{Path(image).stem}.html">' in page_html,
        ]
        if not all(required):
            content_errors.append(rel(page))
        if guide or record.get("interactiveFaq") or 'class="interactive-faq"' in page_html:
            try:
                interactive_faq_items(record)
                is_guide_layout(record)
            except ValueError:
                continue  # Reported by check_card_content_fields, including unpublished records.
            content_errors.extend(f"{rel(page)}: {error}" for error in text_problems(record, page_html))

    unexpected_text_pages: list[str] = []
    checked_images: set[str] = set()
    for card in cards.values():
        if is_scheduled_hidden(card):
            continue
        for image in card.get("steps", []):
            if not isinstance(image, str) or image in checked_images or image in high_images:
                continue
            checked_images.add(image)
            page = page_for_image(image)
            if page.exists() and '<article class="card-text-content">' in read_text(page):
                unexpected_text_pages.append(rel(page))

    check(
        not content_errors,
        f"all {len(high_records)} high-confidence card pages contain static text and SEO fields",
        f"high-confidence card text integration errors: {content_errors[:5]}",
        failures,
    )
    check(
        not unexpected_text_pages,
        "cards without recovered high-confidence text keep the original template",
        f"unexpected text blocks on non-high pages: {unexpected_text_pages[:5]}",
        failures,
    )


# data/card_content.json fields the site actually uses. A field missing here is written
# but never read (e.g. per-page `keywords` before 2026-12-14). Supporting a new field
# means adding code that reads it AND listing it here (code change: pharmacist approval).
CARD_CONTENT_FIELDS = {
    # rendered by build.py
    "cardId", "image", "url", "title", "seoTitle", "summary", "metaDescription", "altText",
    "keywords", "sections", "faq", "interactiveFaq", "references", "related_links", "relatedTitle", "article", "layout",
    "updatedAt", "imageUpdatedAt", "sourceCheckedAt", "publishedAt", "revisionCredit", "author",
    "reviewStatus", "showEditorialDetails", "expandText", "showFooter", "topic_hub",
    # management / provenance only (not rendered)
    "matchConfidence", "needsMedicalReview", "sourceType", "sourceConversationId", "sourceMessageId",
}
CARD_CONTENT_SECTION_FIELDS = {"heading", "text", "blocks", "table", "textAfterBlocks", "emphasize", "tone", "anchors"}


def check_card_content_fields(failures: list[str]) -> None:
    records = load_json(ROOT / "data" / "card_content.json")
    unknown = []
    for record in records if isinstance(records, list) else []:
        if not isinstance(record, dict):
            continue
        image = record.get("image", "?")
        try:
            interactive_faq_items(record)
            is_guide_layout(record)
        except ValueError as error:
            failures.append(str(error))
        unknown += [f"{image}: {key}" for key in record if key not in CARD_CONTENT_FIELDS]
        for section in record.get("sections") or []:
            if isinstance(section, dict):
                unknown += [f"{image}: sections.{key}" for key in section if key not in CARD_CONTENT_SECTION_FIELDS]
    check(
        not unknown,
        "card_content.json uses only fields the site reads",
        f"card_content.json has fields the site never reads (typo, or needs code support first): {unknown[:8]}"
        + (f" (+{len(unknown) - 8} more)" if len(unknown) > 8 else ""),
        failures,
    )


def _norm_compare_text(value: object) -> str:
    return re.sub(r"[\s，。！？、；：（）()「」『』《》【】\[\],.!?;:'\"\-–—～~]+", "", str(value or "")).lower()


def check_section_faq_duplicates(failures: list[str], threshold: float = 0.90) -> None:
    """Fail when a card duplicates sections and faq entries above the similarity threshold."""
    records = load_json(ROOT / "data" / "card_content.json")
    hits: list[str] = []
    for record in records if isinstance(records, list) else []:
        if not isinstance(record, dict):
            continue
        sections = record.get("sections") or []
        faqs = record.get("faq") or []
        if not sections or not faqs:
            continue
        image = record.get("image") or record.get("cardId") or "?"
        for section in sections:
            if not isinstance(section, dict):
                continue
            sh = _norm_compare_text(section.get("heading"))
            st = _norm_compare_text(section.get("text"))
            for faq in faqs:
                if not isinstance(faq, dict):
                    continue
                fq = _norm_compare_text(faq.get("question"))
                fa = _norm_compare_text(faq.get("answer"))
                h_sim = SequenceMatcher(None, sh, fq).ratio() if (len(sh) >= 4 and len(fq) >= 4) else 0.0
                t_sim = SequenceMatcher(None, st, fa).ratio() if (len(st) >= 12 and len(fa) >= 12) else 0.0
                if h_sim > threshold or t_sim > threshold:
                    hits.append(
                        f"{image} (h={h_sim:.0%}, t={t_sim:.0%}): "
                        f"「{section.get('heading', '')}」 vs 「{faq.get('question', '')}」"
                    )
    check(
        not hits,
        f"sections and faq have no > {threshold:.0%} duplicates",
        f"sections/faq duplicate check (> {threshold:.0%}) found {len(hits)} hit(s): " + "; ".join(hits[:8])
        + (f" (+{len(hits) - 8} more)" if len(hits) > 8 else ""),
        failures,
    )


def check_analytics_guards(failures: list[str]) -> None:
    protected_pages = [
        "index.html",
        "public.html",
        "calc.html",
        "growth-calculator.html",
        "menstrual-calculator.html",
        "pregnancy-weight-calculator.html",
        "rx-refillable-date.html",
    ]
    for name in protected_pages:
        html = read_text(ROOT / name)
        check(
            "isPrivateNetworkHost" in html and "window.isAnalyticsDisabled" in html,
            f"{name} has local/private GA guard",
            f"{name} is missing local/private GA guard",
            failures,
        )
    medicine_pages = [
        "ingredient-explorer.html", "eye_drop_explorer.html", "web/taiwan_medicinal_patch_database_v2.html",
        "spray_medicine_explorer.html", "suppository_medicine_explorer.html", "oral_liquid_medicine_explorer.html",
    ]
    for name in medicine_pages:
        html = read_text(ROOT / name)
        check(
            html.count("medicine-explorer-analytics.js") == 1 and "G-T5R33JYTC0" in read_text(ROOT / "js" / "medicine-explorer-analytics.js"),
            f"{name} has one guarded shared GA loader",
            f"{name} is missing or duplicates the shared GA loader",
            failures,
        )
        check(
            html.count("feedback.html?source=") == 0,
            f"{name} delegates one feedback link to the shared shell",
            f"{name} has a duplicate page-level feedback link",
            failures,
        )
        check(
            '<script async src="https://www.googletagmanager.com/gtag/js' not in html,
            f"{name} does not load GA unconditionally",
            f"{name} loads GA unconditionally",
            failures,
        )


def check_service_worker(cards: dict, failures: list[str]) -> None:
    sw = read_text(ROOT / "sw.js")
    manifests = re.findall(r"const imageVersions = (\{.*?\});", sw, re.DOTALL)
    try:
        versions = json.loads(manifests[0]) if len(manifests) == 1 else None
    except json.JSONDecodeError:
        versions = None
    if not isinstance(versions, dict):
        failures.append("Missing or malformed sw.js imageVersions")
    else:
        images = {step for card in cards.values() if not is_scheduled_hidden(card)
                  for step in card.get("steps", []) if isinstance(step, str) and step.startswith("img/")}
        stale = set(versions) ^ {"./" + name for name in images}
        for name in images:
            path = ROOT / name
            if not path.is_file() or versions.get("./" + name) != hashlib.sha256(path.read_bytes()).hexdigest():
                stale.add("./" + name)
        check(not stale, f"sw.js image versions match {len(images)} active images",
              f"Rebuild sw.js for missing, stale or extra images: {sorted(stale)[:10]}", failures)
    checks = [
        ("RUNTIME_CACHE", "runtime cache exists", "sw.js is missing runtime cache"),
        ("pwa-runtime-v1", "runtime cache has stable name", "sw.js runtime cache name changed/missing"),
        (
            r"name !== CACHE_NAME && /^pwa-cache-v[0-9a-f]{24}$/",
            "runtime cache survives version cleanup",
            "runtime cache may be deleted on each update",
        ),
        ("coreUrlsToCache", "core pre-cache is limited", "sw.js is missing core pre-cache list"),
        ("caches.match(request).then(cachedResponse", "requests check cache first", "sw.js is not cache-first"),
    ]
    for needle, ok, fail in checks:
        check(needle in sw, ok, fail, failures)


def check_oral_liquid_explorer(failures: list[str]) -> None:
    html_path = ROOT / "oral_liquid_medicine_explorer.html"
    js_path = ROOT / "js" / "oral-liquid-medicine-explorer.js"
    data_path = ROOT / "data" / "oral_liquid_meds_rebuild_20260714" / "final" / "oral_liquid_meds_final.json"
    css_path = ROOT / "css" / "oral-liquid-medicine-explorer.css"
    required = [html_path, js_path, data_path, css_path]
    check(all(path.exists() for path in required), "oral-liquid explorer assets exist", "oral-liquid explorer assets are missing", failures)
    if not all(path.exists() for path in required):
        return
    html = read_text(html_path)
    js = read_text(js_path)
    sw = read_text(ROOT / "sw.js")
    data = load_json(data_path)
    check(data.get("product_count") == 1034 and len(data.get("products", [])) == 1034, "oral-liquid export has 1,034 formal products", "oral-liquid export count is not 1,034", failures)
    summary = data.get("summary", {})
    check(summary.get("ready_to_use") == 963 and summary.get("requires_reconstitution") == 71, "oral-liquid preparation counts match formal data", "oral-liquid preparation counts do not match", failures)
    check(summary.get("unresolved_candidates_excluded") == 105, "oral-liquid unresolved candidates stay excluded", "oral-liquid unresolved candidate count is wrong", failures)
    check(all("錠劑" not in product.get("dosage_form_raw", "") and "膠囊" not in product.get("dosage_form_raw", "") for product in data.get("products", [])), "oral-liquid export excludes tablets and capsules", "oral-liquid export includes a solid oral form", failures)
    shell = read_text(ROOT / "js" / "medicine-explorer-shell.js")
    check("MEDICINE_EXPLORER_PAGE='oral'" in html and "medicine-explorer-shell.js" in html, "oral-liquid explorer uses shared shell", "oral-liquid explorer does not use shared shell", failures)
    check("slice((state.page-1)*20,state.page*20)" in shell, "shared shell paginates results by 20", "shared shell does not paginate results by 20", failures)
    check("官方濃度" in shell and "配製方式" in shell, "oral-liquid explorer keeps concentration/preparation fields", "oral-liquid explorer is missing concentration/preparation fields", failures)
    check("oral_liquid_medicine_explorer.html" in sw and "oral_liquid_meds_final.json" in sw, "service worker includes oral-liquid assets", "service worker misses oral-liquid assets", failures)


# 沒有宣告網站圖示的頁面：轉址頁、內部工具、搜尋驗證檔與 DiamondL 跨產品頁。
BRAND_ICON_EXEMPT = {"feedback.html", "admin.html", "manual.html", "tool.html", "googled148888cf62a1dda.html"}


def check_brand_identity(failures: list[str]) -> None:
    """規格見 docs/brand/site-identity.md。"""
    pages = [*ROOT.glob("*.html"), *(ROOT / "topics").glob("*.html"), *(ROOT / "cards").glob("*.html"),
             *(ROOT / "web").glob("*.html")]
    missing = [rel(p) for p in pages if p.name not in BRAND_ICON_EXEMPT
               and not all(f"assets/brand/favicon-mono-{size}.png" in read_text(p) for size in (32, 192))]
    check(not missing, "public pages use the shared brand favicon",
          f"pages without the shared brand favicon: {missing[:10]}", failures)
    icons = [icon["src"].split("?")[0] for icon in json.loads(read_text(ROOT / "manifest.json"))["icons"]]
    files = icons + ["favicon.ico", "apple-touch-icon.png"]
    absent = [name for name in files if not (ROOT / name).is_file()]
    check(not absent, "brand icon files exist", f"brand icon files missing: {absent}", failures)
    homes = [read_text(ROOT / name) for name in ("index.html", "public.html", "favorites.html")]
    styles = {re.search(r"css/brand-header\.css\?v=\d+", home)[0] for home in homes
              if re.search(r"css/brand-header\.css\?v=\d+", home)}
    check(len(styles) == 1 and all(next(iter(styles)) in home for home in homes),
          "home pages share one brand header stylesheet version",
          "home pages link different brand-header.css versions", failures)
    worker = read_text(ROOT / "sw.js")
    logos = {match for home in homes for match in re.findall(r"assets/brand/logo-mono-\w+\.png\?v=\d+", home)}
    check(bool(logos) and all(logo in worker for logo in logos), "service worker caches the header logos in use",
          "sw.js header logo versions differ from the home pages", failures)


def check_medicine_shell(failures: list[str]) -> None:
    shell = read_text(ROOT / "js" / "medicine-explorer-shell.js")
    css = read_text(ROOT / "css" / "medicine-explorer-theme.css")
    for needle in ("依適應症", "依成分", "搜尋產品", "me-return", "me-db-pill", "藥證資料查詢截至民國115年7月", "product_detail_open"):
        check(needle in shell or needle in css, f"shared medicine shell has {needle}", f"shared medicine shell is missing {needle}", failures)
    for banned in ("Breadth Score", "Bridge Score", "Archetype", "Top 5"):
        check(banned not in shell, f"shared medicine shell hides {banned}", f"shared medicine shell exposes {banned}", failures)


def check_medicine_data_regression(failures: list[str]) -> None:
    topical = read_text(ROOT / "ingredient-explorer.html")
    topical_match = re.search(r"window\.EXPLORER_DATA=(\{[\s\S]*?\});\s*\nconst ", topical)
    topical_data = json.loads(topical_match.group(1)) if topical_match else {}
    check(topical_data.get("metadata", {}).get("productCount") == 2250 and topical_data.get("metadata", {}).get("classCount") == 17, "topical data keeps 2,250 products / 17 classes", "topical product or class baseline changed", failures)
    patch_bytes = (ROOT / "web" / "taiwan_medicinal_patch_database_v2.html").read_bytes()
    patch_match = re.search(br'<script id="patch-data" type="application/json">(.*?)</script>', patch_bytes, flags=re.S)
    patch_data = json.loads(patch_match.group(1).decode("utf-8")) if patch_match else {}
    check(len(patch_data.get("products", [])) == 404 and len(patch_data.get("categories", [])) == 15, "patch data keeps 404 products / 15 categories", "patch product or category baseline changed", failures)
    checks = [
        ("eye", "eye_meds_rebuild_20260711/final/eye_meds_final.json", 492, 63),
        ("spray", "spray_meds_rebuild_20260714/final/spray_meds_final.json", 141, 12),
        ("suppository", "suppository_meds_rebuild_20260714/final/suppository_meds_final.json", 148, 14),
        ("oral liquid", "oral_liquid_meds_rebuild_20260714/final/oral_liquid_meds_final.json", 1034, 17),
    ]
    for label, rel_path, count, class_count in checks:
        data = load_json(ROOT / "data" / rel_path)
        products = data.get("products", [])
        if label == "eye":
            classes = {item.get("class_name") for product in products for item in product.get("classes", []) if item.get("class_name")}
        else:
            classes = {item for product in products for item in product.get("therapeutic_classes", [])}
        check(len(products) == count and len(classes) == class_count, f"{label} data keeps {count} products / {class_count} classes", f"{label} product or class baseline changed", failures)


def check_removed_explorers(failures: list[str]) -> None:
    for name in ("tcm_formula_explorer", "tcm_external_patch_explorer", "tcm_external_formula_patterns"):
        page = name + ".html"
        check(not (ROOT / page).exists(), f"{page} removed", f"{page} restored unexpectedly", failures)
        for path in ("hub/pharmacy-tools.html", "js/medicine-explorer-config.js",
                     "data/favorite-pages.json", "sw.js", "sitemap.xml", "sitemap-main.xml"):
            check(page not in read_text(ROOT / path), f"{path} omits {page}",
                  f"{path} still references {page}", failures)


def check_retired_cards(cards: dict, manual: dict, failures: list[str]) -> None:
    retired = load_json(ROOT / 'cards.retired.json')
    active_pages = {rel(page_for_image(image)) for card in cards.values() for image in card.get('steps', [])}
    archive = read_text(ROOT / 'retired-cards.html')
    sitemap = read_text(ROOT / 'sitemap.xml')
    all_cards = read_text(ROOT / 'all-cards.html')
    sw = read_text(ROOT / 'sw.js')
    errors = []
    seen = set()
    for item in retired:
        page = item['page']
        if page in seen or page in active_pages or page in sitemap or page in all_cards:
            errors.append(page + ': retired URL is duplicated or still in active indexes')
        seen.add(page)
        path = ROOT / page
        content = read_text(path) if path.exists() else ''
        if not content or 'noindex, follow' not in content or 'historical-image' not in content or '已退出主要目錄' not in content:
            errors.append(page + ': missing retirement notice or historical content')
        if page not in archive or page not in sw or not (ROOT / item['image']).exists():
            errors.append(page + ': missing ledger, cache route or historical image')
        for replacement in item.get('replacements') or []:
            if replacement['page'] not in active_pages or replacement['page'] not in content:
                errors.append(page + ': broken replacement URL')
    check(not errors, 'retired URLs stay reachable with notices, replacements and noindex', str(errors), failures)
    check('retired-cards.html' in read_text(ROOT / 'public.html') and 'archive-search' in archive,
          'retirement log is discoverable and searchable', 'retirement log is missing its entry or search', failures)


class TopicLinks(HTMLParser):
    """Read links in their actual navigation region, ignoring inline scripts and styles."""
    def __init__(self, source):
        super().__init__(convert_charrefs=True)
        self.region = None
        self.href = None
        self.links = defaultdict(list)
        self.feed(source)

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag in ("nav", "p"):
            self.region = attrs.get("class")
        if tag == "a":
            self.href = attrs.get("href", "")
            self.label = []

    def handle_data(self, data):
        if self.href is not None:
            self.label.append(data)

    def handle_endtag(self, tag):
        if tag == "a" and self.href is not None:
            self.links[self.region].append((self.href, "".join(self.label).strip()))
            self.href = None
        if tag in ("nav", "p"):
            self.region = None


def check_topic_navigation(cards, manual, failures):
    records = {r["image"]: r for r in load_json(ROOT / "data/card_content.json")
               if r.get("matchConfidence") == "high"}
    errors, hubs, seen = [], set(), set()
    favorites = {}
    active = {page_for_image(step) for c in cards.values() if not is_scheduled_hidden(c)
              for step in c.get("steps", [])}
    for sid, card in cards.items():
        if is_scheduled_hidden(card):
            continue
        steps = card.get("steps", [])
        configured = card.get("topic_hub") or {}
        if configured and configured != manual.get(sid, {}).get("topic_hub"):
            errors.append(f"{sid}: inconsistent topic_hub")
        if set(configured.get("next_questions", {})) - {Path(s).stem for s in steps}:
            errors.append(f"{sid}: question source is not in this series")
        keys = card.get("favorite_keys") or [f"{sid}-{i}" for i in range(len(steps))]
        if len(keys) != len(steps):
            errors.append(f"{sid}: wrong number of favorite keys")
            continue
        for key, step in zip(keys, steps):
            if favorites.setdefault(key, step) != step:
                errors.append(f"{sid}: favorite key {key} identifies multiple images")
            path = page_for_image(step)
            if path in seen or not path.is_file():
                continue
            seen.add(path)
            source = read_text(path)
            if f'var cardFavoriteKey = {json.dumps(key)};' not in source:
                errors.append(f"{path.name}: changed favorite identity")
            hub = records.get(step, {}).get("topic_hub") or configured
            if not hub:
                if 'class="next-questions"' in source or 'class="topic-return-nav"' in source:
                    errors.append(f"{path.name}: topic links left after removing configuration")
                continue
            hubs.add(hub["url"])
            links = TopicLinks(source).links
            if links["topic-return-nav"] != [("../" + hub["url"], hub["label"])]:
                errors.append(f"{path.name}: missing or incorrect topic return")
            questions = hub.get("next_questions", {}).get(path.stem, [])
            expected = [("../" + q["target"], q["label"]) for q in questions]
            if links["next-questions"] != expected:
                errors.append(f"{path.name}: question labels, links or order differ")
            for q in questions:
                if ROOT / q["target"] not in active or ROOT / q["target"] == path:
                    errors.append(f"{path.name}: invalid question target {q['target']}")
            if questions:
                if links["more-topic-link"] != [("../" + hub["url"], hub.get("more_label") or hub["label"])]:
                    errors.append(f"{path.name}: missing further topic link")
                if card.get("showFooter") and not sync_footer(ROOT, page=rel(path)):
                    errors.append(f"{path.name}: footer differs from shared source")
    for hub in sorted(hubs):
        page = ROOT / hub
        if not page.is_file():
            errors.append(f"Missing topic page: {hub}")
            continue
        for group in TopicLinks(read_text(page)).links.values():
            for href, _ in group:
                url = urlsplit(href)
                if not url.scheme and not url.netloc and url.path and not (page.parent / url.path).is_file():
                    errors.append(f"{hub}: missing destination {href}")
    check(not errors, "topic returns, question links, destinations and favorite keys",
          "\n".join(errors), failures)


def page_content_keywords(record: dict | None) -> str:
    """Per-page search keywords from a data/card_content.json record, mirroring build.py's card_content_keywords."""
    value = (record or {}).get('keywords')
    items = value if isinstance(value, list) else re.split(r'[、,，]', value or '')
    return '、'.join(word for word in (re.sub(r'\s+', ' ', str(item or '')).strip() for item in items) if word)


def check_wound_regrouping(cards: dict, manual: dict, failures: list[str]) -> None:
    """Protect the pre-reorganization identities, not just key uniqueness."""
    legacy = ['slipped_fall_wound', 'wound_oint', 'scar_remove', 'scar_remove_detail',
              'wound_4_soln', 'oint_choose', 'artficial_vs_paraffin', 'prevent_scar',
              'wound_care', 'wound_cover', 'bruise_be_gone', 'stretch_marks']
    sizes = {'fall_wound': 6, 'wound_dressings': 7, 'scar_care': 3,
             'bruise_care': 1, 'stretch_marks_care': 1}
    expected = {f'img/{name}.webp': f'fall_wound-{i}' for i, name in enumerate(legacy)}
    actual = {}
    errors = []
    records = load_json(ROOT / 'data' / 'card_content.json')
    records_by_stem: dict[str, list[dict]] = defaultdict(list)
    for record in records:
        if isinstance(record, dict):
            records_by_stem[Path(record.get('image', '')).stem].append(record)
    seo = load_json(ROOT / 'seo.json')
    for key, min_size in sizes.items():
        card = cards.get(key, {})
        steps = card.get('steps', [])
        favorites = card.get('favorite_keys', [])
        if card != manual.get(key) or len(steps) < min_size or len(favorites) != len(steps):
            errors.append(key + ': metadata or count mismatch')
            continue
        for image, favorite in zip(steps, favorites):
            actual[image] = favorite
            page = page_for_image(image)
            content = read_text(page) if page.exists() else ''
            if f'var cardFavoriteKey = "{favorite}";' not in content:
                errors.append(image + ': page favorite mismatch')
            matching = records_by_stem.get(Path(image).stem, [])
            if len(matching) != 1 or matching[0].get('image') != image:
                errors.append(image + ': duplicate or mismatched text record')
            page_seo = seo.get(f'cards/{Path(image).stem}.html', {})
            page_keywords = page_content_keywords(matching[0] if matching else None)
            expected_keywords = page_keywords or '、'.join(card['tags'])
            if page_seo.get('keywords') != expected_keywords:
                errors.append(image + ': stale series search tags')
            if page_seo.get('og_image') != 'https://rxaid.tw/' + image:
                errors.append(image + ': stale share image')
    if any(actual.get(image) != favorite for image, favorite in expected.items()):
        errors.append('original fall_wound-0 through fall_wound-11 no longer map to original images')
    expected_total = sum(len(cards.get(key, {}).get('steps', [])) for key in sizes)
    if len(actual) != expected_total or len(set(actual.values())) != expected_total:
        errors.append('wound images or favorite keys are duplicated')
    check(not errors, 'wound series preserve all 12 legacy favorites and synchronized WebP/text/SEO',
          f'wound regrouping errors: {errors}', failures)


def main() -> int:
    global _TEXT_CACHE, _JSON_CACHE
    failures: list[str] = []
    _TEXT_CACHE = {}
    _JSON_CACHE = {}
    try:
        cards, _manual = check_json_files(failures)
        check_retired_cards(cards, _manual, failures)
        check_wound_regrouping(cards, _manual, failures)
        pages = check_card_pages(cards, failures)
        check_home_viewer(failures)
        check_static_card_template(pages, failures)
        check_static_card_text_content(cards, failures)
        check_card_content_fields(failures)
        check_section_faq_duplicates(failures)
        check_analytics_guards(failures)
        check_service_worker(cards, failures)
        check_oral_liquid_explorer(failures)
        check_medicine_shell(failures)
        check_medicine_data_regression(failures)
        check_removed_explorers(failures)
        check_topic_navigation(cards, _manual, failures)
        check_brand_identity(failures)
        for page in ['index.html', 'public.html', 'favorites.html']:
            check(sync_footer(ROOT, page=page), f"{page} footer matches shared source",
                  f"{page} footer differs from templates/site-footer.html", failures)
    finally:
        _TEXT_CACHE = None
        _JSON_CACHE = None

    if failures:
        print("\nSite check failed:")
        for failure in failures:
            print(f"- {failure}")
        return 1

    print("\nSite check passed.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
