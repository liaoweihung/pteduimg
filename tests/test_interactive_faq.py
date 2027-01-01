"""Synthetic content only. Render in memory, without installing a website fixture."""
import copy
import json
from pathlib import Path
import re
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import build
from scripts.card_text_check import text_problems


IMAGE = "img/example.webp"
CARD = {"title": "測試", "steps": [IMAGE]}
CONTENT = {
    "image": IMAGE,
    "title": "測試標題",
    "summary": "測試摘要",
    "sections": [{"heading": "段落", "text": "內文"}],
    "faq": [{"question": "一般問題？", "answer": "一般回答"}],
    "interactiveFaq": [
        {"id": "first", "question": "第一題？", "answer": "A & B < 1"},
        {"id": "second", "question": "第二題？", "answer": "</script><em>範例</em>"},
    ],
}


def render(record):
    seo = build.fallback_seo_for_card("example", CARD, IMAGE, 0)
    return build.render_card_page("example", CARD, IMAGE, 0, seo, record,
                                  cards={"example": CARD}, manual_cards={})


class InteractiveFAQTest(unittest.TestCase):
    def test_opt_in_only(self):
        record = dict(CONTENT, interactiveFaq=[])
        empty = render(record)
        del record["interactiveFaq"]
        self.assertEqual(empty, render(record))
        self.assertNotIn("interactive-faq", empty)
        self.assertNotIn("參考問題", empty)
        self.assertIn("常見問題", empty)
        self.assertEqual([], text_problems(record, empty))

    def test_order_escaping_and_schema(self):
        page = render(CONTENT)
        positions = [page.index(label) for label in ('class="page-nav"', 'class="interactive-faq"',
                     '<article class="card-text-content">', '常見問題', '同系列圖卡')]
        self.assertEqual(positions, sorted(positions))
        self.assertEqual(2, page.count('name="interactive-faq"'))
        self.assertIn("A &amp; B &lt; 1", page)
        self.assertNotIn("</script><em>", page)
        self.assertEqual([], text_problems(CONTENT, page))
        for old, new in [('id="first"', 'id="other"'), ('<summary>第一題？', '<summary>錯題'),
                         ('<p>A &amp;', '<p>C &amp;'), ('id="first"', 'open id="first"')]:
            self.assertTrue(text_problems(CONTENT, page.replace(old, new)))
        scripts = re.findall(r'<script type="application/ld\+json">(.*?)</script>', page, re.S)
        schemas = [json.loads(body) for body in scripts]
        faq, = [s for s in schemas if s.get("@type") == "FAQPage"]
        self.assertEqual([(x["question"], x["answer"]) for x in CONTENT["interactiveFaq"] + CONTENT["faq"]],
                         [(x["name"], x["acceptedAnswer"]["text"]) for x in faq["mainEntity"]])

    def test_interactive_only(self):
        record = dict(CONTENT, faq=[])
        page = render(record)
        self.assertNotIn("常見問題", page)
        self.assertIn("FAQPage", page)
        self.assertEqual([], text_problems(record, page))

    def test_low_risk_ga4_event(self):
        page = render(CONTENT)
        self.assertIn("gtag('event', 'interactive_faq_open'", page)
        self.assertIn("if (opening && !trackedOpen && typeof shouldTrackAnalytics === 'function' && shouldTrackAnalytics())", page)
        gtag_slice = page[page.index("gtag('event', 'interactive_faq_open'"):page.index("gtag('event', 'interactive_faq_open'") + 180]
        self.assertNotIn("row.id", gtag_slice)
        self.assertNotIn("location.hash", gtag_slice)
        self.assertNotIn("question", gtag_slice)

    def test_invalid_data_rejected(self):
        for field, value in [('id', 'first'), ('id', 'qr-modal'), ('id', 'a/b'), ('id', '#x'),
                             ('id', '"><script>'), ('question', ' 一般問題?'), ('question', '第一題'),
                             ('question', ' '), ('answer', None), ('answer', '  '), ('unknown', 'x')]:
            record = copy.deepcopy(CONTENT)
            record["interactiveFaq"][1][field] = value
            with self.subTest(field=field, value=value), self.assertRaisesRegex(ValueError, "interactiveFaq"):
                render(record)
        for bad in [None, {}, "x", [123], [{"id": "a"}]]:
            with self.subTest(bad=bad), self.assertRaisesRegex(ValueError, "interactiveFaq"):
                render(dict(CONTENT, interactiveFaq=bad))


if __name__ == "__main__":
    unittest.main()
