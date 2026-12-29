"""Offline release gate. Check the staged site against the same checkout used to package it."""

import argparse
import hashlib
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import sys
from urllib.parse import unquote, urljoin, urlsplit
import xml.etree.ElementTree as ET

from package_pages import expected_files


ROOT = Path(__file__).resolve().parents[1]
SITE = "https://rxaid.tw/"
BACKUPS = ("ped_abx/index.html", "ped_abx/injectables.html", "note/index.html")
# These URLs are served by the Worker, so they have no local image files.
WORKER_ICONS = {"ped_abx/icon.png", "ped_abx/icon_inj.png", "note/img/note_logo.png"}
FORBIDDEN = re.compile(
    r"^(?:docs|scripts|tests|infra|templates|dashboard|output[s]?|config|material-output|\.github)/"
    r"|^(?:admin|manual|tool|css/test)\.html$|^cards\.(?:manual|retired)\.json$"
    r"|^data/(?:card_content|label_links|og-pages)\.json$"
    r"|\.(?:md|py|csv|zip|ya?ml|log|map|toml|ps1)$", re.I
)
REMOVED = re.compile(r"\btcm[-_](?:external[-_](?:patch|formula)|formula[-_]explorer)", re.I)


def check_databases(read, files):
    """Read the same standalone and inline JSON used by the medicine explorers."""
    counts = {}
    for name in sorted(files):
        if name.endswith(("_final.json", "taiwan_inhalers.json")):
            raw = json.loads(read(name))
            count = len(raw["products"])
            if not count or raw.get("product_count", count) != count:
                raise ValueError(f"invalid product count: {name}")
            counts[Path(name).stem] = count
    if len(counts) != 5:
        raise ValueError("expected five standalone medicine databases")

    def inline(filename, marker):
        _, sep, payload = read(filename).partition(marker)
        if not sep:
            raise ValueError(f"missing database: {filename}")
        return json.JSONDecoder().raw_decode(payload.lstrip())[0]

    topical = inline("ingredient-explorer.html", "window.EXPLORER_DATA=")
    patch = inline("web/taiwan_medicinal_patch_database_v2.html", '<script id="patch-data" type="application/json">')
    counts["topical_ingredients"] = len(topical["ingredients"])
    counts["patch_v2"] = len(patch["products"])
    counts["patch"] = len(inline("web/taiwan_medicinal_patch_database.html", "const DATA="))
    counts["ped-dose"] = len(json.loads(read("data/ped-dose.json"))["drugs"])
    counts["growth"] = len(json.loads(read("taiwan_child_growth_data.json"))["data"])
    if not all(counts.values()):
        raise ValueError("empty tool dataset")
    print("Datasets:", counts)


class References(HTMLParser):
    def __init__(self):
        super().__init__()
        self.urls = set()
        self.canonical = None
        self.og_image = None

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        for key in ("src", "href", "poster", "action"):
            if attrs.get(key):
                self.urls.add(attrs[key])
        if tag == "link" and attrs.get("rel") == "canonical":
            self.canonical = attrs.get("href")
        if tag == "meta" and (attrs.get("property") or attrs.get("name")) in (
            "og:image", "twitter:image", "og:url"
        ):
            if attrs.get("property") == "og:image":
                self.og_image = attrs["content"]
            self.urls.add(attrs["content"])


