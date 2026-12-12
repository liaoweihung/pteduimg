"""Regression tests for check_wound_regrouping when adding cards to wound series."""
import copy
from pathlib import Path
import sys
import unittest
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
import check_site


class WoundRegroupingTests(unittest.TestCase):
    """Ensure wound series allow adding cards while preserving legacy protections."""

    def _run_regrouping(self, cards, manual, seo, records, html_by_stem):
        failures = []
        content_path = check_site.ROOT / "data" / "card_content.json"
        seo_path = check_site.ROOT / "seo.json"

        def fake_load_json(path):
            if path == content_path:
                return records
            if path == seo_path:
                return seo
            raise AssertionError(f"Unexpected load_json path: {path}")

        def fake_page_for_image(image):
            stem = Path(image).stem
            return check_site.ROOT / "cards" / f"{stem}.html"

        with (
            patch.object(check_site, "load_json", side_effect=fake_load_json),
            patch.object(check_site, "page_for_image", side_effect=fake_page_for_image),
            patch.object(Path, "exists", return_value=True),
            patch.object(
                check_site,
                "read_text",
                side_effect=lambda p: html_by_stem[p.stem],
            ),
        ):
            check_site.check_wound_regrouping(cards, manual, failures)
        return failures

    def _base_fixtures(self):
        cards = check_site.load_json(check_site.ROOT / "cards.json")
        manual = check_site.load_json(check_site.ROOT / "cards.manual.json")
        seo = check_site.load_json(check_site.ROOT / "seo.json")
        records = check_site.load_json(check_site.ROOT / "data" / "card_content.json")

        wound_keys = ["fall_wound", "wound_dressings", "scar_care", "bruise_care", "stretch_marks_care"]
        cards_sub = {k: copy.deepcopy(cards[k]) for k in wound_keys}
        manual_sub = {k: copy.deepcopy(manual[k]) for k in wound_keys}
        seo_sub = copy.deepcopy(seo)
        html_by_stem = {}
        for k in wound_keys:
            for img, fav in zip(cards_sub[k]["steps"], cards_sub[k]["favorite_keys"]):
                stem = Path(img).stem
                html_by_stem[stem] = f'<script>var cardFavoriteKey = "{fav}";</script>'
        return cards_sub, manual_sub, seo_sub, records, html_by_stem

    def test_appending_card_to_fall_wound_passes(self):
        cards, manual, seo, records, html_by_stem = self._base_fixtures()
        new_img = "img/wound_extra_test.webp"
        new_fav = "fall_wound-wound_extra_test"
        cards["fall_wound"]["steps"].append(new_img)
        cards["fall_wound"]["favorite_keys"].append(new_fav)
        manual["fall_wound"] = copy.deepcopy(cards["fall_wound"])
        seo["cards/wound_extra_test.html"] = {
            "keywords": "、".join(cards["fall_wound"]["tags"]),
            "og_image": f"https://liaoweihung.github.io/pteduimg/{new_img}",
        }
        records = list(records) + [{"image": new_img}]
        html_by_stem["wound_extra_test"] = f'<script>var cardFavoriteKey = "{new_fav}";</script>'

        failures = self._run_regrouping(cards, manual, seo, records, html_by_stem)
        self.assertEqual(failures, [])

    def test_shrinking_below_minimum_fails(self):
        cards, manual, seo, records, html_by_stem = self._base_fixtures()
        cards["scar_care"]["steps"].pop()
        cards["scar_care"]["favorite_keys"].pop()
        manual["scar_care"] = copy.deepcopy(cards["scar_care"])

        failures = self._run_regrouping(cards, manual, seo, records, html_by_stem)
        self.assertTrue(any("scar_care: metadata or count mismatch" in f for f in failures))

    def test_duplicate_favorite_key_fails(self):
        cards, manual, seo, records, html_by_stem = self._base_fixtures()
        new_img = "img/wound_extra_test.webp"
        dup_fav = cards["fall_wound"]["favorite_keys"][0]
        cards["fall_wound"]["steps"].append(new_img)
        cards["fall_wound"]["favorite_keys"].append(dup_fav)
        manual["fall_wound"] = copy.deepcopy(cards["fall_wound"])
        seo["cards/wound_extra_test.html"] = {
            "keywords": "、".join(cards["fall_wound"]["tags"]),
            "og_image": f"https://liaoweihung.github.io/pteduimg/{new_img}",
        }
        records = list(records) + [{"image": new_img}]
        html_by_stem["wound_extra_test"] = f'<script>var cardFavoriteKey = "{dup_fav}";</script>'

        failures = self._run_regrouping(cards, manual, seo, records, html_by_stem)
        self.assertTrue(any("wound images or favorite keys are duplicated" in f for f in failures))

    def test_legacy_favorite_remapping_fails(self):
        cards, manual, seo, records, html_by_stem = self._base_fixtures()
        cards["fall_wound"]["favorite_keys"][1] = "fall_wound-reassigned"
        manual["fall_wound"] = copy.deepcopy(cards["fall_wound"])
        stem = Path(cards["fall_wound"]["steps"][1]).stem
        html_by_stem[stem] = '<script>var cardFavoriteKey = "fall_wound-reassigned";</script>'

        failures = self._run_regrouping(cards, manual, seo, records, html_by_stem)
        self.assertTrue(any("original fall_wound-0 through fall_wound-11" in f for f in failures))

    def test_stale_seo_keywords_fails(self):
        cards, manual, seo, records, html_by_stem = self._base_fixtures()
        seo["cards/wound_oint.html"]["keywords"] = "outdated"

        failures = self._run_regrouping(cards, manual, seo, records, html_by_stem)
        self.assertTrue(any("img/wound_oint.webp: stale series search tags" in f for f in failures))


if __name__ == "__main__":
    unittest.main()
