"""Compare one card page's visible text with its data record: content, order and structure.

Shared by build.py (integration report) and check_project_management.py (text_status).
Stdlib only. The expected content is derived from the data here, not by calling the
renderer in build.py, so text the renderer drops or reorders is reported, not repeated.
"""
import re
from html.parser import HTMLParser

SECTION_FIELDS = {"heading", "text", "blocks", "table", "textAfterBlocks", "emphasize"}
GUIDE_SECTION_FIELDS = SECTION_FIELDS | {"tone", "anchors"}  # "layout": "guide" only
LINK_RE = re.compile(r"\[([^\[\]]+)\]\(([^()\s]+)\)")
BOLD_RE = re.compile(r"\*\*(.+?)\*\*")
INLINE = {"a", "strong"}
VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"}


def _squash(value):
    return re.sub(r"\s+", " ", str(value or "")).strip()


def _wrap(tag, inner, attr=""):
    return [f"<{tag}{attr}>", *inner, f"</{tag}>"]


def _is_link(url):
    if url.startswith(("http://", "https://")):
        return True
    return ":" not in url.split("/", 1)[0] and not url.startswith("//")


def _split(pattern, value, make):
    result, last = [], 0
    for match in pattern.finditer(value):
        inner = make(match)
        if inner is not None:
            result += ["=" + value[last:match.start()], *inner]
            last = match.end()
    return result + ["=" + value[last:]]


def _linked(value):
    return _split(LINK_RE, value, lambda m: _wrap("a", ["=" + m[1]], f" href={m[2]}") if _is_link(m[2]) else None)


def _bold(value):
    return _split(BOLD_RE, str(value or ""), lambda m: _wrap("strong", ["=" + m[1]]))


def _cell_tokens(cell):
    # Split only table text, including text inside bold runs. Keep every break.
    for token in _bold(cell):
        if not token.startswith("="):
            yield token
            continue
        for i, part in enumerate(re.split(r"<br */?>", token[1:], flags=re.IGNORECASE)):
            if i:
                yield "<br>"
            yield "=" + part


def _table(table):
    rows = lambda tag, cells: _wrap("tr", [t for cell in cells for t in _wrap(tag, _cell_tokens(cell))])
    inner = _wrap("thead", rows("th", table["headers"])) if table.get("headers") else []
    if table.get("rows"):
        inner += _wrap("tbody", [t for row in table["rows"] for t in rows("td", row)])
    return _wrap("div", _wrap("table", inner), " class=table-wrap")


def _blocks(blocks):
    result = []
    for block in blocks or []:
        if isinstance(block, str):
            result += _wrap("p", _bold(block))
        elif block.get("table"):
            result += _table(block["table"])
        else:
            result += _wrap("ol" if block.get("ordered") else "ul",
                            [t for item in block["items"] for t in _wrap("li", _bold(item))])
    return result


def _expected(record, problems):
    """Return the token list the page must show; record data the page could never show."""
    if not _squash(record.get("summary")):
        problems.append("資料缺少摘要")
    if not record.get("sections"):
        problems.append("資料缺少段落")
    article = record.get("article") or {}
    guide = record.get("layout") == "guide"
    result = []
    questions = []
    items = record.get("interactiveFaq")
    if items:
        questions += _wrap("h2", ["=其他常見問題" if guide else "=參考問題"])
        for item in items if isinstance(items, list) else []:
            if not isinstance(item, dict):
                problems.append("參考問題項目格式錯誤")
                continue
            questions += _wrap("details",
                            _wrap("summary", ["=" + _squash(item.get("question"))]) +
                            _wrap("p", ["=" + _squash(item.get("answer"))]),
                            f' id={item.get("id")} name=interactive-faq')
    summary = _wrap("p", ["=" + str(record.get("summary") or "")], " class=card-summary")
    if guide:
        highlights = article.get("highlights")
        if highlights:
            result += _wrap("section", _wrap("h2", ["=" + highlights["heading"]]) + _blocks([{"items": highlights["items"]}]),
                            " class=guide-highlights")
        problems += [f"使用指南版面不支援 {name}" for name in ("intro", "reminder") if article.get(name)]
        if record.get("faq"):
            problems.append("使用指南版面不支援 faq")
    else:
        result += questions + summary + _blocks(article.get("intro"))
    for number, section in enumerate(record.get("sections") or [], 1):
        if not isinstance(section, dict):
            problems.append(f"第 {number} 段格式錯誤")
            continue
        heading, text = _squash(section.get("heading")), _squash(section.get("text"))
        if not heading:
            problems.append(f"第 {number} 段缺少標題")
        if not (text or section.get("blocks") or section.get("table")):
            problems.append(f"第 {number} 段沒有內容")
        unknown = set(section) - (GUIDE_SECTION_FIELDS if guide else SECTION_FIELDS)
        if unknown:
            problems.append(f"第 {number} 段有未支援的欄位：{'、'.join(sorted(unknown))}")
        paragraph = []
        if text:
            paragraph = _wrap("p", _wrap("strong", _linked(text)) if section.get("emphasize") else _linked(text))
        extra = (_table(section["table"]) if section.get("table") else []) + _blocks(section.get("blocks"))
        body = extra + paragraph if section.get("textAfterBlocks") else paragraph + extra
        if guide:
            body = (summary if number == 1 else []) + body
            anchors = [t for a in section.get("anchors") or [] for t in _wrap("span", [], f" class=guide-anchor id={a}")]
            result += _wrap("section", anchors + _wrap("h2", ["=" + heading]) + body,
                            " class=guide-notice" if section.get("tone") == "notice" else "")
            continue
        result += _wrap("section", _wrap("h2", ["=" + heading]) + body)
    if guide and questions:
        result += _wrap("section", questions, " class=interactive-faq")
    if record.get("faq"):
        result += _wrap("section", _wrap("h2", ["=常見問題"]) + [
            t for item in record["faq"]
            for t in _wrap("h3", ["=" + item["question"]]) + _wrap("p", ["=" + item["answer"]])])
    if article.get("reminder"):
        result += _wrap("section", _wrap("h2", ["=藥師提醒"]) + _blocks(article["reminder"]))
    references = []
    for item in record.get("references") or []:
        title, url = _squash(item.get("title")), str(item.get("url") or "")
        if title and url.startswith("https://"):
            references += _wrap("li", _wrap("a", ["=" + title], f" href={url}"))
        # An entry without an https URL is not shown; reference_status reports it as partial.
    if guide:
        fields = [("資料查核", "sourceCheckedAt")]
        if record.get("showEditorialDetails") is not False:
            fields += [("作者", "author"), ("本次修訂", "revisionCredit"), ("審閱狀態", "reviewStatus")]
        notes = " ｜ ".join(f"{label}：{_squash(record[field])}" for label, field in fields if _squash(record.get(field)))
        result += _wrap("section", _wrap("h2", ["=審閱資訊與參考資料"]) + (_wrap("p", ["=" + notes]) if notes else [])
                        + (_wrap("ul", references) if references else []), " class=card-references")
    elif references:
        checked = _squash(record.get("sourceCheckedAt"))
        label = ("參考資料" if article else "資料來源") + (f"（資料查核：{checked}）" if checked else "")
        result += _wrap("section", _wrap("h2", ["=" + label]) + _wrap("ul", references), " class=card-references")
    return result


