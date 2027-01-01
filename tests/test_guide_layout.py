"""Opt-in "layout": "guide". Synthetic content only; renders in memory."""
import copy
import json
import re
import unittest

from test_interactive_faq import CONTENT, render
from scripts.card_text_check import text_problems

GUIDE = {
    "image": CONTENT["image"], "title": "測試標題", "summary": "測試摘要", "layout": "guide",
    "updatedAt": "2027-01-01", "sourceCheckedAt": "2026-12-31", "revisionCredit": "測試修訂",
    "article": {"highlights": {"heading": "重點", "items": ["**甲**　A & B", "乙"]}},
    "sections": [
        {"heading": "認識", "anchors": ["old-link"], "blocks": ["內文"]},
        {"heading": "一覽", "table": {"headers": ["情況", "原則"], "rows": [["左", "右"]]}},
        {"heading": "警訊", "tone": "notice", "text": "請就醫"},
    ],
    "interactiveFaq": CONTENT["interactiveFaq"],
    "references": [{"title": "來源", "url": "https://example.com/"}],
}


class GuideLayoutTest(unittest.TestCase):
    def test_order_and_only_questions_fold(self):
        page = render(GUIDE)
        labels = ["<h1>", "內容更新：2027-01-01", 'class="guide-highlights"', "<h2>認識</h2>", 'class="card-summary"',
                  "<h2>一覽</h2>", 'class="guide-notice"', "其他常見問題", "審閱資訊與參考資料", "同系列圖卡"]
        body = page[page.index("<body>"):]
        positions = [body.index(label) for label in labels]
        self.assertEqual(positions, sorted(positions))
        self.assertNotIn("參考問題", body)
        self.assertNotIn("card-text-details\"", body)
        self.assertEqual(len(GUIDE["interactiveFaq"]), body.count("<details"))
        self.assertIn('id="old-link"', body)
        self.assertEqual([], text_problems(GUIDE, page))

    def test_schema_matches_visible_questions(self):
        page = render(GUIDE)
        schemas = [json.loads(s) for s in re.findall(r'<script type="application/ld\+json">(.*?)</script>', page, re.S)]
        faq, = [s for s in schemas if s.get("@type") == "FAQPage"]
        self.assertEqual([(x["question"], x["answer"]) for x in GUIDE["interactiveFaq"]],
                         [(x["name"], x["acceptedAnswer"]["text"]) for x in faq["mainEntity"]])

    def test_check_reports_lost_or_changed_text(self):
        page = render(GUIDE)
        for old, new in [("請就醫", ""), ("乙</li>", "丙</li>"), (' class="guide-notice"', ""), ('id="old-link"', 'id="x"'),
                         ("<td>右</td>", "<td></td>"), ("測試摘要</p>", "</p>"), ("本次修訂：測試修訂", "")]:
            with self.subTest(old=old):
                self.assertIn(old, page)
                self.assertTrue(text_problems(GUIDE, page.replace(old, new)))

    def test_other_pages_get_nothing_from_the_guide(self):
        page = render(CONTENT)
        self.assertNotIn("guide-", page)
        self.assertIn("heading.after(selected)", page)
        self.assertNotIn("heading.after(selected)", render(GUIDE))

    def test_invalid_data_rejected(self):
        def change(**fields):
            return {**copy.deepcopy(GUIDE), **fields}
        bad = [change(layout="other"), change(layout=None), change(faq=[{"question": "問？", "answer": "答"}]),
               change(article={"intro": ["x"]}), change(article={"highlights": {"heading": "x", "items": []}}), change(sections=[])]
        for section in ({"tone": "red"}, {"anchors": ["first"]}, {"anchors": ["qr-modal"]}, {"anchors": ["a", "a"]}, {"anchors": "abc"}):
            bad.append(change(sections=[{"heading": "段", "text": "文", **section}]))
        bad.append({**CONTENT, "sections": [{"heading": "段", "text": "文", "tone": "notice"}]})
        for record in bad:
            with self.subTest(record=record), self.assertRaisesRegex(ValueError, "layout"):
                render(record)


if __name__ == "__main__":
    unittest.main()
