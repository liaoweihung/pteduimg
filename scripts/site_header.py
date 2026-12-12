"""Shared static top navigation for card pages and standalone content pages."""
import html
# Keep the existing shared class so all topic-linked pages retain their CSS.
TOPIC_ACTIONS = 'top-actions acne-topic-actions'


def render_header(return_navigation, tools='', css_class=TOPIC_ACTIONS):
    content = f'    <div class="{html.escape(css_class, quote=True)}">\n      {return_navigation}\n'
    return content + (tools + '\n' if tools else '') + '    </div>'


HEADER_STYLES = """    .top-actions {
      position:sticky;
      top:0;
      z-index:10;
      display:flex;
      min-height:48px;
      justify-content:space-between;
      align-items:center;
      gap:8px;
      padding:7px 8px;
      background:rgba(255,255,255,.72);
      border-bottom:1px solid rgba(229,231,235,.55);
      backdrop-filter:blur(8px);
    }
    .action-cluster {
      display:flex;
      gap:6px;
      overflow-x:auto;
    }
    .pill {
      pointer-events:auto;
      display:inline-flex;
      align-items:center;
      min-height:34px;
      border:1px solid rgba(255,255,255,.42);
      border-radius:8px;
      background:rgba(255,255,255,.48);
      color:rgba(38,50,56,.76);
      text-decoration:none;
      font-size:.9rem;
      font-weight:700;
      padding:6px 10px;
      box-shadow:0 1px 5px rgba(15,23,42,.06);
      cursor:pointer;
      white-space:nowrap;
    }
    .pill:hover,
    .pill:focus-visible {
      background:rgba(255,255,255,.82);
      color:var(--ink);
    }
    .pill.active {
      background:rgba(0,123,131,.62);
      border-color:rgba(0,123,131,.2);
      color:#fff;
    }
    .icon-pill {
      justify-content:center;
      width:34px;
      min-width:34px;
      padding:0;
      font-size:1.15rem;
      line-height:1;
    }
"""
RETURN_STYLES = """
    .acne-topic-actions { flex-wrap:wrap; }
    .acne-topic-actions .action-cluster { flex:none; margin-left:auto; }
    .topic-return-nav { display:flex; gap:6px; max-width:100%; }
    .topic-return-nav .pill { min-height:44px; padding:8px; line-height:1.4; }
    .topic-return-nav a { white-space:normal; color:#00676e; }
    .topic-return-nav .pill:focus-visible { outline:2px solid var(--brand); outline-offset:2px; }
"""
