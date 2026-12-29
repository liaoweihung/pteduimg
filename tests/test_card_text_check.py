"""Synthetic pages only: every kind of lost or moved text must be reported."""
import copy
import re
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import build
from scripts.card_text_check import text_problems

RECORD = {
    "summary": "模擬摘要，劑量 <3 mL/min 與 A & B。",
    "sections": [
        {"heading": "只有文字", "text": "先看[模擬連結](../cards/sample.html)，再問藥師。"},
        {"heading": "只有條列", "blocks": ["前言 **重點**。", {"items": ["項目一", "項目二"]},
                                         {"ordered": True, "items": ["步驟一", "步驟二"]}]},
        {"heading": "表格", "table": {"headers": ["藥名", "次數"], "rows": [["甲藥", "一天一次"], ["乙藥", "一天兩次"]]}},
        {"heading": "文字在後", "text": "最後一句。", "textAfterBlocks": True, "emphasize": True,
         "blocks": [{"table": {"headers": ["欄"], "rows": [["格"]]}}]},
    ],
    "faq": [{"question": "模擬問題？", "answer": "模擬回答。"}],
    "references": [{"title": "模擬來源", "url": "https://example.org/a"}],
    "sourceCheckedAt": "2026-01-01",
}


def render(record):
    return "<html><body>" + build.render_card_text_content(record, "標題", "分類", 1, 1) + "</body></html>"


class CardTextCheckTests(unittest.TestCase):
    def setUp(self):
        self.page = render(RECORD)

    def broken(self, old, new=""):
        self.assertEqual(self.page.count(old), 1, old)
        self.assertTrue(text_problems(RECORD, self.page.replace(old, new)), old)

    def test_complete_page_passes(self):
        self.assertEqual(text_problems(RECORD, self.page), [])

    def test_missing_text_is_reported(self):
        for old in ("，再問藥師", "<li>項目二</li>", "<li>步驟一</li>", "<td>一天兩次</td>", "<th>次數</th>",
                    "模擬連結", "前言 ", "最後一句。", "模擬回答。", "模擬來源", "劑量 &lt;3 mL/min 與", "<h2>表格</h2>"):
            with self.subTest(old):
                self.broken(old)

    def test_changed_mark_up_is_reported(self):
        for old, new in (("../cards/sample.html", "../cards/other.html"), ("<strong>重點</strong>", "重點"),
                         ("<li>項目二</li>", "<!--<li>項目二</li>-->"), ("<li>項目二</li>", "<li hidden>項目二</li>"),
                         ("模擬回答。", "模擬回答"), ("模擬回答。", "模擬回答。多出的字")):
            with self.subTest(old=old, new=new):
                self.broken(old, new)

    def test_reordered_content_is_reported(self):
        for first, second in (("<li>項目一</li>", "<li>項目二</li>"), ("<td>甲藥</td>", "<td>一天一次</td>")):
            with self.subTest(first):
                self.broken(first + second, second + first)
        sections = re.findall(r" *<section>.*?</section>", self.page, re.S)
        self.broken(sections[0] + "\n" + sections[1], sections[1] + "\n" + sections[0])

    def test_text_elsewhere_on_the_page_does_not_count(self):
        page = self.page.replace("<li>項目二</li>", "").replace("</body>", "<ul><li>項目二</li></ul></body>")
        self.assertTrue(text_problems(RECORD, page))

    def test_missing_or_duplicate_text_area_is_reported(self):
        self.assertTrue(text_problems(RECORD, "<html><body></body></html>"))
        self.assertTrue(text_problems(RECORD, self.page + self.page))

    def test_data_the_renderer_silently_drops_is_reported(self):
        def no_heading(record): record["sections"][1]["heading"] = ""
        def empty_section(record): record["sections"][0]["text"] = ""
        def unknown_field(record): record["sections"][0]["note"] = "不會顯示"
        def no_summary(record): record["summary"] = ""
        def no_sections(record): record["sections"] = []
        for change in (no_heading, empty_section, unknown_field, no_summary, no_sections):
            with self.subTest(change.__name__):
                record = copy.deepcopy(RECORD)
                change(record)
                self.assertTrue(text_problems(record, render(record)))


if __name__ == "__main__":
    unittest.main()
