/*
 * 「找回舊版收藏」：從舊網域帶入收藏，只在使用者裝置上傳遞。
 *
 * 舊網域的讀取頁在 hub repo 的 favorites-transfer.html，通訊格式要一起修改。
 * - 確認匯入前不寫入任何資料。只新增，不覆蓋既有收藏與分組。
 * - 不把收藏、群組名稱放進網址、GA4 或 console。
 * - 暫定 2027-06-30 評估退場，須經藥師確認才可移除。
 */
(function (global) {
    'use strict';

    const Fav = global.PteduFavorites;
    const OLD_ORIGIN = 'https://liaoweihung.github.io';
    const OLD_PAGE = `${OLD_ORIGIN}/hub/favorites-transfer.html`;
    const WINDOW_NAME = 'pteduFavTransfer';
    const COPY_PREFIX = 'RXAIDFAV1:';
    const MAX_ITEMS = 1000;
    const MAX_GROUPS = 50;
    const MAX_KEY_LENGTH = 120;
    const MAX_NAME_LENGTH = 32;
    const MAX_TEXT_LENGTH = 300000;
    const WAIT_HINT_MS = 20000;

    // ---------------------------------------------------------------------
    // 資料檢查、合併與復原（不碰畫面）
    // ---------------------------------------------------------------------
    function cleanKeys(list, limit) {
        if (!Array.isArray(list) || list.length > limit) return null;
        const out = new Set();
        for (const key of list) {
            if (typeof key !== 'string' || key.length > MAX_KEY_LENGTH) return null;
            if (key.trim()) out.add(key.trim());
        }
        return [...out];
    }

    /** 格式不符或超過上限時回傳 null，不自動截斷，以免使用者以為全部帶入。 */
    function normalizePayload(raw) {
        if (!raw || typeof raw !== 'object' || raw.v !== 1) return null;
        const state = raw.state;
        if (state === 'empty' || state === 'unreadable') return { state, keys: [], groups: [] };
        if (state !== 'ok') return null;
        const keys = cleanKeys(raw.keys, MAX_ITEMS);
        if (!keys) return null;
        const rawGroups = raw.groups === undefined ? [] : raw.groups;
        if (!Array.isArray(rawGroups) || rawGroups.length > MAX_GROUPS) return null;
        const known = new Set(keys);
        const groups = [];
        for (const group of rawGroups) {
            if (!group || typeof group !== 'object' || typeof group.name !== 'string') return null;
            const items = cleanKeys(group.items, MAX_ITEMS);
            if (!items) return null;
            const name = group.name.replace(/[\p{Cc}\u202A-\u202E\u2066-\u2069]/gu, '').trim().slice(0, MAX_NAME_LENGTH).trim();
            const kept = items.filter(key => known.has(key));
            if (name && kept.length) groups.push({ name, items: kept });
        }
        return { state: keys.length ? 'ok' : 'empty', keys, groups };
    }

    function parseCopiedText(text) {
        const trimmed = String(text || '').trim();
        if (!trimmed.startsWith(COPY_PREFIX) || trimmed.length > MAX_TEXT_LENGTH) return null;
        try {
            return normalizePayload(JSON.parse(trimmed.slice(COPY_PREFIX.length)));
        } catch (err) {
            return null;
        }
    }

    function snapshot() {
        return [Fav.FAV_STORAGE_KEY, Fav.WORKSPACE_STORAGE_KEY, Fav.UNDO_STORAGE_KEY]
            .map(key => [key, localStorage.getItem(key)]);
    }

    function restore(saved) {
        let ok = true;
        // 先移除本次寫入的內容，讓出空間後再放回原資料。
        saved.forEach(([key, value]) => {
            try {
                if (localStorage.getItem(key) !== value) localStorage.removeItem(key);
            } catch (err) { ok = false; }
        });
        saved.forEach(([key, value]) => {
            try {
                if (value !== null && localStorage.getItem(key) !== value) localStorage.setItem(key, value);
            } catch (err) { ok = false; }
        });
        return ok;
    }

    function sameJson(a, b) {
        return JSON.stringify(a) === JSON.stringify(b);
    }

    /** 比對分組時不理會收合狀態、顯示大小，以及已不在收藏中的項目。 */
    function groupShape(groups, favorites) {
        const present = new Set(favorites);
        return groups.map(g => [g.id, g.name, g.items.filter(key => present.has(key))]);
    }

    function runAtomically(write) {
        let saved;
        try {
            saved = snapshot();
        } catch (err) {
            return { ok: false, restored: true };
        }
        let ok = false;
        try {
            ok = write();
        } catch (err) {}
        return ok ? { ok: true } : { ok: false, restored: restore(saved) };
    }

    function saveUndo(stack) {
        // saveUndoStack 不會回報失敗，所以寫入後重新讀取確認。
        const trimmed = Fav.saveUndoStack(stack);
        return localStorage.getItem(Fav.UNDO_STORAGE_KEY) === JSON.stringify(trimmed);
    }

    function importFavorites(selectedKeys, groups) {
        const before = Fav.getFavorites();
        const beforeWorkspace = Fav.loadWorkspace();
        const existing = new Set(before);
        const added = [...new Set(selectedKeys)].filter(key => !existing.has(key));
        if (!added.length) return { ok: true, added: [] };

        const after = [...before, ...added];
        const addedSet = new Set(added);
        const nextWorkspace = JSON.parse(JSON.stringify(beforeWorkspace));
        const createdGroups = [];
        (groups || []).forEach(group => {
            // 只替本次新增的項目分組，原有項目留在原位。
            const items = group.items.filter(key => addedSet.has(key));
            if (!items.length) return;
            let target = nextWorkspace.groups.find(g => g.name === group.name);
            if (!target) {
                target = { id: Fav.createGroupId(), name: group.name, collapsed: false, items: [] };
                nextWorkspace.groups.push(target);
                createdGroups.push(target.id);
            }
            items.forEach(key => { if (!target.items.includes(key)) target.items.push(key); });
        });
        const groupsChanged = !sameJson(nextWorkspace.groups, beforeWorkspace.groups);

        const entry = {
            kind: 'import',
            label: `找回舊版收藏 ${added.length} 項`,
            favorites: before,
            workspace: beforeWorkspace,
            added,
            after,
            afterGroups: nextWorkspace.groups,
            createdGroups
        };
        const result = runAtomically(() =>
            saveUndo([...Fav.loadUndoStack(), entry])
            && (!groupsChanged || Fav.saveWorkspace(nextWorkspace).ok)
            && Fav.saveFavorites(after).ok
            && sameJson(Fav.getFavorites(), after));
        return result.ok ? { ok: true, added } : { ...result, added: [] };
    }

    /**
     * 只移除本次匯入的項目，匯入後新增的收藏一律保留。
     * 匯入後若重新排序、改過分組，或刪除後又加回，就無法判斷使用者意圖，回傳 blocked 且不寫入。
     */
    function undoImport(entry) {
        const current = Fav.getFavorites();
        const workspace = Fav.loadWorkspace();
        const position = new Map(entry.after.map((key, index) => [key, index]));
        let last = -1;
        let seenNew = false;
        for (const key of current) {
            if (!position.has(key)) {
                seenNew = true;
                continue;
            }
            if (seenNew || position.get(key) < last) return { ok: false, blocked: true };
            last = position.get(key);
        }
        if (!sameJson(groupShape(workspace.groups, current), groupShape(entry.afterGroups, current))) {
            return { ok: false, blocked: true };
        }

        const added = new Set(entry.added);
        const created = new Set(entry.createdGroups);
        const nextWorkspace = {
            ...workspace,
            groups: workspace.groups
                .filter(g => !created.has(g.id))
                .map(g => ({ ...g, items: g.items.filter(key => !added.has(key)) }))
        };
        const stack = Fav.loadUndoStack();
        return runAtomically(() =>
            saveUndo(stack.slice(0, -1))
            && (sameJson(nextWorkspace.groups, workspace.groups) || Fav.saveWorkspace(nextWorkspace).ok)
            && Fav.saveFavorites(current.filter(key => !added.has(key))).ok);
    }

    // ---------------------------------------------------------------------
    // 畫面
    // ---------------------------------------------------------------------
    function el(tag, props, ...children) {
        const node = Object.assign(document.createElement(tag), props || {});
        node.append(...children);
        return node;
    }

    function button(text, onClick, primary) {
        const node = el('button', { type: 'button', className: `ft-btn${primary ? ' primary' : ''}`, textContent: text });
        node.addEventListener('click', onClick);
        return node;
    }

    /**
     * options: { ready: Promise, hasCatalog(), resolveItem(key), onChanged(), onUndo(), onResult(name) }
     */
    function init(options) {
        const modal = document.getElementById('transfer-modal');
        const title = document.getElementById('transfer-title');
        const body = document.getElementById('transfer-body');
        const foot = document.getElementById('transfer-foot');
        const banner = document.getElementById('transfer-banner');
        const guideButton = document.getElementById('transfer-guide-btn');
        let session = null;
        let returnFocus = null;

        function endSession() {
            if (!session) return;
            clearInterval(session.timer);
            clearTimeout(session.hint);
            session = null;
        }

        function close() {
            endSession();
            modal.hidden = true;
            body.replaceChildren();
            foot.replaceChildren();
            if (returnFocus && !returnFocus.closest('[hidden]')) returnFocus.focus();
        }

        function cancel(result) {
            const reported = result || (session ? 'cancelled' : '');
            close();
            if (reported) options.onResult(reported);
        }

        let onDismiss = cancel;
        function show(heading, nodes, buttons, dismiss) {
            title.textContent = heading;
            body.replaceChildren(...nodes);
            foot.replaceChildren(...buttons);
            onDismiss = dismiss || (() => cancel());
            modal.hidden = false;
            title.focus();
        }

        function showMessage(heading, text, withPaste) {
            const nodes = [el('p', { className: 'ft-text', textContent: text })];
            if (withPaste) nodes.push(pasteBox());
            show(heading, nodes, [
                button('關閉', close),
                ...(withPaste ? [button('再試一次', start, true)] : [])
            ], close);
        }

        function pasteBox() {
            const input = el('textarea', { className: 'ft-paste', rows: 2, placeholder: '貼在這裡', spellcheck: false });
            input.setAttribute('aria-label', '貼上從舊版複製的收藏');
            input.setAttribute('autocomplete', 'off');
            const status = el('p', { className: 'ft-error' });
            status.setAttribute('role', 'alert');
            const use = text => {
                const payload = parseCopiedText(text);
                if (!payload) {
                    status.textContent = '內容不正確。請回到舊版頁面，重新按「複製收藏」。';
                    return;
                }
                input.value = '';
                receive(payload);
            };
            input.addEventListener('input', () => { if (input.value.trim()) use(input.value); });
            const paste = button('貼上收藏', async () => {
                try {
                    use(await navigator.clipboard.readText());
                } catch (err) {
                    status.textContent = '無法自動貼上，請長按上方空格，選「貼上」。';
                    input.focus();
                }
            });
            return el('div', { className: 'ft-paste-box' },
                el('p', { className: 'ft-text', textContent: '如果舊版頁面請你「複製收藏」，複製後回到這裡貼上：' }),
                input, paste, status);
        }

        function start() {
            endSession();
            const bytes = crypto.getRandomValues(new Uint8Array(16));
            const current = {
                nonce: Array.from(bytes, b => b.toString(16).padStart(2, '0')).join(''),
                source: null
            };
            session = current;
            // 必須在按下按鈕的同時開啟，否則會被當成彈出式廣告擋下。
            const popup = global.open(OLD_PAGE, WINDOW_NAME);
            current.source = popup;

            const status = el('p', { className: 'ft-text' });
            status.setAttribute('role', 'status');
            const link = el('a', { className: 'ft-btn primary', href: OLD_PAGE, target: WINDOW_NAME, rel: 'opener', textContent: '開啟舊版頁面' });
            const noReply = '沒有收到資料，現有收藏沒有變動。請再試一次，或使用下方的貼上方式。';
            link.hidden = Boolean(popup);
            status.textContent = popup
                ? '已開啟舊版頁面。請依畫面操作，完成後會回到這裡。'
                : '手機擋下了新視窗，請按下方按鈕開啟。';
            show('找回舊版收藏', [status, link, pasteBox()], [
                button('取消', () => cancel()),
                button('再試一次', start)
            ]);
            if (!popup) options.onResult('blocked');

            current.hint = setTimeout(() => { status.textContent = noReply; }, WAIT_HINT_MS);
            if (popup) {
                current.timer = setInterval(() => {
                    if (!popup.closed) return;
                    clearInterval(current.timer);
                    // 部分手機會誤報視窗已關閉，所以只提示，仍可接收資料。
                    setTimeout(() => { if (session === current) status.textContent = noReply; }, 1500);
                }, 500);
            }
        }

        global.addEventListener('message', event => {
            if (!session || event.origin !== OLD_ORIGIN || !event.source) return;
            const data = event.data;
            if (!data || typeof data !== 'object') return;
            // 視窗被擋、改由連結開啟時沒有視窗參照，只認第一個報到的舊網域頁面。
            if (!session.source && data.type === 'ptedu-fav-ready') session.source = event.source;
            if (event.source !== session.source) return;
            if (data.type === 'ptedu-fav-ready') {
                event.source.postMessage({ type: 'ptedu-fav-request', nonce: session.nonce }, OLD_ORIGIN);
                return;
            }
            if (data.type !== 'ptedu-fav-data' || data.nonce !== session.nonce) return;
            event.source.postMessage({ type: 'ptedu-fav-received', nonce: session.nonce }, OLD_ORIGIN);
            receive(normalizePayload(data.payload));
        });

        async function receive(payload) {
            endSession();
            if (!payload) {
                showMessage('無法帶入', '收到的資料格式不正確，或數量超過上限。現有收藏沒有變動。', true);
                options.onResult('invalid');
                return;
            }
            if (payload.state === 'unreadable') {
                showMessage('無法讀取舊版收藏', '瀏覽器不允許讀取，或舊資料格式有問題。現有收藏沒有變動，請先不要清除瀏覽資料。');
                options.onResult('unreadable');
                return;
            }
            if (payload.state === 'empty') {
                showMessage('沒有找到舊版收藏', '這個瀏覽器沒有找到舊版收藏。若以前是從主畫面圖示使用，請改從原本的圖示開啟再試。請先不要清除瀏覽資料或移除舊圖示。');
                options.onResult('empty');
                return;
            }
            const waiting = {};
            session = waiting;
            show('找回舊版收藏', [el('p', { className: 'ft-text', textContent: '已收到資料，正在準備預覽…' })],
                [button('取消', () => cancel())]);
            await options.ready;
            if (session !== waiting) return;
            session = null;
            if (!options.hasCatalog()) {
                showMessage('暫時無法預覽', '圖卡資料尚未載入，現有收藏沒有變動。請確認網路後重新整理頁面。');
                options.onResult('no_catalog');
                return;
            }
            preview(payload);
        }

        function preview(payload) {
            const favorites = new Set(Fav.getFavorites());
            const known = payload.keys.map(key => ({ key, item: options.resolveItem(key) })).filter(row => row.item);
            const fresh = known.filter(row => !favorites.has(row.key));
            const unknownCount = payload.keys.length - known.length;
            const unknownText = unknownCount ? `另有 ${unknownCount} 項已不在目前網站，無法帶入。` : '';

            if (!fresh.length) {
                showMessage(known.length ? '舊版收藏都已經在這裡了' : '沒有可以帶入的收藏',
                    `找到 ${payload.keys.length} 項，不需要新增。${unknownText}`);
                options.onResult('nothing_new');
                return;
            }

            const selected = new Set(fresh.map(row => row.key));
            const confirm = button('', commit, true);
            const toggleAll = button('', () => {
                const fill = selected.size !== fresh.length;
                list.querySelectorAll('input:not(:disabled)').forEach(box => {
                    box.checked = fill;
                    if (fill) selected.add(box.value);
                    else selected.delete(box.value);
                });
                sync();
            });
            function sync() {
                confirm.textContent = selected.size ? `加入這 ${selected.size} 項` : '請先勾選';
                confirm.disabled = !selected.size;
                toggleAll.textContent = selected.size === fresh.length ? '全部不選' : '全部勾選';
            }

            const list = el('div', { className: 'check-list' });
            known.forEach(({ key, item }) => {
                const exists = favorites.has(key);
                const box = el('input', { type: 'checkbox', value: key, checked: !exists, disabled: exists });
                box.addEventListener('change', () => {
                    if (box.checked) selected.add(key);
                    else selected.delete(key);
                    sync();
                });
                const detail = exists ? '已在常用' : item.subtitle;
                list.append(el('label', { className: `check-row${exists ? ' ft-exists' : ''}` },
                    box,
                    el('span', {},
                        el('strong', { textContent: `${item.icon} ${item.title}` }),
                        ...(detail ? [el('small', { textContent: detail })] : []))));
            });

            const nodes = [
                el('p', { className: 'ft-text', textContent: `找到 ${payload.keys.length} 項，其中 ${fresh.length} 項可以加入。${unknownText}` }),
                ...(fresh.length > 1 ? [toggleAll] : []),
                list
            ];
            let groupBox = null;
            if (payload.groups.length) {
                // 使用者已在舊版頁面勾選同意，才會收到群組。這裡沿用該選擇，仍可取消。
                groupBox = el('input', { type: 'checkbox', checked: true, id: 'transfer-groups' });
                const names = el('ul', {});
                payload.groups.forEach(g => names.append(el('li', { textContent: `${g.name}（${g.items.length} 項）` })));
                nodes.push(el('div', { className: 'ft-groups' },
                    el('label', { className: 'check-row' }, groupBox, el('strong', { textContent: '一併帶入群組' })),
                    names,
                    el('p', { className: 'ft-note', textContent: '只替這次加入的項目分組，原有收藏的分組不變。' })));
            }

            function commit() {
                const chosen = fresh.map(row => row.key).filter(key => selected.has(key));
                if (!chosen.length) return;
                const result = importFavorites(chosen, groupBox && groupBox.checked ? payload.groups : []);
                options.onChanged();
                if (!result.ok) {
                    showMessage('未能加入', result.restored
                        ? '儲存空間不足或瀏覽器不允許儲存，已恢復原狀。'
                        : '儲存時發生問題，而且未能完全恢復。舊版資料沒有變動，請先不要清除瀏覽資料，並通知藥師。');
                    options.onResult('save_failed');
                    return;
                }
                if (!result.added.length) {
                    showMessage('舊版收藏都已經在這裡了', '沒有新增項目。');
                    options.onResult('nothing_new');
                    return;
                }
                show('完成', [el('p', { className: 'ft-text', textContent: `已加入 ${result.added.length} 項。舊版資料仍保留。` })], [
                    button('↩ 復原', () => { close(); options.onUndo(); }),
                    button('完成', close, true)
                ], close);
                options.onResult('success');
            }

            sync();
            show('選擇要加入的收藏', nodes, [
                button('取消', () => cancel('cancelled')),
                confirm
            ], () => cancel('cancelled'));
        }

        [banner.querySelector('button'), guideButton].forEach(node => node.addEventListener('click', () => {
            returnFocus = node;
            start();
        }));
        document.getElementById('transfer-close').addEventListener('click', () => onDismiss());
        document.addEventListener('keydown', event => {
            if (event.key === 'Escape' && !modal.hidden) onDismiss();
        });

        return {
            /** 沒有收藏時顯示在最上方，已有收藏時只放在使用說明內。 */
            updateEntry(totalCount) {
                banner.hidden = totalCount > 0;
                guideButton.hidden = totalCount === 0;
            }
        };
    }

    global.PteduFavTransfer = { init, importFavorites, undoImport, normalizePayload, parseCopiedText };
})(window);
