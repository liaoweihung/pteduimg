(function (global) {
    'use strict';

    const FAV_STORAGE_KEY = 'favImages';
    const WORKSPACE_STORAGE_KEY = 'favWorkspaceV1';
    const UNDO_STORAGE_KEY = 'favUndoV1';
    const PAGES_CACHE_KEY = 'favoritePagesDataCacheV1';
    const ALLOWED_DENSITIES = ['card', 'grid', 'compact'];
    const MAX_UNDO_STEPS = 15;

    let pagesPromise = null;
    let pagesCache = null;

    function uniqueStrings(list) {
        if (!Array.isArray(list)) return [];
        const seen = new Set();
        const out = [];
        for (const item of list) {
            if (typeof item !== 'string') continue;
            const trimmed = item.trim();
            if (!trimmed || seen.has(trimmed)) continue;
            seen.add(trimmed);
            out.push(trimmed);
        }
        return out;
    }

    function getFavorites() {
        try {
            const raw = JSON.parse(localStorage.getItem(FAV_STORAGE_KEY) || '[]');
            return uniqueStrings(raw);
        } catch (err) {
            return [];
        }
    }

    function saveFavorites(keys) {
        const clean = uniqueStrings(keys);
        try {
            localStorage.setItem(FAV_STORAGE_KEY, JSON.stringify(clean));
        } catch (err) {
            console.error('無法儲存常用清單：', err);
            return { ok: false, favorites: getFavorites() };
        }
        try {
            global.dispatchEvent(new CustomEvent('ptedu-favorites-changed', { detail: { favorites: clean } }));
        } catch (err) {}
        return { ok: true, favorites: clean };
    }

    function isFavorite(key) {
        return getFavorites().includes(key);
    }

    function toggleFavorite(key) {
        const favs = getFavorites();
        const idx = favs.indexOf(key);
        const added = idx === -1;
        if (added) {
            favs.push(key);
        } else {
            favs.splice(idx, 1);
        }
        const saved = saveFavorites(favs);
        if (!saved.ok) {
            return { ok: false, added: false, favorites: saved.favorites };
        }
        if (!added) {
            const ws = loadWorkspace();
            let changed = false;
            ws.groups.forEach(group => {
                const next = group.items.filter(itemKey => itemKey !== key);
                if (next.length !== group.items.length) {
                    group.items = next;
                    changed = true;
                }
            });
            if (changed) saveWorkspace(ws);
        }
        return { ok: true, added, favorites: saved.favorites };
    }

    function normalizeWorkspace(raw) {
        const safe = raw && typeof raw === 'object' ? raw : {};
        const density = ALLOWED_DENSITIES.includes(safe.density) ? safe.density : 'card';
        const groups = Array.isArray(safe.groups)
            ? safe.groups
                .filter(g => g && typeof g === 'object' && typeof g.name === 'string' && g.name.trim())
                .map((g, index) => ({
                    id: typeof g.id === 'string' && g.id.trim() ? g.id.trim() : `grp_${index + 1}`,
                    name: g.name.trim().slice(0, 32),
                    collapsed: Boolean(g.collapsed),
                    items: uniqueStrings(g.items)
                }))
            : [];
        return {
            version: 1,
            density,
            ungroupedCollapsed: Boolean(safe.ungroupedCollapsed),
            groups
        };
    }

    function loadWorkspace() {
        try {
            const raw = JSON.parse(localStorage.getItem(WORKSPACE_STORAGE_KEY) || '{}');
            return normalizeWorkspace(raw);
        } catch (err) {
            return normalizeWorkspace({});
        }
    }

    function saveWorkspace(workspace) {
        const normalized = normalizeWorkspace(workspace);
        try {
            localStorage.setItem(WORKSPACE_STORAGE_KEY, JSON.stringify(normalized));
            return { ok: true, workspace: normalized };
        } catch (err) {
            console.error('無法儲存常用群組設定：', err);
            return { ok: false, workspace: loadWorkspace() };
        }
    }

    function loadUndoStack() {
        try {
            const arr = JSON.parse(localStorage.getItem(UNDO_STORAGE_KEY) || '[]');
            return Array.isArray(arr) ? arr : [];
        } catch (err) {
            return [];
        }
    }

    function saveUndoStack(stack) {
        const trimmed = Array.isArray(stack) ? stack.slice(-MAX_UNDO_STEPS) : [];
        try {
            localStorage.setItem(UNDO_STORAGE_KEY, JSON.stringify(trimmed));
        } catch (err) {}
        return trimmed;
    }

    function createGroupId() {
        return `grp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
    }

    function syncWorkspaceWithFavorites(workspace, favKeys) {
        const favSet = new Set(uniqueStrings(favKeys));
        const assigned = new Set();
        const groups = workspace.groups.map(group => {
            const seenInGroup = new Set();
            const items = [];
            for (const key of group.items) {
                if (favSet.has(key) && !seenInGroup.has(key)) {
                    seenInGroup.add(key);
                    assigned.add(key);
                    items.push(key);
                }
            }
            return { ...group, items };
        });
        const ungrouped = uniqueStrings(favKeys).filter(key => !assigned.has(key));
        return {
            ...workspace,
            groups,
            ungrouped
        };
    }

    function normalizePagesData(data) {
        const pages = Array.isArray(data && data.pages) ? data.pages : [];
        const byKey = {};
        pages.forEach(page => {
            if (page && page.key) {
                byKey[page.key] = page;
            }
        });
        return { pages, byKey };
    }

    function getCachedFavoritePages() {
        if (pagesCache) return pagesCache;
        try {
            const raw = JSON.parse(localStorage.getItem(PAGES_CACHE_KEY) || 'null');
            if (raw && Array.isArray(raw.pages)) {
                pagesCache = normalizePagesData(raw);
                return pagesCache;
            }
        } catch (err) {}
        return { pages: [], byKey: {} };
    }

    async function loadFavoritePages(basePath) {
        if (pagesPromise) return pagesPromise;
        const prefix = typeof basePath === 'string' ? basePath : './';
        pagesPromise = (async () => {
            try {
                const res = await fetch(`${prefix}data/favorite-pages.json`);
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                const data = await res.json();
                try {
                    localStorage.setItem(PAGES_CACHE_KEY, JSON.stringify(data));
                } catch (err) {}
                pagesCache = normalizePagesData(data);
                return pagesCache;
            } catch (err) {
                console.warn('無法載入 favorite-pages.json，改用快取：', err);
                return getCachedFavoritePages();
            }
        })();
        return pagesPromise;
    }

    function getCardFavoriteKey(type, idx, educationData) {
        return educationData?.[type]?.favorite_keys?.[idx] || `${type}-${idx}`;
    }

    function resolveCardFavoriteKey(key, educationData) {
        if (!educationData || typeof key !== 'string') return {};
        for (const [type, card] of Object.entries(educationData)) {
            const idx = card?.favorite_keys?.indexOf(key) ?? -1;
            if (idx >= 0) return { type, idx };
        }
        const dashIdx = key.lastIndexOf('-');
        if (dashIdx <= 0) return {};
        const type = key.slice(0, dashIdx);
        const idx = Number(key.slice(dashIdx + 1));
        if (!Number.isInteger(idx) || idx < 0) return {};
        if (!educationData[type] || !educationData[type].steps?.[idx]) return {};
        if (getCardFavoriteKey(type, idx, educationData) !== key) return {};
        return { type, idx };
    }

    function getCardPagePath(stepPath) {
        const fileName = String(stepPath || '').split('/').pop() || '';
        const cardId = fileName.replace(/\.[^.]+$/, '');
        return cardId ? `./cards/${cardId}.html` : './index.html';
    }

    function getCardStepLabel(card, idx) {
        const titles = Array.isArray(card?.step_titles) ? card.step_titles : [];
        const customTitle = typeof titles[idx] === 'string' ? titles[idx].trim() : '';
        if (customTitle) return customTitle;
        return card?.steps?.length > 1 ? `步驟 ${idx + 1}` : '衛教圖卡';
    }

    global.PteduFavorites = {
        FAV_STORAGE_KEY,
        WORKSPACE_STORAGE_KEY,
        UNDO_STORAGE_KEY,
        MAX_UNDO_STEPS,
        getFavorites,
        saveFavorites,
        isFavorite,
        toggleFavorite,
        loadWorkspace,
        saveWorkspace,
        loadUndoStack,
        saveUndoStack,
        createGroupId,
        syncWorkspaceWithFavorites,
        getCachedFavoritePages,
        loadFavoritePages,
        getCardFavoriteKey,
        resolveCardFavoriteKey,
        getCardPagePath,
        getCardStepLabel
    };
})(window);