def check(site):
    allowed = expected_files()
    files = set()
    errors = set()
    for path in site.rglob("*"):
        name = path.relative_to(site).as_posix()
        if path.is_symlink() or (hasattr(path, "is_junction") and path.is_junction()):
            raise ValueError(f"link in artifact: {name}")
        if not path.is_dir():
            if not path.is_file() or path.stat().st_nlink != 1:
                raise ValueError(f"not a regular standalone file: {name}")
            files.add(name)
    if files != allowed:
        raise ValueError(f"missing: {sorted(allowed - files)[:20]}, unexpected: {sorted(files - allowed)[:20]}")

    def reference(source, value):
        url = urlsplit(urljoin(SITE + source, value.strip()))
        if url.hostname != "rxaid.tw":
            return
        target = unquote(url.path).lstrip("/")
        if not target or target.endswith("/"):
            target += "index.html"
        if target not in files and target not in WORKER_ICONS:
            errors.add(f"{source} -> missing {target}")

    def read(name):
        return (site / name).read_text(encoding="utf-8-sig")

    def data(name):
        return json.loads(read(name))

    if read("CNAME").strip() != "rxaid.tw":
        errors.add("CNAME does not match production")
    check_databases(read, files)
    seo = data("seo.json")
    images = {step for series in data("cards.json").values()
              if not (series.get("hidden") and series.get("publish_at"))
              for step in series["steps"]}
    pages = {f"cards/{Path(image).stem}.html" for image in images}
    if not pages or pages != set(seo):
        errors.add("cards.json and seo.json disagree")
    for page, record in seo.items():
        if record["canonical"] != SITE + page or record["og_url"] != SITE + page:
            errors.add(f"bad SEO URL: {page}")
        reference("seo.json", record["og_image"])

    for name in sorted(files):
        if FORBIDDEN.search(name) or REMOVED.search(name):
            errors.add(f"forbidden path: {name}")
        raw = (site / name).read_bytes()
        if raw != (ROOT / name).read_bytes():
            errors.add(f"artifact differs from checkout: {name}")
        if not name.endswith((".html", ".js", ".css", ".json")):
            continue
        text = raw.decode("utf-8-sig")
        if REMOVED.search(text):
            errors.add(f"retired database reference: {name}")
        if name.endswith(".html"):
            parser = References()
            parser.feed(text)
            parser.close()
            for value in parser.urls:
                reference(name, value)
            if name in pages and (parser.canonical != SITE + name or parser.og_image != seo[name]["og_image"]):
                errors.add(f"canonical or Open Graph mismatch: {name}")
        if name.endswith((".css", ".html")):
            for value in re.findall(r"""\burl\(\s*['"]?([^'"()\s]+)['"]?\s*\)""", text):
                reference(name, value)
        if name.endswith((".js", ".html")):
            # Script literals resolve against the document, not the script directory.
            for value in re.findall(r"""['"` ]((?:\./)?data/[\w./-]+\.json)\b""", text):
                reference("index.html", value)
        if name.endswith(".json"):
            json.loads(text)

    for filename in ("sitemap.xml", "sitemap-main.xml"):
        locations = [loc.text for loc in ET.parse(site / filename).iterfind(".//{*}loc")]
        if {url for url in locations if url.startswith(SITE + "cards/")} != {SITE + p for p in pages}:
            errors.add(f"active cards differ from {filename}")
        for url in locations:
            if not url.startswith(SITE):
                errors.add(f"wrong host: {filename} -> {url}")
            reference(filename, url)
    if f"Sitemap: {SITE}sitemap-main.xml" not in read("robots.txt"):
        errors.add("robots.txt missing main sitemap")
    for page in data("data/favorite-pages.json")["pages"]:
        reference("favorites.html", page["href"])
    for change in data("data/recent-changes.json"):
        reference("public.html", change["first_image"])
    manifest = data("manifest.json")
    reference("manifest.json", manifest["start_url"])
    for icon in manifest["icons"]:
        reference("manifest.json", icon["src"])

    worker = read("sw.js")

    def inventory(key):
        marker = f"const {key} = "
        if worker.count(marker) != 1:
            raise ValueError(f"sw.js missing or duplicate {key}")
        return json.JSONDecoder().raw_decode(worker.split(marker, 1)[1])[0]

    for key in ("coreUrlsToCache", "urlsToCache"):
        urls = inventory(key)
        if not urls:
            errors.add(f"sw.js empty {key}")
        for url in urls:
            reference("sw.js", url)
    versions = inventory("imageVersions")
    if set(versions) != {"./" + image for image in images}:
        errors.add("sw.js image inventory does not match active images")
    for image in images:
        if hashlib.sha256((site / image).read_bytes()).hexdigest() != versions.get("./" + image):
            errors.add(f"stale sw.js image digest: {image}")
    if not re.search(r"EXTERNAL_PROJECTS\s*=\s*\[\s*'ped_abx',\s*'note'\s*\]", worker):
        errors.add("sw.js missing external project exclusions")
    for page in BACKUPS:
        html = read(page)
        if "rxaid-backup" not in html or "?backup=1" not in html:
            errors.add(f"invalid fallback page: {page}")
    if re.search(r"github\.io|liaoweihung|\.md\b", read("ga4-search-console-secorine-case-study.html"), re.I):
        errors.add("GA4 article links to a private document or legacy host")
    if errors:
        raise ValueError(f"{len(errors)} errors\n" + "\n".join(sorted(errors)[:30]))
    print(f"Pages OK: {len(files)} files, {len(pages)} active cards, {len(images)} image hashes, both sitemaps")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("directory", type=Path)
    try:
        check(parser.parse_args().directory)
    except (OSError, ValueError, KeyError, ET.ParseError) as error:
        sys.exit(f"Pages verification failed: {error}")
