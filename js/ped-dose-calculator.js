(function () {
  'use strict';

  // 計算邏輯全部在 js/ped-dose-core.js；這支只處理畫面與操作。
  var C = window.PedDoseCore;
  var GROUP_ORDER = ['退燒止痛', '感冒綜合', '止咳化痰', '鼻塞流鼻水', '過敏止癢', '氣喘', '腸胃', '暈車', '類固醇'];
  var SYMPTOMS = [
    ['發燒／疼痛', ['發燒', '退燒', '疼痛', '頭痛', '牙痛', '喉嚨痛']],
    ['咳嗽', ['咳嗽', '止咳']],
    ['有痰', ['有痰', '化痰', '祛痰']],
    ['流鼻水／鼻塞', ['流鼻水', '鼻塞', '打噴嚏', '鼻炎', '過敏性鼻炎']],
    ['過敏／癢', ['過敏', '癢', '皮膚癢', '蕁麻疹', '眼癢', '鼻癢']],
    ['氣喘', ['氣喘', '喘', '喘鳴']],
    ['嘔吐', ['嘔吐', '噁心', '想吐']],
    ['腹瀉', ['腹瀉', '拉肚子', '止瀉']],
    ['暈車', ['暈車', '暈船', '暈機']]
  ];
  var MODES = ['symptom', 'ingredient', 'name'];
  var BY_KEY = 'pedDoseBy';

  var drugs = [];
  var selectedId = null;
  var by = 'symptom';

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function drugById(id) { return drugs.filter(function (d) { return d.id === id; })[0] || null; }

  // ---------- 匿名統計：只送藥品 ID 與操作種類，不送年齡、體重、處方、計算結果或搜尋文字 ----------
  var started = false, completed = {}, completeTimer = null;
  function track(name, params) {
    if (typeof window.trackCalculatorEvent === 'function') window.trackCalculatorEvent(name, params || {});
  }
  function trackStart(entry) {
    if (started) return;
    started = true;
    track('ped_dose_start', { entry: entry });
  }
  function trackComplete(id, hasDose) {
    clearTimeout(completeTimer);
    if (!hasDose || completed[id]) return;
    completeTimer = setTimeout(function () { // 等使用者停止輸入，15 公斤不會先算成 1 公斤
      if (selectedId !== id || completed[id]) return;
      completed[id] = true;
      track('ped_dose_complete', { drug_id: id });
    }, 1000);
  }

  // ---------- 輸入 ----------
  // 3 歲以上用不到月數
  function toggleMonth() {
    var ys = $('age-y').value.trim();
    var show = /^[0-2]$/.test(ys);
    $('month-field').hidden = !show;
    $('age-grid').classList.toggle('no-month', !show);
    if (!show) $('age-m').value = '';
  }
  function readInputs() {
    var els = { years: $('age-y'), months: $('age-m'), weight: $('weight') };
    var input = C.parseInputs(
      { years: els.years.value, months: els.months.value, weight: els.weight.value },
      { years: els.years.validity.badInput, months: els.months.validity.badInput, weight: els.weight.validity.badInput });
    var msgs = [];
    Object.keys(els).forEach(function (k) {
      if (input.errors[k]) { els[k].setAttribute('aria-invalid', 'true'); msgs.push(input.errors[k]); }
      else els[k].removeAttribute('aria-invalid');
    });
    var text = msgs.join(' ');
    if ($('input-error').textContent !== text) $('input-error').textContent = text;
    $('clear-btn').hidden = !(selectedId || els.years.value || els.weight.value || els.years.validity.badInput || els.weight.validity.badInput);
    return input;
  }

  // ---------- 結果 ----------
  function answer(cls, title, big, sub) {
    return '<div class="answer ' + cls + '"><h3>' + title + '</h3><p class="big">' + esc(big) + '</p>' +
      (sub && sub.length ? '<p class="sub">' + sub.join('<br>') + '</p>' : '') + '</div>';
  }
  function tag(t) { return '<span class="tag">' + esc(t) + '</span>'; }

  function renderPrimary(p) {
    if (!p) return '';
    if (p.kind === 'needMonths') return answer('caution warn', '還差一項', '未滿 1 歲請再填月數，這支藥的用量會因月齡不同。');
    if (p.kind === 'needWeight') return answer('caution warn', '還差一項', '請再填體重，這支藥的用量要看體重。');
    if (p.kind === 'needAge') return answer('caution warn', '還差一項', '請再填年齡，才能確認用量。', p.text ? [esc(p.text)] : []);
    var title = (p.basis ? tag(p.basis) : '') + esc(p.label), sub = p.sub.map(esc);
    if (p.kind === 'over') {
      return answer('caution warn', title, '換算後超過這支藥的成人每次量（' + C.fmt(p.adult) + ' mL），不要照體重換算，請問醫師或藥師。', sub);
    }
    return answer(p.kind === 'stop' ? 'stop' : p.caution ? 'caution' : '', title, p.big, sub);
  }

  // 從圖卡或清單連進來、已選好藥時收起搜尋欄，讓用量留在手機首屏；正在搜尋時不收
  function syncSearchField() {
    $('search-field').hidden = by !== 'name' || (!!selectedId && !$('drug-search').value);
  }

  function renderResult() {
    syncSearchField();
    var box = $('dose-result'), drug = drugById(selectedId), input = readInputs();
    if (!drug) { box.hidden = true; box.innerHTML = ''; announce(''); renderRx(input); return; }
    var card = C.cardUrl(drug);
    var badge = drug.rx === true ? '<span class="badge rx">處方藥</span>' : drug.rx === false ? '<span class="badge otc">指示藥</span>' : '';
    var html = '<div class="result-head"><div class="result-id"><h2 id="result-title">' + esc(drug.name) + badge + '</h2></div></div>';

    var res = C.evaluate(drug, input), best = C.primary(drug, input, res);
    if (!input.valid) html += '<p class="prompt">上方的年齡或體重有誤，修正後才會顯示用量。</p>';
    html += '<div id="answers">' + renderPrimary(best) + '</div>';
    if (drug.noAgeTable && input.valid && (input.age != null || input.kg != null)) html += '<p class="prompt">' + esc(drug.noAgeTable) + '</p>';
    if (drug.frequency) html += '<p class="freq"><strong>多久一次：</strong>' + esc(drug.frequency) + '</p>';
    html += '<p class="bag-note">藥名、濃度或用量和藥袋不同時，請照藥袋給，有疑問先問醫師或藥師。</p>';
    if (drug.age && drug.age.rows.length > 1) {
      var hitRows = res.hits.map(function (h) { return h.row; });
      html += '<table class="dose-table"><caption>用量表（' + esc(drug.age.source) + '）</caption><thead><tr><th scope="col">年齡／體重</th><th scope="col">用量</th></tr></thead><tbody>' +
        drug.age.rows.map(function (r) {
          var hit = hitRows.indexOf(r) >= 0;
          return '<tr' + (hit ? ' class="hit"' : '') + '><td>' + esc(r.label) + (hit ? '<span class="sr-only">（符合輸入）</span>' : '') + '</td><td>' + esc(r.dose) + '</td></tr>';
        }).join('') + '</tbody></table>';
    }
    html += '<p class="card-link-row"><a class="card-thumb" href="' + esc(card) + '" data-track="card_thumb"><img src="./' + esc(drug.image) + '" alt="' + esc(drug.name) + ' 衛教圖卡" width="68" height="121" loading="lazy"></a>' +
      '<a class="card-link" href="' + esc(card) + '" data-track="card_button">看圖卡與完整說明 ›</a></p>';
    // 次要資訊收合，主畫面留給用量
    var same = C.sameIngredient(drug, drugs);
    html += '<details class="ref-block more-block"><summary>成分與使用前注意</summary>' +
      '<p class="result-meta">' + esc(drug.ingredient) + '・' + esc(drug.form) + '</p>';
    if (drug.notes && drug.notes.length) html += '<ul class="info-list">' + drug.notes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul>';
    if (same.length) {
      html += '<p class="same-ing"><strong>同成分，不要重複給：</strong>' + same.map(function (d) {
        return '<button type="button" class="link-btn" data-goto="' + esc(d.id) + '">' + esc(d.name) + '</button>';
      }).join('、') + '</p>';
    }
    html += '</details>';
    html += '<details class="ref-block"><summary>出處與許可證字號</summary>' +
      (drug.license ? '<p>' + drug.license.map(esc).join('、') + '</p>' : '') +
      '<ul class="ref-list">' + (drug.refs || []).map(function (r) {
        return '<li><a href="' + esc(r.url) + '" target="_blank" rel="noopener">' + esc(r.title) + '</a></li>';
      }).join('') + '</ul></details>';

    box.innerHTML = html;
    box.hidden = false;
    var first = box.querySelector('#answers .answer');
    announce(first ? drug.name + '：' + first.querySelector('.big').textContent : '');
    trackComplete(drug.id, !!best && best.kind === 'dose');
    renderRx(input);
  }
  // 報讀器只唸主要結果，不必每打一個字就重唸整張卡
  var sayTimer = null;
  function announce(text) {
    clearTimeout(sayTimer);
    sayTimer = setTimeout(function () { $('result-live').textContent = text; }, 700);
  }

  // ---------- 處方核對 ----------
  var MARK = { low: '低於', high: '高於', ok: '範圍內' };
  function renderRx(input) {
    var card = $('rx-card'), out = $('rx-out'), drug = drugById(selectedId);
    if (!drug) { card.hidden = true; out.innerHTML = ''; return; }
    card.hidden = false;
    input = input || readInputs();
    var dEl = $('rx-dose'), tEl = $('rx-times');
    var r = C.checkRx(drug, input, dEl.validity.badInput ? 'x' : dEl.value, tEl.validity.badInput ? 'x' : tEl.value);
    $('rx-unit').textContent = r.unit;
    if (r.error) { out.innerHTML = '<p class="form-message" role="alert">' + esc(r.error) + '</p>'; return; }
    if (r.empty) { out.innerHTML = '<p class="prompt">輸入處方每次的量（和每日次數），換算 mg/kg 並比對各項參考範圍。</p>'; return; }
    function line(head, v, mass, perKg, tail) {
      return '<p><strong>' + head + '</strong> ' + C.fmt(v) + ' ' + r.unit +
        (mass != null && r.unit === 'mL' ? ' ＝ ' + C.fmt(mass) + ' ' + r.massUnit : '') +
        (perKg != null ? ' ＝ <b>' + C.fmt(perKg) + ' ' + r.massUnit + '/kg' + tail + '</b>' : '') + '</p>';
    }
    var html = '<div class="rx-sum">' + line('每次', r.dose, r.doseMass, r.dosePerKg, '');
    if (r.day != null) html += line('每天', r.day, r.dayMass, r.dayPerKg, '/day');
    if (input.kg == null) html += '<p class="sub-note">輸入體重才能換算 mg/kg 並比對體重劑量。</p>';
    html += '</div>';
    if (r.rows.length) {
      html += '<ul class="rx-list">' + r.rows.map(function (x) {
        var unit = ' ' + r.unit;
        return '<li class="rx-' + x.verdict + '"><span class="rx-mark">' + (x.maxOnly && x.verdict === 'ok' ? '未超過' : MARK[x.verdict]) + '</span><span>' + esc(x.label) +
          '<small>' + x.what + ' ' + (x.maxOnly ? '上限 ' + C.fmt(x.hi) + unit : C.range(x.lo, x.hi, r.unit)) + '；處方 ' + C.fmt(x.value) + unit + '</small></span></li>';
      }).join('') + '</ul>';
    } else html += '<p class="sub-note">' + (r.times ? '這支藥在目前的年齡／體重下沒有可比對的數值範圍。' : '填上每日次數，可以比對每日總量。') + '</p>';
    if (!r.times && r.rows.length) html += '<p class="sub-note">填上每日次數，可以再比對每日總量與上限。</p>';
    out.innerHTML = html;
  }

  // ---------- 選藥 ----------
  function bySymptom(i) {
    var terms = SYMPTOMS[i][1];
    return drugs.filter(function (d) { return (d.uses || []).some(function (u) { return terms.indexOf(u) >= 0; }); });
  }
  function byIngredient() {
    var map = {};
    drugs.forEach(function (d) { C.ingredientNames(d).forEach(function (n) { (map[n] = map[n] || []).push(d); }); });
    return map;
  }
  function candidates() {
    if (by === 'name') return C.search(drugs, $('drug-search').value);
    var v = $('by-select').value;
    if (v === '') return [];
    return by === 'symptom' ? bySymptom(Number(v)) : byIngredient()[v] || [];
  }

  function renderPicker() {
    MODES.forEach(function (m) {
      var t = document.querySelector('[data-by="' + m + '"]'), on = m === by;
      t.setAttribute('aria-pressed', String(on));
      t.classList.toggle('is-active', on);
    });
    syncSearchField();
    $('by-field').hidden = by === 'name';
    if (by === 'symptom') {
      $('by-label').textContent = '症狀';
      $('by-select').innerHTML = '<option value="">請選擇症狀</option>' + SYMPTOMS.map(function (s, i) {
        return '<option value="' + i + '">' + esc(s[0]) + '（' + bySymptom(i).length + '）</option>';
      }).join('');
    } else if (by === 'ingredient') {
      var idx = byIngredient();
      $('by-label').textContent = '成分';
      $('by-select').innerHTML = '<option value="">請選擇成分</option>' + Object.keys(idx).sort(function (a, b) { return a.localeCompare(b, 'zh-Hant'); }).map(function (n) {
        return '<option value="' + esc(n) + '">' + esc(n) + '（' + idx[n].length + '）</option>';
      }).join('');
    }
    renderDrugSelect();
  }
  function renderDrugSelect() {
    var list = candidates(), field = $('drug-field'), sel = $('drug-select');
    var noMatch = by === 'name' && !list.length;
    $('search-none').hidden = !noMatch;
    field.hidden = !list.length;
    var groups = {};
    list.forEach(function (d) { (groups[d.group] = groups[d.group] || []).push(d); });
    var order = GROUP_ORDER.concat(Object.keys(groups).filter(function (g) { return GROUP_ORDER.indexOf(g) < 0; }));
    sel.innerHTML = '<option value="">請選擇藥水（' + list.length + ' 種）</option>' + order.filter(function (g) { return groups[g]; }).map(function (g) {
      return '<optgroup label="' + esc(g) + '">' + groups[g].map(function (d) {
        return '<option value="' + esc(d.id) + '">' + esc(d.name) + '</option>';
      }).join('') + '</optgroup>';
    }).join('');
    sel.value = list.some(function (d) { return d.id === selectedId; }) ? selectedId : '';
    // 選單上已經看不到的藥，不能還留著它的用量
    if (selectedId && sel.value !== selectedId) clearDrug();
  }

  function setUrl(id) {
    try {
      var u = new URL(location.href);
      if (id) u.searchParams.set('drug', id); else u.searchParams.delete('drug');
      history.replaceState(null, '', u.toString());
    } catch (e) {}
  }
  function clearDrug() {
    if (!selectedId) return;
    selectedId = null;
    $('rx-dose').value = ''; $('rx-times').value = '';
    setUrl(null);
    renderResult();
  }
  function setBy(v) {
    by = MODES.indexOf(v) >= 0 ? v : 'symptom';
    try { localStorage.setItem(BY_KEY, by); } catch (e) {}
    $('by-select').value = '';
    $('drug-search').value = '';
    renderPicker();
  }
  function selectDrug(id, source) {
    var changed = id !== selectedId;
    if (changed) { $('rx-dose').value = ''; $('rx-times').value = ''; }
    selectedId = id;
    if (!candidates().some(function (d) { return d.id === id; })) { by = 'name'; $('drug-search').value = ''; renderPicker(); }
    $('drug-select').value = id;
    $('drug-msg').textContent = '';
    setUrl(id);
    renderResult();
    if (changed) track('ped_dose_select', { drug_id: id, source: source });
  }
  function smooth() {
    return window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  }
  function goto(id, source) {
    trackStart('list');
    selectDrug(id, source);
    $('picker').scrollIntoView({ behavior: smooth(), block: 'start' });
  }

  // ---------- 載入 ----------
  function load(retry) {
    $('drug-msg').textContent = '';
    $('retry-btn').hidden = true;
    $('picker').setAttribute('aria-busy', 'true');
    return fetch($('calc-main').getAttribute('data-src'), retry ? { cache: 'reload' } : {}).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then(function (json) {
      if (!json || !Array.isArray(json.drugs) || !json.drugs.length) throw new Error('empty');
      drugs = json.drugs;
      $('data-date').textContent = '資料整理日期：' + (json.updated || '');
      var saved = null;
      try { saved = localStorage.getItem(BY_KEY); } catch (e) {}
      setBy(saved || 'symptom');
      var want = new URLSearchParams(location.search).get('drug');
      if (want && drugById(want)) selectDrug(want, 'link');
      else if (want) {
        setUrl(null);
        $('drug-msg').textContent = '這個連結的藥品目前沒有收錄劑量查詢，請用下面的選單找藥，或照藥袋給。';
      }
      document.documentElement.classList.add('pdc-ready');
    }).catch(function () {
      drugs = []; selectedId = null;
      renderResult();
      $('by-select').innerHTML = '<option value="">資料尚未載入</option>';
      $('drug-field').hidden = true;
      $('drug-msg').textContent = '藥品資料載入失敗。請確認網路後重試，這段時間請照藥袋給藥。';
      $('retry-btn').hidden = false;
      track('ped_dose_load_error');
    }).then(function () { $('picker').removeAttribute('aria-busy'); });
  }

  function init() {
    document.querySelector('.by-tabs').addEventListener('click', function (e) {
      var t = e.target.closest('[data-by]');
      if (!t || !drugs.length) return;
      setBy(t.getAttribute('data-by'));
      track('ped_dose_by', { by: by });
    });
    $('by-select').addEventListener('change', function () {
      renderDrugSelect();
      if (this.value !== '') { trackStart('picker'); track('ped_dose_filter', { by: by, value: this.value }); }
    });
    $('drug-search').addEventListener('input', function () { trackStart('picker'); renderDrugSelect(); });
    $('drug-select').addEventListener('change', function () {
      if (!this.value) { clearDrug(); return; }
      trackStart('picker');
      selectDrug(this.value, by);
    });
    ['age-y', 'age-m', 'weight'].forEach(function (id) {
      $(id).addEventListener('input', function () {
        if (id === 'age-y') toggleMonth();
        trackStart(selectedId ? 'link' : 'picker');
        renderResult();
      });
    });
    ['rx-dose', 'rx-times'].forEach(function (id) { $(id).addEventListener('input', function () { renderRx(); }); });
    $('clear-btn').addEventListener('click', function () {
      $('age-y').value = ''; $('age-m').value = ''; $('weight').value = '';
      toggleMonth();
      $('by-select').value = ''; $('drug-search').value = '';
      selectedId = selectedId || '-'; // 讓 clearDrug 一定重畫
      clearDrug();
      renderDrugSelect();
      (by === 'name' ? $('drug-search') : $('by-select')).focus();
    });
    $('retry-btn').addEventListener('click', function () { load(true); });
    document.addEventListener('click', function (e) {
      var g = e.target.closest('[data-goto]');
      if (g) { if (drugById(g.getAttribute('data-goto'))) goto(g.getAttribute('data-goto'), 'same_ingredient'); return; }
      var a = e.target.closest('#dose-result [data-track]');
      if (a) track('ped_dose_card_click', { drug_id: selectedId, link: a.getAttribute('data-track') });
    });
    toggleMonth();
    load(false);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
