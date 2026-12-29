(function (global, doc) {
    'use strict';

    const STYLE_ID = 'ptedu-unified-top-actions-style';
    const BAR_ID = 'ptedu-unified-top-actions';
    const TOAST_ID = 'ptedu-fav-toast';
    let toastTimer = null;

    function detectBasePath() {
        const path = String(global.location.pathname || '').replace(/^\/+/, '').replace(/^pteduimg\//, '');
        if (path.includes('/')) return '../';
        return './';
    }

    function injectStyles() {
        if (doc.getElementById(STYLE_ID)) return;
        const style = doc.createElement('style');
        style.id = STYLE_ID;
        style.textContent = `
            .ptedu-top-actions {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                z-index: 900;
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
                min-height: 48px;
                padding: 7px 10px;
                background: rgba(255, 255, 255, 0.92);
                border-bottom: 1px solid rgba(226, 232, 240, 0.9);
                backdrop-filter: blur(8px);
                -webkit-backdrop-filter: blur(8px);
                box-sizing: border-box;
            }
            body.has-ptedu-top-actions {
                padding-top: 52px;
            }
            .ptedu-top-pill {
                display: inline-flex;
                align-items: center;
                gap: 5px;
                min-height: 36px;
                padding: 6px 12px;
                border-radius: 10px;
                border: 1px solid #dbe4ea;
                background: #ffffff;
                color: #203b48;
                text-decoration: none;
                font: inherit;
                font-size: 0.9rem;
                font-weight: 700;
                cursor: pointer;
                box-shadow: 0 1px 4px rgba(15, 23, 42, 0.06);
                white-space: nowrap;
                -webkit-tap-highlight-color: transparent;
            }
            .ptedu-top-pill:hover {
                background: #f8fafc;
            }
            .ptedu-top-title {
                flex: 1 1 auto;
                min-width: 0;
                text-align: center;
                font-size: 0.94rem;
                font-weight: 800;
                color: #203b48;
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
            }
            .ptedu-top-star {
                width: 38px;
                min-width: 38px;
                padding: 0;
                justify-content: center;
                font-size: 1.25rem;
                line-height: 1;
            }
            .ptedu-top-spacer {
                flex: 0 0 38px;
            }
            .ptedu-top-star.active {
                background: #fff1f2;
                border-color: #fda4af;
                color: #e11d48;
            }
            .ptedu-fav-toast {
                position: fixed;
                left: 50%;
                bottom: 24px;
                transform: translateX(-50%) translateY(14px);
                background: rgba(15, 23, 42, 0.92);
                color: #ffffff;
                padding: 9px 16px;
                border-radius: 999px;
                font-size: 0.9rem;
                font-weight: 700;
                opacity: 0;
                pointer-events: none;
                transition: opacity 0.2s ease, transform 0.2s ease;
                z-index: 20000;
                white-space: nowrap;
                box-shadow: 0 8px 24px rgba(15, 23, 42, 0.22);
            }
            .ptedu-fav-toast.show {
                opacity: 1;
                transform: translateX(-50%) translateY(0);
            }
            /* Medicine explorer pages: keep fixed pills from overlapping the sticky bar */
            body.has-ptedu-top-actions .me-return,
            body.has-ptedu-top-actions .me-db-pill,
            body.has-ptedu-top-actions .inhaler-back,
            body.has-ptedu-top-actions .inhaler-db {
                top: 58px !important;
            }
            body.has-ptedu-top-actions .me-db-menu {
                top: 102px !important;
            }
            body.has-ptedu-top-actions .inhaler-db-menu {
                top: 112px !important;
            }
            body.has-ptedu-top-actions .inhaler-shell {
                padding-top: 120px;
            }
        `;
        doc.head.appendChild(style);
    }

    function showToast(message) {
        let toast = doc.getElementById(TOAST_ID);
        if (!toast) {
            toast = doc.createElement('div');
            toast.id = TOAST_ID;
            toast.className = 'ptedu-fav-toast';
            toast.setAttribute('role', 'status');
            toast.setAttribute('aria-live', 'polite');
            doc.body.appendChild(toast);
        }
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('show'), 1800);
    }

    function normalizePathName(pathname) {
        return String(pathname || '')
            .replace(/^\/+/, '')
            .replace(/^pteduimg\//, '')
            .toLowerCase();
    }

    function findCurrentPage(pages) {
        const currentPath = normalizePathName(global.location.pathname);
        const currentFile = currentPath.split('/').pop() || '';
        return pages.find(page =>
            Array.isArray(page.matchPaths) &&
            page.matchPaths.some(mp => {
                const target = String(mp).toLowerCase();
                return currentPath === target || currentPath.endsWith('/' + target) || currentFile === target;
            })
        );
    }

    function getBackLink(page, basePath) {
        try {
            if (doc.referrer) {
                const ref = new URL(doc.referrer);
                if (ref.origin === global.location.origin) {
                    const p = normalizePathName(ref.pathname);
                    if (p.endsWith('favorites.html')) return { href: `${basePath}favorites.html`, label: '‹ 回到⭐ 常用' };
                    if (p.endsWith('hub/pharmacy-tools.html') && page.type !== 'explorer') return { href: `${basePath}hub/pharmacy-tools.html`, label: '‹ 返回工具' };
                    if (p === '' || p.endsWith('index.html')) return { href: `${basePath}index.html`, label: '‹ 回藥師衛教' };
                    if (p.endsWith('public.html')) return { href: `${basePath}public.html`, label: '‹ 回民眾衛教' };
                    if (p.endsWith('calc.html')) return { href: `${basePath}calc.html`, label: '‹ 回醫藥計算器' };
                    if (p.includes('topics/')) return { href: doc.referrer, label: '‹ 回主題頁' };
                }
            }
        } catch (err) {}
        // 查詢工具頁本身已有「返回工具」，不是從常用等頁面進來時不另放返回鈕。
        if (page.type === 'explorer') return null;
        return { href: `${basePath}calc.html`, label: '‹ 醫藥計算器' };
    }

    function mountTopActionBar(page, basePath) {
        if (doc.getElementById(BAR_ID)) return;

        const bar = doc.createElement('div');
        bar.id = BAR_ID;
        bar.className = 'ptedu-top-actions';

        const backInfo = getBackLink(page, basePath);
        const backLink = doc.createElement(backInfo ? 'a' : 'span');
        if (backInfo) {
            backLink.className = 'ptedu-top-pill';
            backLink.href = backInfo.href;
            backLink.textContent = backInfo.label;
        } else {
            // 保留與星號同寬的空位，讓標題維持置中。
            backLink.className = 'ptedu-top-spacer';
            backLink.setAttribute('aria-hidden', 'true');
        }

        const titleEl = doc.createElement('div');
        titleEl.className = 'ptedu-top-title';
        titleEl.textContent = page.title;

        const starBtn = doc.createElement('button');
        starBtn.type = 'button';
        starBtn.className = 'ptedu-top-pill ptedu-top-star';

        function syncStar() {
            const on = global.PteduFavorites.isFavorite(page.key);
            starBtn.classList.toggle('active', on);
            starBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
            starBtn.setAttribute('aria-label', on ? `從常用移除「${page.title}」` : `將「${page.title}」加入常用`);
            starBtn.textContent = on ? '★' : '☆';
        }
        syncStar();

        starBtn.addEventListener('click', () => {
            const res = global.PteduFavorites.toggleFavorite(page.key);
            syncStar();
            if (!res.ok) {
                showToast('儲存空間不足，未能儲存');
                return;
            }
            if (typeof global.shouldTrackAnalytics === 'function' && global.shouldTrackAnalytics() && typeof global.gtag === 'function') {
                global.gtag('event', 'favorites_toggle', {
                    action: res.added ? 'add' : 'remove',
                    item_type: page.type || 'calc',
                    surface: 'top_bar',
                    item_key: page.key
                });
            }
            showToast(res.added ? '已加入⭐ 常用' : '已從⭐ 常用移除');
        });

        bar.appendChild(backLink);
        bar.appendChild(titleEl);
        bar.appendChild(starBtn);

        doc.body.classList.add('has-ptedu-top-actions');
        doc.body.insertBefore(bar, doc.body.firstChild);
        global.addEventListener('ptedu-favorites-changed', syncStar);
    }

    function updateTopicReturnLink(basePath) {
        try {
            if (!doc.referrer) return;
            const ref = new URL(doc.referrer);
            if (ref.origin !== global.location.origin) return;
            const p = normalizePathName(ref.pathname);
            let fromFavorites = p.endsWith('favorites.html');
            if (!fromFavorites && p.includes('cards/')) {
                const raw = sessionStorage.getItem('pteduimgReturnState');
                if (raw) {
                    const st = JSON.parse(raw);
                    if (st && st.hub === 'favorites') fromFavorites = true;
                }
            }
            if (!fromFavorites) return;
            const link = doc.querySelector('.topic-return-nav a.pill');
            if (!link) return;
            link.href = `${basePath}favorites.html`;
            link.textContent = '‹ 回到⭐ 常用';
        } catch (err) {}
    }

    async function init() {
        if (!global.PteduFavorites) return;
        const basePath = detectBasePath();
        const { pages } = await global.PteduFavorites.loadFavoritePages(basePath);
        if (!pages.length) return;

        const currentPage = findCurrentPage(pages);
        if (!currentPage) return;

        if (currentPage.type === 'topic') {
            updateTopicReturnLink(basePath);
            return;
        }

        injectStyles();

        // Wait a tick if medicine-explorer-shell.js replaces document.body.innerHTML asynchronously
        const tryMount = () => mountTopActionBar(currentPage, basePath);
        tryMount();

        if (currentPage.type === 'explorer') {
            const observer = new MutationObserver(() => {
                if (!doc.getElementById(BAR_ID) && doc.body) {
                    tryMount();
                }
            });
            observer.observe(doc.body, { childList: true });
            setTimeout(() => observer.disconnect(), 6000);
        }
    }

    if (doc.readyState === 'loading') {
        doc.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})(window, document);
