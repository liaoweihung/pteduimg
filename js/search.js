// Shared by both home pages. Keep the original browse view mounted while searching.
(() => {
    const root = document.getElementById('site-search');
    const groups = new Map([
        ['public_education', '衛教資訊'],
        ['pharmacist_general', '用藥教學'],
        ['pharmacist_product', '藥品介紹']
    ]);
    root.innerHTML = `
        <style>
        body.searching :is(#fav-section, .department-filter-section, #related-public-navigation,
            #topic-filter-section, #category-sections, #site-guide-section) { display:none !important }
        #site-search { max-width:900px; margin:20px auto; text-align:left; color:#203b48 }
        .pharmacist-page #site-search { padding:0 16px }
        #site-search h1, #site-search h2 { margin:0 0 10px; font-size:1.08rem }
        #site-search h2 { margin-top:22px }
        #card-search { box-sizing:border-box; width:100%; min-height:48px; border:1px solid #9db6be;
            border-radius:12px; padding:10px 14px; color:#203b48; background:white; font-size:1rem }
        #site-search :focus-visible { outline:3px solid #00757a; outline-offset:2px }
        #site-search button { cursor:pointer; background:white; border:1px solid #b8cbd1; border-radius:20px;
            min-height:42px; padding:6px 12px; color:#18535c; font:inherit; font-size:.95rem }
        #site-search button[aria-pressed=true] { background:#11646b; color:white; border-color:#11646b }
        #site-search [role=group] { display:flex; flex-wrap:wrap; gap:8px }
        #site-search .search-status { display:flex; align-items:center; justify-content:space-between; margin:10px 0 }
        #site-search a { display:block; padding:13px 15px; margin:8px 0; border:1px solid #d6e2e6;
            background:white; border-radius:12px; text-decoration:none; color:#183f50;
            font-weight:650; line-height:1.5; overflow-wrap:anywhere }
        #site-search a:hover { border-color:#11767b; background:#f2fbfb }
        #site-search small { display:block; font-weight:400; color:#536976; margin-top:4px; font-size:.94rem }
        </style>
        <h1><label for="card-search">搜尋全站圖卡</label></h1>
        <input id="card-search" type="search" placeholder="輸入疾病、症狀、藥名或成分" autocomplete="off"
            enterkeyhint="search" aria-controls="search-results">
        <div id="search-results" hidden>
            <div class="search-status"><span role="status"></span><button type="button">清除搜尋</button></div>
            <div role="group" aria-label="搜尋結果分類"></div>
            <div class="search-list"></div>
        </div>`;
    const input = root.querySelector('input');
    const results = root.querySelector('#search-results');
    const status = root.querySelector('[role=status]');
    const filters = root.querySelector('[role=group]');
    const list = root.querySelector('.search-list');
    const normalize = value => String(value || '').normalize('NFKC').toLowerCase();
    let selected = '';
    let index;

    function buildIndex() {
        return Object.values(educationData)
            .filter(item => groups.has(item.category) && !item.hidden &&
                (!item.publish_at || Date.parse(item.publish_at) <= Date.now()))
            .map(item => ({
                category: item.category,
                title: item.title,
                name: normalize(item.title),
                tags: normalize(item.tags?.join(' ')),
                cards: item.steps.map((step, i) => {
                    const path = getCardPagePath(step);
                    const seo = seoData[path] || {};
                    const title = seo.h1 || getStepTitle(item, i);
                    return {
                        path, title,
                        heading: normalize([title, item.texts?.[i], getStepTitle(item, i)].join(' ')),
                        keywords: normalize(seo.keywords),
                        summary: normalize(seo.meta_description)
                    };
                })
            }));
    }

    function search(query) {
        const terms = normalize(query).split(/\s+/).filter(Boolean);
        const hits = [];
        index ??= buildIndex();
        for (const series of index) {
            const candidates = series.cards.map(card => ({ card, score: 0, series }));
            for (const term of terms) {
                // A shared brand tag should not turn every sibling into a product match.
                const scores = series.cards.map(card =>
                    card.heading.includes(term) ? 8 : card.keywords.includes(term) ? 4 :
                    card.summary.includes(term) ? 2 : 0);
                const fallback = series.name.includes(term) ||
                    (!scores.some(Boolean) && series.tags.includes(term));
                candidates.forEach((hit, i) => {
                    if (!scores[i] && !fallback) hit.score = -Infinity;
                    else hit.score += scores[i] || 1;
                });
            }
            hits.push(...candidates.filter(hit => hit.score > 0));
        }
        const seen = new Set();
        const grouped = new Map([...groups.keys()].map(key => [key, []]));
        for (const hit of hits.sort((a, b) => b.score - a.score)) {
            if (seen.has(hit.card.path)) continue;
            seen.add(hit.card.path);
            grouped.get(hit.series.category).push(hit);
        }
        return { grouped, count: seen.size };
    }

    function render() {
        const query = input.value.trim();
        document.body.classList.toggle('searching', !!query);
        results.hidden = !query;
        list.replaceChildren();
        filters.replaceChildren();
        if (!query) return;
        const { grouped, count } = search(query);
        if (!count) {
            status.textContent = Object.keys(educationData).length ? '找不到符合的圖卡，請換個關鍵字。' : '正在載入圖卡…';
            return;
        }
        if (!grouped.get(selected)?.length) selected = '';
        function showGroup(key) {
            selected = key;
            for (const button of filters.children) {
                button.setAttribute('aria-pressed', String(button.dataset.key === key));
            }
            for (const section of list.children) section.hidden = !!key && section.dataset.key !== key;
            status.textContent = key ? groups.get(key) + '共 ' + grouped.get(key).length + ' 張' : '找到 ' + count + ' 張圖卡';
        }
        for (const [key, label] of [['', '全部'], ...groups]) {
            const matches = grouped.get(key);
            if (matches && !matches.length) continue;
            const button = document.createElement('button');
            button.type = 'button';
            button.dataset.key = key;
            button.textContent = label + ' ' + (matches?.length ?? count);
            button.onclick = () => showGroup(key);
            filters.append(button);
            if (!key) continue;
            const section = document.createElement('section');
            section.dataset.key = key;
            const heading = document.createElement('h2');
            heading.textContent = label + '（' + matches.length + '）';
            section.append(heading);
            for (const { card, series } of matches) {
                const link = document.createElement('a');
                link.href = card.path;
                link.textContent = card.title;
                if (card.title !== series.title) {
                    const caption = document.createElement('small');
                    caption.textContent = series.title;
                    link.append(caption);
                }
                section.append(link);
            }
            list.append(section);
        }
        showGroup(selected);
    }

    function update() {
        selected = '';
        const url = new URL(location.href);
        const query = input.value.trim();
        if (query) url.searchParams.set('q', query);
        else url.searchParams.delete('q');
        history.replaceState(history.state, '', url);
        render();
    }
    input.value = new URLSearchParams(location.search).get('q') || '';
    input.addEventListener('input', update);
    root.querySelector('button').onclick = () => {
        input.value = '';
        update();
        input.focus();
    };
    window.siteSearch = { refresh() { index = null; render(); } };
    render();
})();
