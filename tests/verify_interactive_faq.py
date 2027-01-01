"""Opt-in Chrome test with Playwright: python -B tests/verify_interactive_faq.py."""
from pathlib import Path
import tempfile

from playwright.sync_api import sync_playwright
from test_interactive_faq import CONTENT, render


def verify(page, url, js):
    rows = page.locator(".interactive-faq details")
    opened = page.locator(".interactive-faq details[open]")
    for width in (320, 390, 1024):
        page.set_viewport_size({"width": width, "height": 640})
        page.goto(url)
        assert opened.count() == 0
        page.locator("#second summary").press("Enter")
        assert opened.get_attribute("id") == "second"
        assert rows.first.get_attribute("id") == "first"
        if not js:
            continue
        assert page.url.endswith("#second")
        page.reload()
        assert rows.first.get_attribute("id") == "second" and opened.count() == 1
        page.wait_for_function("window.scrollY === 0")
        page.locator("#second summary").click()
        assert "#" not in page.url and opened.count() == 0
        for key in ("first", "second", "unknown", ""):
            page.goto(url + "#" + key)
            if key in ("first", "second"):
                page.wait_for_function("id => document.querySelector('.interactive-faq details').id === id", arg=key)
                assert opened.get_attribute("id") == key
            else:
                page.wait_for_function("!document.querySelector('.interactive-faq details[open]')")
                assert rows.first.get_attribute("id") == "first"


def main():
    with tempfile.TemporaryDirectory() as temp, sync_playwright() as pw:
        path = Path(temp) / "example.html"
        path.write_text(render(CONTENT), encoding="utf-8")
        browser = pw.chromium.launch(channel="chrome", headless=True)
        errors = []
        for js in (True, False):
            page = browser.new_page(java_script_enabled=js)
            page.set_default_timeout(5000)
            page.on("pageerror", lambda error: errors.append(str(error)))
            verify(page, path.as_uri(), js)
            page.close()
        browser.close()
        assert not errors, errors
        print("PASS interactive FAQ: keyboard, anchors, reload, hash changes, fallback and no JS")


if __name__ == "__main__":
    main()
