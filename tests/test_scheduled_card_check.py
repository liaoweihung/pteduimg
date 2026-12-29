"""Scheduled cards may lack pages only until publish_at (CR-2026-022, CR-2026-245)."""
import datetime as dt
import json
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
import check_site

NOW = dt.datetime(2026, 12, 29, 4, 0, tzinfo=dt.timezone.utc)  # 12:00 in Taiwan
FUTURE = "2026-12-29T12:01:00+08:00"
DUE = "2026-12-29T12:00:00+08:00"


class ScheduledCardCheckTests(unittest.TestCase):
    def failures(self, cards, pages=()):
        """Run both page checks on a site with one high-confidence text record per image."""
        images = {image for card in cards.values() for image in card["steps"]}
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            for name in ("cards", "img", "data"):
                (root / name).mkdir()
            for image in images:
                (root / image).touch()
            for name in pages:
                (root / f"cards/{name}.html").write_text("<h1>incomplete</h1>", encoding="utf-8")
            records = [{"image": image, "matchConfidence": "high", "title": "T"} for image in sorted(images)]
            (root / "data/card_content.json").write_text(json.dumps(records), encoding="utf-8")
            (root / "cards.retired.json").write_text("[]", encoding="utf-8")
            page_failures, text_failures = [], []
            with patch.object(check_site, "ROOT", root), patch("builtins.print"):
                listed = check_site.check_card_pages(cards, page_failures, NOW)
                check_site.check_static_card_text_content(cards, text_failures, NOW)
        return page_failures, text_failures, listed

    @staticmethod
    def card(**fields):
        return {"steps": ["img/a.webp"], **fields}

    def assert_missing_page_reported(self, cards):
        page_failures, text_failures, _ = self.failures(cards)
        self.assertIn("cards/a.html", str(page_failures))
        self.assertIn("missing page for img/a.webp", str(text_failures))

    def test_not_yet_due_card_may_lack_its_page(self):
        page_failures, text_failures, listed = self.failures({"s": self.card(hidden=True, publish_at=FUTURE)})
        self.assertEqual((page_failures, text_failures, listed), ([], [], []))

    def test_due_card_without_page_fails(self):
        for publish_at in (DUE, "2026-12-29T12:00:00", "2026-12-01T00:00:00Z"):
            with self.subTest(publish_at=publish_at):
                self.assert_missing_page_reported({"s": self.card(hidden=True, publish_at=publish_at)})

    def test_unreadable_publish_time_fails(self):
        self.assert_missing_page_reported({"s": self.card(hidden=True, publish_at="soon")})

    def test_ordinary_missing_page_fails(self):
        for fields in ({}, {"hidden": True}, {"hidden": False, "publish_at": FUTURE}):
            with self.subTest(fields=fields):
                self.assert_missing_page_reported({"s": self.card(**fields)})

    def test_image_also_in_visible_series_still_needs_its_page(self):
        self.assert_missing_page_reported({"later": self.card(hidden=True, publish_at=FUTURE), "now": self.card()})

    def test_existing_ordinary_page_still_gets_text_checks(self):
        page_failures, text_failures, _ = self.failures({"s": self.card()}, pages=("a",))
        self.assertEqual(page_failures, [])
        self.assertIn("cards/a.html", str(text_failures))


if __name__ == "__main__":
    unittest.main(verbosity=2)
