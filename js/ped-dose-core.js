/*
 * 兒科藥水劑量：共用計算核心。
 * 只做資料比對與計算，不碰畫面、網路、儲存或分析碼，
 * 供 ped-dose-calculator.html 使用，日後單品頁內嵌版也引用這一份。
 * 瀏覽器：window.PedDoseCore；Node 測試：require()。
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.PedDoseCore = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var EPS = 0.005;

  function fmt(n) { return String(Math.round(n * 100) / 100); }
  function range(a, b, unit) {
    return (Math.abs(a - b) < EPS ? fmt(a) : fmt(a) + '～' + fmt(b)) + ' ' + unit;
  }
  function inAge(age, from, to) { return age >= (from || 0) && (to == null || age < to); }
  function ageLabel(m) {
    var y = Math.floor(m / 12), r = m % 12;
    if (y === 0) return r === 0 ? '未滿 1 個月' : r + ' 個月';
    return y + ' 歲' + (r ? ' ' + r + ' 個月' : '');
  }

  // ---------- 輸入檢查 ----------
  // raw: { years, months, weight } 都是字串；bad: 瀏覽器回報無法解析的欄位（validity.badInput）
  function parseInputs(raw, bad) {
    bad = bad || {};
    var out = { age: null, kg: null, errors: {}, valid: true };
    var ys = String(raw.years == null ? '' : raw.years).trim();
    var ms = String(raw.months == null ? '' : raw.months).trim();
    var ws = String(raw.weight == null ? '' : raw.weight).trim();
    var NUM = /^\d+(\.\d+)?$/;
    if (bad.years || (ys !== '' && (!/^\d+$/.test(ys) || Number(ys) > 18))) {
      out.errors.years = '年齡請填 0～18 的整數歲，未滿 1 歲填 0 再填月數。';
    }
    if (bad.months || (ms !== '' && (!/^\d+$/.test(ms) || Number(ms) > 11))) {
      out.errors.months = '月數請填 0～11 的整數。';
    }
    if (bad.weight || (ws !== '' && (!NUM.test(ws) || Number(ws) < 2 || Number(ws) > 100))) {
      out.errors.weight = '體重請填 2～100 公斤。';
    }
    out.valid = !(out.errors.years || out.errors.months || out.errors.weight);
    if (!out.valid) return out;
    if (ys !== '' || ms !== '') out.age = Number(ys || 0) * 12 + Number(ms || 0);
    if (ws !== '') out.kg = Number(ws);
    // 只填 0 歲、沒填月數：不能當成新生兒，也不能當成 11 個月
    out.monthsMissing = ys === '0' && ms === '';
    return out;
  }

  // ---------- 對照年齡／體重分組 ----------
  // true / false / null（資料不足，無法判斷）
  function kgCondition(row, kg) {
    var has = row.kgFrom != null || row.kgFromExcl != null || row.kgTo != null;
    if (!has) return true;
    if (kg == null) return null;
    if (row.kgFrom != null && kg < row.kgFrom) return false;
    if (row.kgFromExcl != null && kg <= row.kgFromExcl) return false;
    if (row.kgTo != null && (row.kgToIncl ? kg > row.kgTo : kg >= row.kgTo)) return false;
    return true;
  }

  function matchRows(drug, age, kg) {
    var table = drug.age;
    if (!table) return [];
    var byKg = table.rowMatch === 'kgFirst' && kg != null;
    var hits = [];
    table.rows.forEach(function (row) {
      if (byKg && row.kgFrom != null) {
        if (kgCondition(row, kg)) hits.push({ row: row, mismatch: age != null && !inAge(age, row.from, row.to) });
        return;
      }
      if (age == null || !inAge(age, row.from, row.to)) return;
      var kc = table.rowMatch === 'kgFirst' ? true : kgCondition(row, kg);
      if (kc === false) return;
      hits.push({ row: row, maybe: kc === null });
    });
    return hits;
  }

  function condState(c, age, kg) {
    var states = [];
    if (c.ageFrom != null || c.ageTo != null) states.push(age == null ? null : inAge(age, c.ageFrom, c.ageTo));
    if (c.kgTo != null) states.push(kg == null ? null : kg < c.kgTo);
    if (states.indexOf(false) >= 0) return false;
    if (states.indexOf(null) >= 0) return null;
    return true;
  }
  function ruleApplies(rule, age, kg) {
    var own = condState(rule, age, kg);
    if (own === false || !rule.anyOf) return own;
    var any = rule.anyOf.map(function (c) { return condState(c, age, kg); });
    if (any.indexOf(true) >= 0) return own;
    if (any.indexOf(null) >= 0) return null;
    return false;
  }

  // ---------- 體重劑量 ----------
  // heavy：體重超過 kgOver 就不再照公斤數換算，改用 doseMl（每次的固定量）
  function isHeavy(rule, kg) { return !!rule.heavy && kg != null && kg > rule.heavy.kgOver; }
  function computeRule(rule, drug, kg) {
    var lo, hi, unit = 'mL', capped = false, heavy = null, rxLo = null;
    if (rule.fixedMl) { lo = rule.fixedMl[0]; hi = rule.fixedMl[1]; }
    else if (rule.mlPerKg) { lo = kg * rule.mlPerKg[0]; hi = kg * rule.mlPerKg[1]; }
    else {
      lo = kg * rule.mgPerKg[0]; hi = kg * rule.mgPerKg[1];
      if (drug.mgPerMl && drug.unit !== 'mg') { lo /= drug.mgPerMl; hi /= drug.mgPerMl; }
      else unit = 'mg';
    }
    var max = unit === 'mL' ? rule.maxDoseMl : rule.maxDoseMg;
    if (max != null && hi > max) { hi = max; lo = Math.min(lo, hi); capped = true; }
    if (isHeavy(rule, kg)) {
      heavy = rule.heavy;
      hi = heavy.doseMl * (rule.per === 'day' && rule.divide ? rule.divide[0] : 1);
      rxLo = Math.min(lo, hi); // 處方核對：低於固定量但符合公斤數公式的處方不算過低
      lo = hi;
    }
    var out = { lo: lo, hi: hi, heavy: heavy, rxLo: rxLo, unit: unit, per: rule.per, isMax: !!rule.isMax, divide: rule.divide || null, capped: capped };
    if (rule.per === 'dose') out.main = '每次 ' + range(lo, hi, unit);
    else if (rule.isMax && Math.abs(lo - hi) < EPS) out.main = '一天最多 ' + range(lo, hi, unit);
    else out.main = '一天總量 ' + range(lo, hi, unit);
    if (rule.per === 'day' && rule.divide) {
      var d = rule.divide;
      out.main += '，分 ' + (d[0] === d[1] ? d[0] : d[0] + '～' + d[1]) + ' 次';
      out.each = { lo: lo / d[1], hi: hi / d[0] };
    }
    // 體重較重的孩子，換算值可能超過本品成人每次量：不顯示成可照喝的數字
    var adult = adultDose(drug);
    var each = rule.per === 'dose' ? hi : out.each ? out.each.hi : null;
    if (adult != null && unit === 'mL' && each != null && each > adult + EPS) out.overAdult = adult;
    return out;
  }

  // 文字用量 → 數字。無法只靠文字表達的（例如一天一次或分兩次），資料列用 check 欄位明寫。
  function parseDose(text) {
    var m = /([\d.]+)(?:\s*～\s*([\d.]+))?\s*mL/.exec(text || '');
    if (!m) return null;
    var before = text.slice(0, m.index);
    var v = [Number(m[1]), Number(m[2] || m[1])];
    var out = /每次/.test(before) || !/每日|每天/.test(before) ? { perDose: v } : { perDay: v };
    var mx = /每日最多\s*([\d.]+)\s*mL/.exec(text);
    if (mx) out.dayMax = Number(mx[1]);
    return out;
  }
  function rowDose(row) { return row.stop ? null : (row.check || parseDose(row.dose)); }

  function adultDose(drug) {
    var rows = (drug.age && drug.age.rows) || [];
    for (var i = 0; i < rows.length; i++) {
      if (rows[i].from >= 144 && rows[i].to == null) {
        var d = rowDose(rows[i]);
        return d && d.perDose ? d.perDose[1] : null;
      }
    }
    return null;
  }

  // 有最低年齡限制的藥，只填體重時必須提醒補年齡
  function ageLimit(drug) {
    if (drug.ageRange && drug.ageRange.from) return drug.ageRange.outside;
    var rows = (drug.age && drug.age.rows) || [];
    for (var i = 0; i < rows.length; i++) if (rows[i].stop) return rows[i].label + '：' + rows[i].dose;
    return null;
  }

  function basis(rule) {
    if (rule.audience === 'doctor') return '醫師分享劑量';
    if (rule.audience === 'pharmacist') return '藥師參考';
    if (/仿單/.test(rule.source)) return '依體重（仿單）';
    if (/食藥署/.test(rule.source)) return '依體重（食藥署公告）';
    return '圖卡參考';
  }

  /*
   * 一次查詢的完整結果。blocks 依顯示順序排列：
   *   kind: stop | age | none | weight | needAge | needMonths
   * hasDose：有沒有真的得到一個用量（給完成率統計，不含數值）。
   */
  function evaluate(drug, input) {
    var res = { blocks: [], stopped: false, hits: [], hasDose: false };
    if (!drug || !input || !input.valid) return res;
    var age = input.age, kg = input.kg;
    if (age == null && kg == null) return res;

    if (input.monthsMissing && needsMonths(drug)) {
      res.blocks.push({ kind: 'needMonths' });
      return res;
    }
    // 超過兒童年齡上限、但體重已改用成人劑量的，不算停用
    var adultByKg = drug.ageRange && drug.ageRange.to != null && age != null && age >= drug.ageRange.to &&
      (drug.weight || []).some(function (r) { return isHeavy(r, kg); });
    if (drug.ageRange && age != null && !adultByKg && !inAge(age, drug.ageRange.from, drug.ageRange.to)) {
      res.stopped = true;
      res.blocks.push({ kind: 'stop', age: age, text: drug.ageRange.outside });
    }
    if (age == null && ageLimit(drug)) res.blocks.push({ kind: 'needAge', text: ageLimit(drug) });

    res.hits = matchRows(drug, age, kg);
    res.hits.forEach(function (h) {
      if (h.row.stop) res.stopped = true;
      else if (!h.maybe && rowDose(h.row)) res.hasDose = true;
      res.blocks.push({ kind: 'age', hit: h, row: h.row });
    });

    var RANK = { 'public': 0, doctor: 1, pharmacist: 2 };
    (drug.weight || []).map(function (r, i) { return { r: r, i: i }; }).sort(function (a, b) {
      return RANK[a.r.audience] - RANK[b.r.audience] || a.i - b.i;
    }).forEach(function (x) {
      var rule = x.r;
      if (rule.audience === 'pharmacist') return; // 只在處方核對使用
      if (res.stopped && rule.audience !== 'doctor') return;
      var applies = ruleApplies(rule, age, kg);
      if (applies === false) return;
      var c = kg == null && !rule.fixedMl ? null : computeRule(rule, drug, kg);
      if (c && !res.stopped) res.hasDose = true;
      res.blocks.push({ kind: 'weight', rule: rule, unsure: applies === null, calc: c, basis: basis(rule) });
    });
    // 改由體重計算的年齡層，體重有算出來就不再顯示「請輸入體重」
    var computed = res.blocks.some(function (b) { return b.kind === 'weight' && b.calc; });
    if (drug.age && age != null && !res.hits.length && !(drug.age.otherwise && computed)) {
      res.blocks.unshift({ kind: 'none', text: drug.age.otherwise
        ? (kg == null ? drug.age.otherwise : '這個年齡和體重剛好沒有明確的分組，請照藥袋或問醫師、藥師。')
        : '表上沒有對應的年齡組，請照藥袋或問藥師。' });
    }
    // 只填體重，但這支藥只依年齡分組
    if (age == null && drug.age && !res.blocks.length) res.blocks.push({ kind: 'needAge', text: '' });
    return res;
  }

  /*
   * 畫面只給一個建議用量：有年齡用量就用年齡，沒有才用體重。
   * 每日上限與警示併在同一則；醫師分享劑量、圖卡速算只留在處方核對。
   * kind: dose | text | stop | over | needAge | needWeight | needMonths
   */
  function primary(drug, input, res) {
    res = res || evaluate(drug, input);
    var of = function (k) { return res.blocks.filter(function (b) { return b.kind === k; }); };
    if (!res.blocks.length) return null;
    if (of('needMonths').length) return { kind: 'needMonths' };
    var stop = of('stop')[0];
    if (stop) return { kind: 'stop', label: '年齡 ' + ageLabel(stop.age), big: stop.text, sub: [] };
    if (of('needAge').length) return { kind: 'needAge', text: of('needAge')[0].text };

    var rows = of('age'), weights = of('weight').filter(function (b) { return b.rule.audience === 'public'; });
    var stopRow = rows.filter(function (b) { return b.row.stop; })[0];
    if (stopRow) return { kind: 'stop', basis: drug.age.source, label: stopRow.row.label, big: stopRow.row.dose, sub: [stopRow.row.caution, stopRow.row.note].filter(Boolean) };
    if (rows.some(function (b) { return b.hit.maybe; })) return { kind: 'needWeight' };

    var doses = weights.filter(function (b) { return !b.rule.isMax; });
    var maxes = weights.filter(function (b) { return b.rule.isMax && b.calc; });
    var b0 = rows[0], row = b0 && b0.row, byWeight = row && /^依體重/.test(row.dose);

    if (row && !byWeight) {
      var sub = [], own = rowDose(row);
      if (b0.hit.mismatch) sub.push('孩子的年齡和體重落在仿單不同組，請照藥袋或問醫師藥師。');
      if (row.caution) sub.push(row.caution);
      if (row.note) sub.push(row.note);
      maxes.forEach(function (m) {
        // 體重算出的上限比年齡組的每日上限低時才需要提醒
        if (!(own && own.dayMax != null && m.calc.hi >= own.dayMax)) sub.push('照體重換算，' + m.calc.main + (own && own.dayMax != null ? '，以較少的為準' : '') + '。' + (m.rule.remark || ''));
      });
      return { kind: own || /\d 包/.test(row.dose) ? 'dose' : 'text', caution: !!row.caution, basis: drug.age.source, label: row.label, big: row.dose, sub: sub };
    }
    if (doses.length) {
      if (doses.some(function (b) { return b.unsure; })) return input.age == null ? { kind: 'needAge', text: '' } : { kind: 'needWeight' };
      if (doses.some(function (b) { return !b.calc; })) return { kind: 'needWeight' };
      var over = doses.filter(function (b) { return b.calc.overAdult; })[0];
      if (over) return { kind: 'over', basis: over.basis, label: over.rule.label, adult: over.calc.overAdult, sub: [] };
      var first = doses.filter(function (b) { return !b.rule.follow; }), notes = [], c0 = first[0].calc, big = c0.main, hv = c0.heavy;
      if (hv) {
        if (c0.each) big = '每次 ' + range(hv.doseMl, hv.doseMl, 'mL') + '，一天 ' + c0.divide[0] + ' 次';
        notes.push(hv.note);
        if (hv.remark) notes.push(hv.remark);
      }
      if (first.length > 1) {
        big = '每次 ' + range(Math.min.apply(null, first.map(function (b) { return b.calc.lo; })),
          Math.max.apply(null, first.map(function (b) { return b.calc.hi; })), c0.unit);
      }
      // 後續加服量不同時，大字要寫「第一次」，避免被當成每次都喝這個量
      if (first.length < doses.length) big = big.replace('每次', '第一次');
      if (doses.length > 1) doses.forEach(function (b) { if ((first.length > 1 && !hv) || b.rule.follow) notes.push(b.rule.short + '：' + b.calc.main); });
      if (c0.each && !hv) notes.push('每次約 ' + range(c0.each.lo, c0.each.hi, c0.unit));
      if (c0.capped) notes.push('已達每次上限');
      maxes.forEach(function (m) { notes.push(m.calc.main + '。'); });
      var extra = byWeight && /（(.+)）$/.exec(row.dose);
      if (extra && extra[1] !== '請輸入體重') notes.push(row.label + '：' + extra[1] + '。');
      return { kind: 'dose', caution: !!hv, basis: hv ? hv.basis : first[0].basis, label: doses.length > 1 || hv ? '體重 ' + fmt(input.kg) + ' 公斤' : first[0].rule.label, big: big, sub: notes };
    }
    var none = of('none')[0];
    if (none) return { kind: 'text', label: '依年齡', big: none.text, sub: [] };
    if (input.age == null) return { kind: 'needAge', text: '' };
    return null;
  }

  // 未滿 1 歲才分界的藥，只填 0 歲時要問月數
  function needsMonths(drug) {
    var edges = [];
    if (drug.ageRange) edges.push(drug.ageRange.from, drug.ageRange.to);
    ((drug.age && drug.age.rows) || []).forEach(function (r) { edges.push(r.from, r.to); });
    (drug.weight || []).forEach(function (r) { edges.push(r.ageFrom, r.ageTo); });
    return edges.some(function (e) { return e > 0 && e < 12; });
  }

  // ---------- 處方核對 ----------
  function rxUnit(drug) { return drug.unit === 'mg' ? 'mg' : drug.form === '粉劑' ? '包' : 'mL'; }
  function verdict(v, lo, hi, maxOnly) {
    var t = 0.03; // 量杯刻度與四捨五入的容許誤差（沿用原設定）
    if (!maxOnly && v < lo * (1 - t)) return 'low';
    if (v > hi * (1 + t)) return 'high';
    return 'ok';
  }
  function checkRx(drug, input, doseText, timesText) {
    var ds = String(doseText == null ? '' : doseText).trim(), ts = String(timesText == null ? '' : timesText).trim();
    var out = { unit: rxUnit(drug), rows: [], error: '', empty: ds === '' };
    if (!input.valid) { out.error = '請先修正上方的年齡或體重。'; return out; }
    if (ds === '' && ts === '') return out;
    if (ds !== '' && !(Number(ds) > 0)) { out.error = '處方每次的量請填大於 0 的數字。'; return out; }
    if (ts !== '' && !(/^\d+$/.test(ts) && Number(ts) >= 1 && Number(ts) <= 8)) { out.error = '每日次數請填 1～8 的整數。'; return out; }
    if (ds === '') return out;
    var dose = Number(ds), times = ts === '' ? null : Number(ts), day = times ? dose * times : null, kg = input.kg;
    var conc = out.unit === 'mL' ? (drug.mgPerMl || drug.mcgPerMl || null) : out.unit === 'mg' ? 1 : null;
    out.dose = dose; out.day = day; out.times = times;
    out.massUnit = out.unit === 'mL' && !drug.mgPerMl && drug.mcgPerMl ? 'μg' : 'mg';
    if (conc) {
      out.doseMass = dose * conc; out.dayMass = day == null ? null : day * conc;
      if (kg != null) { out.dosePerKg = out.doseMass / kg; out.dayPerKg = day == null ? null : out.dayMass / kg; }
    }
    function add(label, what, v, lo, hi, maxOnly) {
      out.rows.push({ label: label, what: what, value: v, lo: lo, hi: hi, maxOnly: !!maxOnly, verdict: verdict(v, lo, hi, maxOnly) });
    }
    matchRows(drug, input.age, kg).forEach(function (h) {
      var d = rowDose(h.row);
      if (!d || out.unit !== 'mL') return;
      var label = '用量表：' + h.row.label;
      if (d.perDose) add(label, '每次', dose, d.perDose[0], d.perDose[1]);
      if (d.perDay && times) add(label, '每天', day, d.perDay[0], d.perDay[1]);
      if (d.dayMax && times) add(label + '（每日上限）', '每天', day, d.dayMax, d.dayMax, true);
    });
    (drug.weight || []).forEach(function (rule) {
      if (kg == null && !rule.fixedMl) return;
      if (ruleApplies(rule, input.age, kg) === false) return;
      var c = computeRule(rule, drug, kg);
      if (c.unit !== out.unit) return;
      var label = basis(rule) + '：' + rule.label;
      var lo = c.heavy ? c.rxLo : c.lo;
      if (c.per === 'dose') add(label, '每次', dose, lo, c.hi);
      else if (times) add(label, '每天', day, lo, c.hi, c.isMax && Math.abs(c.lo - c.hi) < EPS);
    });
    return out;
  }

  // ---------- 找藥 ----------
  function ingredientNames(d) {
    return d.ingredient.split('、').map(function (part) {
      return part.replace(/（.*?）/g, '').trim().split(/\s+[\d.]/)[0].replace(/\s+(HCl|HBr)$/i, '').trim();
    }).filter(function (n) { return n && !/^[\d.]/.test(n); });
  }
  function sameIngredient(drug, drugs) {
    var key = ingredientNames(drug).slice().sort().join('+').toLowerCase();
    return drugs.filter(function (d) {
      return d.id !== drug.id && ingredientNames(d).slice().sort().join('+').toLowerCase() === key;
    });
  }
  function search(drugs, q) {
    var terms = String(q || '').toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return drugs.slice();
    return drugs.filter(function (d) {
      var hay = [d.name, d.ingredient, d.group].concat(d.aliases || [], d.uses || []).join(' ').toLowerCase();
      return terms.every(function (t) { return hay.indexOf(t) >= 0; });
    });
  }
  function cardUrl(d) { return './cards/' + (d.card || d.id) + '.html'; }

  return {
    fmt: fmt, range: range, inAge: inAge, ageLabel: ageLabel, parseInputs: parseInputs,
    matchRows: matchRows, ruleApplies: ruleApplies, computeRule: computeRule, parseDose: parseDose, rowDose: rowDose,
    adultDose: adultDose, ageLimit: ageLimit, basis: basis, evaluate: evaluate, primary: primary, rxUnit: rxUnit, checkRx: checkRx,
    ingredientNames: ingredientNames, sameIngredient: sameIngredient, search: search, cardUrl: cardUrl
  };
});