class _Body(HTMLParser):
    """Collect interactive questions and the article body in document order."""

    def __init__(self, source):
        super().__init__(convert_charrefs=True)
        self.path, self.tokens = [], []
        self.articles = self.bodies = self.panels = 0
        self.feed(source)
        self.close()

    def _inside(self):
        return "#body" in self.path or "#panel" in self.path

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        classes = (attrs.get("class") or "").split()
        mark = tag
        if self._inside():
            kept = {k: v for k, v in attrs.items() if not (tag == "a" and k in {"target", "rel"})}
            self.tokens.append(f"<{tag}{''.join(f' {k}={v}' for k, v in sorted(kept.items()))}>")
        elif tag == "section" and "interactive-faq" in classes:
            self.panels += 1
            mark = "#panel"
        elif tag == "article" and "card-text-content" in classes:
            self.articles += 1
            mark = "#article"
        elif tag == "details" and "card-text-details" in classes and "#article" in self.path:
            mark = "#details"
        elif tag == "div" and "card-text-body" in classes and ("#details" in self.path or "guide-body" in classes):
            self.bodies += 1
            mark = "#body"
        if tag not in VOID:
            self.path.append(mark)

    def handle_endtag(self, tag):
        if tag in VOID or not self.path:
            return
        names = {"#article": "article", "#details": "details", "#body": "div", "#panel": "section"}
        if names.get(self.path[-1], self.path[-1]) != tag:
            if self._inside():
                self.tokens.append(f"</{tag}>")
            return
        self.path.pop()
        if self._inside():
            self.tokens.append(f"</{tag}>")

    def handle_data(self, data):
        if self._inside():
            self.tokens.append("=" + data)


def _tidy(tokens):
    """Join split text and ignore only the whitespace a browser ignores."""
    joined = []
    for token in tokens:
        if token.startswith("=") and joined and joined[-1].startswith("="):
            joined[-1] += token[1:]
        else:
            joined.append(token)
    inline = lambda token: re.match(r"</?(\w+)", token)[1] in INLINE
    result = []
    for index, token in enumerate(joined):
        if token.startswith("="):
            value = re.sub(r"\s+", " ", token[1:])
            if index == 0 or not inline(joined[index - 1]):
                value = value.lstrip()
            if index == len(joined) - 1 or not inline(joined[index + 1]):
                value = value.rstrip()
            if not value:
                continue
            token = "=" + value
        result.append(token)
    return result


def _describe(token):
    if token is None:
        return "（沒有內容）"
    value = token[1:] if token.startswith("=") else token
    return value if len(value) <= 60 else value[:60] + "…"


def text_problems(record, page_html):
    """Return every reason the page text is incomplete; an empty list means it matches."""
    problems = []
    expected = _tidy(_expected(record, problems))
    page = _Body(page_html)
    # Guide pages keep the questions inside the article body, where the token check covers them.
    if page.panels != int(bool(record.get("interactiveFaq")) and record.get("layout") != "guide"):
        problems.append("參考問題區塊數量與資料不符")
    if page.articles != 1 or page.bodies != 1:
        return problems + ["網頁沒有唯一的文字版區塊"]
    actual = _tidy(page.tokens)
    if actual != expected:
        at = next((i for i, (a, b) in enumerate(zip(expected, actual)) if a != b), min(len(expected), len(actual)))
        headings = [expected[i + 1][1:] for i in range(min(at, len(expected) - 1)) if expected[i] == "<h2>"]
        want = expected[at] if at < len(expected) else None
        got = actual[at] if at < len(actual) else None
        if want and got and want.startswith("=") and got.startswith("="):
            same = next((i for i, (a, b) in enumerate(zip(want, got)) if a != b), min(len(want), len(got)))
            start = max(1, same - 10)
            want, got = "=" + want[start:], "=" + got[start:]
        problems.append(f"「{headings[-1] if headings else '摘要'}」與資料不符：應為「{_describe(want)}」，網頁為「{_describe(got)}」")
    return problems
