// 兒科藥水計算核心測試。執行：node --test tests/ped-dose/core.test.cjs
// 預期值依各藥品食藥署登載用法／仿單手算後寫死（例：15 kg × 0.25 mL/kg = 3.75 mL），不由程式產生。
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const C = require('../../js/ped-dose-core.js');
const { render } = require('./build-static.cjs');
const root = path.resolve(__dirname, '../..');
const raw = fs.readFileSync(path.join(root, 'data/ped-dose.json'), 'utf8');
const data = JSON.parse(raw);
const D = Object.fromEntries(data.drugs.map(d => [d.id, d]));
const inp = (years, months, weight) => C.parseInputs({ years, months, weight });
// 把結果濃縮成文字：停用→X，用量→主要文字
const show = (id, y, m, w) => {
  const r = C.evaluate(D[id], inp(y, m, w));
  return r.blocks.map(b => b.kind === 'age' ? (b.row.stop ? 'X' : b.row.dose) : b.kind === 'weight' ? (b.calc ? (b.calc.overAdult ? 'OVER' : b.calc.main) : '?kg') : b.kind === 'stop' ? 'X' : b.kind);
};

// [藥品, 歲, 月, 公斤, 預期]；每個年齡／體重分界都測「剛好」與「前一格」
const CASES = [
  ['antiphen', '2', '11', '', ['X', '?kg']], ['antiphen', '3', '', '', ['每次 5～7.5 mL', '?kg']],
  ['antiphen', '5', '', '', ['每次 5～7.5 mL', '?kg']], ['antiphen', '6', '', '', ['每次 10～15 mL', '?kg']],
  ['antiphen', '11', '', '', ['每次 10～15 mL', '?kg']], ['antiphen', '12', '', '', ['每次 20～30 mL', '?kg']],
  ['antiphen', '4', '', '16', ['每次 5～7.5 mL', '每次 6.67～10 mL']], // 160～240 mg ÷ 24
  ['antiphen', '11', '', '60', ['每次 10～15 mL', 'OVER']], // 900 mg = 37.5 mL，超過成人 30 mL
  ['ibuprofen_sol', '0', '5', '7', ['X']], ['ibuprofen_sol', '0', '6', '8', ['每次 2 mL', '每次 4 mL', '一天最多 16 mL']],
  ['ibuprofen_sol', '11', '', '30', ['每次 7.5 mL', '每次 15 mL', '一天最多 60 mL']], ['ibuprofen_sol', '12', '', '40', ['X']],
  ['ibuprofen_sol', '', '', '10', ['needAge', '每次 2.5 mL', '每次 5 mL', '一天最多 20 mL']],
  ['idofen_suspension', '0', '5', '7', ['X']], ['idofen_suspension', '3', '', '14', ['每次 3.5～7 mL', '每次 7 mL', '一天最多 28 mL']],
  ['macsafe_suspension', '1', '', '11', ['X']], ['macsafe_suspension', '3', '', '12', ['每次 5 mL（100 mg）', '一天總量 9～24 mL']],
  ['macsafe_suspension', '4', '', '19.9', ['每次 5 mL（100 mg）', '一天總量 14.93～39.8 mL']], ['macsafe_suspension', '6', '', '20', ['每次 10 mL（200 mg）', '一天總量 15～40 mL']],
  ['macsafe_suspension', '9', '', '30', ['每次 15 mL（300 mg）', '一天總量 22.5～60 mL']], ['macsafe_suspension', '12', '', '41', ['每次 20 mL（400 mg）', '一天總量 30.75～82 mL']],
  ['ped_cold_secorine', '5', '', '20', ['X', '每次 5 mL']], ['ped_cold_secorine', '6', '', '', ['每次 6.7 mL', '?kg']], ['ped_cold_secorine', '8', '', '', ['每次 6.7 mL', '?kg']],
  ['ped_cold_secorine', '9', '', '', ['每次 10 mL', '?kg']], ['ped_cold_secorine', '11', '', '48', ['每次 10 mL', '每次 10 mL']], ['ped_cold_secorine', '12', '', '45', ['每次 20 mL']],
  ['ped_cold_sortuss', '1', '11', '', ['X']], ['ped_cold_sortuss', '2', '', '', ['每次 2～6 mL']], ['ped_cold_sortuss', '5', '', '', ['每次 2～6 mL']], ['ped_cold_sortuss', '6', '', '', ['每次 6～10 mL']], ['ped_cold_sortuss', '12', '', '', ['每次 10～20 mL']],
  ['ped_cold_nocough_syrup', '5', '', '', ['X']], ['ped_cold_nocough_syrup', '6', '', '', ['每次 3 mL']], ['ped_cold_nocough_syrup', '9', '', '', ['每次 5 mL']], ['ped_cold_nocough_syrup', '12', '', '', ['每次 10 mL']],
  ['ped_cold_koko_sou_syrup', '5', '', '', ['X']], ['ped_cold_koko_sou_syrup', '8', '', '', ['每次 7 mL']], ['ped_cold_koko_sou_syrup', '9', '', '', ['每次 10 mL']], ['ped_cold_koko_sou_syrup', '12', '', '', ['每次 20 mL']],
  ['ped_cold_cough_mixture', '11', '', '30', ['X', '每次 7.5 mL']], ['ped_cold_cough_mixture', '12', '', '', ['每次 5～15 mL']],
  ['ped_cold_guaphen_syrup', '2', '11', '', ['X']], ['ped_cold_guaphen_syrup', '3', '', '', ['每次 2.5 mL']], ['ped_cold_guaphen_syrup', '6', '', '', ['每次 5 mL']], ['ped_cold_guaphen_syrup', '12', '', '', ['每次 10 mL']],
  ['ped_cold_soltan', '', '', '12', ['needAge']], ['ped_cold_soltan', '1', '11', '', ['每次 2.5 mL，一天二次']], ['ped_cold_soltan', '2', '', '', ['每次 2.5 mL，一天二至三次']], ['ped_cold_soltan', '6', '', '', ['每次 5 mL，一天三次']], ['ped_cold_soltan', '12', '', '', ['每次 10 mL，一天三次']],
  ['ped_cold_musco_solution', '1', '', '10', ['每次 2.5 mL，每日 2 次', '一天總量 4～5.33 mL']], ['ped_cold_musco_solution', '2', '', '', ['每次 2.5 mL，每日 3 次']], ['ped_cold_musco_solution', '5', '', '', ['每次 5 mL，每日 3 次']], ['ped_cold_musco_solution', '10', '', '', ['每次 10 mL，每日 3 次']],
  ['ped_cold_muco', '4', '', '16', ['一天總量 24 mL，分 3 次']],
  ...['ped_cold_peace_syrup', 'spiz_01', 'ped_cold_tongbi'].flatMap(id => [[id, '0', '5', '', ['X']], [id, '0', '6', '', ['每次 1.25 mL']], [id, '1', '11', '', ['每次 1.25 mL']], [id, '2', '', '', ['每次 2.5 mL']], [id, '5', '', '', ['每次 2.5 mL']], [id, '6', '', '', ['每次 5 mL']], [id, '12', '', '', ['每次 10 mL']]]),
  ['ped_cold_triprolidine_pse', '5', '', '', ['X']], ['ped_cold_triprolidine_pse', '6', '', '', ['每次 5 mL']], ['ped_cold_triprolidine_pse', '11', '', '', ['每次 5 mL']], ['ped_cold_triprolidine_pse', '12', '', '', ['每次 10 mL']],
  ['ped_cold_cypromin', '1', '11', '11', ['X']], ['ped_cold_cypromin', '2', '', '12', ['每次 5 mL，每日 2～3 次；每日最多 30 mL', '每次 3 mL', '一天最多 15 mL']], ['ped_cold_cypromin', '6', '', '', ['X']], ['ped_cold_cypromin', '7', '', '', ['每次 10 mL，每日 2～3 次；每日最多 40 mL', '?kg', '?kg']], ['ped_cold_cypromin', '14', '', '', ['每次 10 mL，每日 3 次；每日最多 80 mL', '?kg', '?kg']],
  ['ped_cold_cetirizine', '2', '11', '', ['X']], ['ped_cold_cetirizine', '3', '', '', ['每次 5 mL 每日一次，或早晚各 2.5 mL（每日總量 5 mL）']], ['ped_cold_cetirizine', '6', '', '', ['每次 10 mL（10 mg），每日一次']],
  ['ped_cold_levocetirizine', '5', '', '', ['X']], ['ped_cold_levocetirizine', '6', '', '', ['每次 5 mL（2.5 mg），每日一次']], ['ped_cold_levocetirizine', '11', '', '', ['每次 5 mL（2.5 mg），每日一次']], ['ped_cold_levocetirizine', '12', '', '', ['每次 10 mL（5 mg），每日一次']],
  ...['ped_cold_mintapp_syrup', 'ped_cold_loratadine'].flatMap(id => [[id, '1', '11', '12', ['X']], [id, '2', '', '12', ['每日 5 mL']], [id, '8', '', '30', ['每日 5 mL']], [id, '8', '', '30.1', ['每日 10 mL']], [id, '12', '', '29', ['每日 10 mL']]]),
  ['ped_asthma_meptin_liquid', '0', '11', '', ['依體重計算（請輸入體重）', '?kg']], ['ped_asthma_meptin_liquid', '1', '', '10', ['依體重計算（請輸入體重）', '每次 2.5 mL']], ['ped_asthma_meptin_liquid', '3', '', '14', ['依體重計算（請輸入體重）', '每次 3.5 mL']], ['ped_asthma_meptin_liquid', '6', '', '20', ['每次 5 mL（成人每次 10 mL）']],
  ['ped_cold_exdila_liquid', '5', '', '18', ['依體重計算（請輸入體重）', '每次 4.5 mL']], ['ped_cold_exdila_liquid', '6', '', '20', ['每次 5 mL']],
  ...['wempty_suspension', 'ped_gi_domperidone'].flatMap(id => [[id, '3', '', '14', ['每次 3.5 mL']], [id, '10', '', '40', ['每次 10 mL']], [id, '10', '', '50', ['OVER']], [id, '13', '', '34', ['每次 8.5 mL']], [id, '12', '', '36', ['每次 10 mL，每日最多 3 次']], [id, '12', '', '35', ['none']], [id, '5', '', '', ['none', '?kg']]]),
  ['ped_diarrhea_hidrasec', '0', '2', '5', ['X']], ['ped_diarrhea_hidrasec', '0', '3', '6', ['每次 9 mg']], ['ped_diarrhea_hidrasec', '13', '', '45', ['每次 60 mg']],
  ['ped_gi_pecolin_suspension', '2', '11', '', ['X']], ['ped_gi_pecolin_suspension', '3', '', '', ['每次 7.5 mL']], ['ped_gi_pecolin_suspension', '6', '', '', ['每次 15 mL']], ['ped_gi_pecolin_suspension', '12', '', '', ['每次 30 mL']],
  ['lecotin_solution', '1', '11', '12', ['X']], ['lecotin_solution', '2', '', '12.5', ['依體重試算（須經醫師指示使用）', '每次 5 mL', '每次 2.5 mL']],
  ['smecta_1', '1', '11', '', ['X']], ['smecta_1', '2', '', '', ['每日 2～3 包（全天總量），分 3 次']],
  ['motion_sickness_meds_2', '5', '', '', ['X']], ['motion_sickness_meds_2', '6', '', '', ['每次 8 mL']], ['motion_sickness_meds_2', '11', '', '', ['每次 8 mL']], ['motion_sickness_meds_2', '12', '', '', ['每次 16 mL']],
  ['kidsolone_oral_solution', '4', '', '16', []]
];

test('每支藥的分界與代表值符合手算預期', () => {
  for (const [id, y, m, w, want] of CASES) assert.deepEqual(show(id, y, m, w), want, `${id} ${y}歲${m}月 ${w}kg`);
});
test('每支藥都有測試案例', () => {
  const seen = new Set(CASES.map(c => c[0]));
  assert.deepEqual(data.drugs.map(d => d.id).filter(id => !seen.has(id)), []);
});
test('無效輸入一律不給用量', () => {
  for (const [y, m, w] of [['-1', '', '10'], ['0.3', '', '5'], ['19', '', ''], ['2', '12', ''], ['2', '-1', ''], ['2', '1.5', ''], ['5', '', '0'], ['5', '', '-10'], ['5', '', '1.9'], ['5', '', '100.1'], ['abc', '', '10'], ['5', '', '1e1']]) {
    const i = inp(y, m, w);
    assert.equal(i.valid, false, `${y}/${m}/${w}`);
    for (const d of data.drugs) assert.deepEqual(C.evaluate(d, i).blocks, [], d.id);
  }
  assert.equal(C.parseInputs({ years: '', months: '', weight: '8' }, { years: true }).valid, false); // 瀏覽器無法解析的「-」
});
test('空白、小數與邊界輸入', () => {
  assert.deepEqual([inp('', '', '').age, inp('', '', '').kg, inp('', '', '').valid], [null, null, true]);
  assert.deepEqual([inp('2', '11', '').age, inp('0', '0', '').age, inp('18', '', '').age], [35, 0, 216]);
  assert.deepEqual([inp('', '', '2').kg, inp('', '', '100').kg, inp('', '', '12.35').kg], [2, 100, 12.35]);
});
test('只填 0 歲且用量依月齡不同時，要求補月數', () => {
  assert.deepEqual(show('ibuprofen_sol', '0', '', '7'), ['needMonths']);
  assert.deepEqual(show('ped_cold_peace_syrup', '0', '', ''), ['needMonths']);
  assert.deepEqual(show('antiphen', '0', '', ''), ['X', '?kg']); // 分界都在 1 歲以上，不需要月數
});
test('只填體重：有年齡限制的藥都先提醒補年齡', () => {
  for (const d of data.drugs) {
    const limited = !!(d.ageRange && d.ageRange.from) || (d.age ? d.age.rows.some(r => r.stop) : false);
    const r = C.evaluate(d, inp('', '', '20'));
    if (limited) assert.equal(r.blocks[0].kind, 'needAge', d.id);
    assert.ok(r.blocks.length || d.noAgeTable, `${d.id} 不可以空白`);
  }
});
test('完成事件只在真的得到用量時成立', () => {
  const has = (id, y, m, w) => C.evaluate(D[id], inp(y, m, w)).hasDose;
  assert.equal(has('antiphen', '4', '', ''), true);
  assert.equal(has('antiphen', '1', '', '10'), false); // 停用年齡
  assert.equal(has('ped_cold_loratadine', '5', '', ''), false); // 缺體重，兩列都可能
  assert.equal(has('ped_cold_muco', '5', '', ''), false);
  assert.equal(has('ped_cold_muco', '5', '', '18'), true);
});
test('處方核對', () => {
  const rx = (id, y, w, dose, times) => C.checkRx(D[id], inp(y, '', w), dose, times);
  const v = r => r.rows.map(x => x.verdict);
  assert.deepEqual(v(rx('ped_cold_cetirizine', '4', '', '2.5', '2')), ['ok', 'ok']); // 仿單允許早晚各 2.5 mL
  assert.deepEqual(v(rx('ped_cold_cetirizine', '4', '', '5', '2')), ['ok', 'high']);
  assert.deepEqual(v(rx('ped_cold_levocetirizine', '7', '', '10', '1')), ['high', 'high']);
  const a = rx('antiphen', '4', '16', '8', '4'); // 8 mL = 192 mg = 12 mg/kg；一天 768 mg = 48 mg/kg
  assert.deepEqual([a.doseMass, a.dosePerKg, a.dayMass, a.dayPerKg], [192, 12, 768, 48]);
  const k = rx('kidsolone_oral_solution', '4', '16', '5', '3'); // 15 mg/天 ÷ 16 = 0.94 mg/kg/day，在 0.14～2 內
  assert.deepEqual(v(k), ['ok']);
  const p = rx('ped_asthma_meptin_liquid', '3', '14', '3.5', '2');
  assert.deepEqual([p.massUnit, p.doseMass, p.dosePerKg], ['μg', 17.5, 1.25]);
  for (const [d, t] of [['0', '3'], ['-1', '3'], ['5', '9'], ['5', '0'], ['5', '2.5'], ['x', '']]) assert.notEqual(rx('antiphen', '4', '16', d, t).error, '', `${d}x${t}`);
  assert.notEqual(C.checkRx(D.antiphen, inp('0.5', '', '16'), '5', '3').error, '');
  assert.equal(rx('smecta_1', '3', '', '1', '3').unit, '包');
  assert.equal(rx('ped_diarrhea_hidrasec', '3', '14', '20', '3').unit, 'mg');
});
test('依據標籤不把非仿單速算標成仿單', () => {
  assert.equal(C.basis(D.ped_cold_cypromin.weight[0]), '圖卡參考');
  assert.equal(C.basis(D.wempty_suspension.weight[0]), '依體重（食藥署公告）');
  assert.equal(C.basis(D.ibuprofen_sol.weight[0]), '依體重（仿單）');
});
test('同成分提醒與搜尋', () => {
  const same = id => C.sameIngredient(D[id], data.drugs).map(d => d.id).sort();
  assert.deepEqual(same('ibuprofen_sol'), ['idofen_suspension', 'macsafe_suspension']);
  assert.deepEqual(same('ped_cold_peace_syrup'), ['ped_cold_tongbi', 'ped_cold_triprolidine_pse', 'spiz_01']);
  assert.deepEqual(same('ped_cold_cetirizine'), []);
  assert.deepEqual(C.search(data.drugs, 'anti-phen').map(d => d.id), ['antiphen']);
  assert.deepEqual(C.search(data.drugs, '驅異樂').map(d => d.id), ['ped_cold_levocetirizine']);
  assert.equal(C.search(data.drugs, 'zzz').length, 0);
});
test('資料完整性', () => {
  const allow = fs.readFileSync(path.join(root, 'config/pages-allowlist.json'), 'utf8');
  assert.ok(allow.includes('"js/ped-dose-core.js"'));
  assert.equal(new Set(data.drugs.map(d => d.id)).size, data.drugs.length);
  for (const d of data.drugs) {
    assert.ok(fs.existsSync(path.join(root, C.cardUrl(d))), `${d.id} 圖卡頁存在`);
    assert.ok(fs.existsSync(path.join(root, d.image)), `${d.id} 圖片存在`);
    assert.ok(d.refs.length && d.license.length, d.id);
    for (const l of d.license) assert.match(l, /^(衛署|衛部|內衛)藥[製輸]字第\d{6}號$/);
    for (const r of d.weight || []) assert.ok(['public', 'doctor', 'pharmacist'].includes(r.audience) && r.source, d.id);
    const rows = d.age && !d.age.rowMatch && !d.age.rows.some(r => r.kgTo || r.kgFromExcl) ? [...d.age.rows].sort((a, b) => a.from - b.from) : [];
    rows.forEach((r, i) => i && assert.equal(rows[i - 1].to, r.from, `${d.id} 年齡分組沒有空隙或重疊`));
  }
});
test('頁面靜態內容與資料快取版號同步', () => {
  const html = fs.readFileSync(path.join(root, 'ped-dose-calculator.html'), 'utf8').replace(/\r\n/g, '\n');
  assert.equal(render(html, raw), html, '請執行 node tests/ped-dose/build-static.cjs');
  assert.notEqual(render(html, raw.replace('每次 20～30 mL', '每次 21～30 mL')).match(/data-src="[^"]+"/)[0], html.match(/data-src="[^"]+"/)[0], '資料一改，快取版號就要變');
});

test('含 Triprolidine 的處方藥水：2 歲以下顯示嚴重傷害警語，毫升數不變', () => {
  const list = JSON.parse(require('node:fs').readFileSync(require('node:path').join(__dirname, '../../data/ped-dose.json'), 'utf8')).drugs;
  for (const id of ['ped_cold_peace_syrup', 'ped_cold_tongbi', 'spiz_01']) {
    const d = list.find(x => x.id === id);
    assert.match(d.notes[0], /2 歲以下.*嚴重傷害.*6 歲以下應謹慎使用/, id);
    const row = d.age.rows.find(r => r.from === 6 && r.to === 24);
    assert.equal(row.dose, '每次 1.25 mL', id);
    assert.match(row.caution, /2 歲以下.*嚴重傷害.*醫師評估/, id);
  }
});

// 畫面只給一個建議用量；預期值依各藥用量表與公式手算
test('單一建議用量：代表案例', () => {
  const list = JSON.parse(require('node:fs').readFileSync(require('node:path').join(__dirname, '../../data/ped-dose.json'), 'utf8')).drugs;
  const p = (id, y, w) => C.primary(list.find(d => d.id === id), C.parseInputs({ years: y, months: '', weight: w }, {}));
  const cases = [
    ['antiphen', '4', '15', 'dose', '每次 5～7.5 mL'],
    ['antiphen', '1', '10', 'stop', '請洽醫師診治'],
    ['ped_cold_cypromin', '4', '16', 'dose', '每次 5 mL，每日 2～3 次；每日最多 30 mL'],
    ['ibuprofen_sol', '4', '16', 'dose', '每次 4～8 mL'],
    ['idofen_suspension', '4', '16', 'dose', '每次 4～8 mL'],
    ['ped_asthma_meptin_liquid', '4', '16', 'dose', '每次 4 mL'],
    ['ped_asthma_meptin_liquid', '4', '12', 'dose', '每次 3 mL'],
    ['ped_asthma_meptin_liquid', '6', '', 'dose', '每次 5 mL（成人每次 10 mL）'],
    ['ped_cold_exdila_liquid', '4', '16', 'dose', '每次 4 mL'],
    ['lecotin_solution', '4', '16', 'dose', '第一次 6.4 mL'],
    ['smecta_1', '4', '', 'dose', '每日 2～3 包（全天總量），分 3 次'],
    ['ped_cold_secorine', '4', '16', 'stop', '先由醫師診治'],
  ];
  for (const [id, y, w, kind, big] of cases) { const r = p(id, y, w); assert.deepEqual([r.kind, r.big], [kind, big], `${id} ${y} ${w}`); }
  assert.deepEqual(p('ibuprofen_sol', '4', '16').sub, ['體溫 39°C 以下：每次 4 mL', '體溫 39°C 以上：每次 8 mL', '一天最多 32 mL。']);
  const cyp = p('ped_cold_cypromin', '4', '16').sub;
  assert.match(cyp[0], /氣喘.*禁用.*6 歲以下應謹慎/);
  assert.equal(cyp[1], '每 8～12 小時一次。');
  assert.match(cyp[2], /^照體重換算，一天最多 20 mL，以較少的為準。.*成人用法/);
  assert.match(p('ped_cold_cypromin', '8', '').sub[0], /氣喘.*禁用/);
  assert.equal(p('ped_cold_cypromin', '1', '10').kind, 'stop');
  assert.equal(p('ped_asthma_meptin_liquid', '4', '').kind, 'needWeight'); // 仿單未滿 6 歲只依體重
  // 仿單第 3.1.1 節體重對照表
  for (const [kg, ml] of [[4, 1], [6, 1.5], [8, 2], [10, 2.5], [12, 3], [14, 3.5], [16, 4], [18, 4.5], [20, 5]]) assert.equal(p('ped_asthma_meptin_liquid', '3', String(kg)).big, `每次 ${ml} mL`);
  assert.deepEqual(p('lecotin_solution', '4', '16').sub, ['之後再腹瀉，加服：每次 3.2 mL', '2 歲以上、未滿 6 歲：須經醫師指示使用。']);
  assert.equal(p('wempty_suspension', '10', '50').kind, 'over');
  assert.equal(p('ibuprofen_sol', '', '16').kind, 'needAge');
  assert.equal(p('ibuprofen_sol', '4', '').kind, 'needWeight');
  assert.equal(p('ped_cold_loratadine', '5', '').kind, 'needWeight');
});

test('單一建議用量：停用年齡絕不給毫升數，也不出現醫師分享劑量或速算', () => {
  const list = JSON.parse(require('node:fs').readFileSync(require('node:path').join(__dirname, '../../data/ped-dose.json'), 'utf8')).drugs;
  for (const d of list) for (let m = 0; m <= 216; m += 1) for (const w of ['', '5', '12', '20', '35', '41', '80']) {
    const i = C.parseInputs({ years: String(Math.floor(m / 12)), months: String(m % 12), weight: w }, {});
    const e = C.evaluate(d, i), r = C.primary(d, i, e), at = `${d.id} ${m} 月 ${w}kg`;
    if (e.blocks.length) assert.ok(r, at + ' 不可空白');
    if (e.stopped) assert.equal(r.kind, 'stop', at);
    if (r && r.kind === 'dose') assert.ok(!/醫師分享|速算/.test(JSON.stringify(r)), at);
  }
});

// 藥師 2027-01-02 指定的界線與文字；成人量取自各仿單（莫喀取自同成分、同濃度的 048290、025309）
test('體重偏高：改用固定劑量並顯示指定文字', () => {
  const p = (id, y, w) => C.primary(D[id], inp(y, '', w));
  const A = '體重偏高，直接服用成人劑量', B = '體重偏高，服用六歲以下建議劑量上限';
  const cases = [
    // 剛好在界線上仍照公斤數，超過才改
    ['lecotin_solution', '11', '50', '第一次 20 mL', null], ['lecotin_solution', '11', '50.1', '第一次 20 mL', A], ['lecotin_solution', '15', '90', '第一次 20 mL', A],
    ['ped_asthma_meptin_liquid', '5', '20', '每次 5 mL', null], ['ped_asthma_meptin_liquid', '5', '25', '每次 5 mL', B],
    ['ped_cold_exdila_liquid', '5', '20', '每次 5 mL', null], ['ped_cold_exdila_liquid', '5', '25', '每次 5 mL', B],
    ['ibuprofen_sol', '11', '40', '每次 10～20 mL', null], ['ibuprofen_sol', '11', '45', '每次 20 mL', A], ['ibuprofen_sol', '14', '50', '每次 20 mL', A],
    ['idofen_suspension', '11', '40', '每次 10～20 mL', null], ['idofen_suspension', '11', '45', '每次 20 mL', A],
    ['ped_cold_muco', '11', '50', '一天總量 75 mL，分 3 次', null], ['ped_cold_muco', '15', '60', '每次 25 mL，一天 3 次', A]
  ];
  for (const [id, y, w, big, note] of cases) {
    const r = p(id, y, w), at = `${id} ${y} 歲 ${w} kg`;
    assert.deepEqual([r.kind, r.big], ['dose', big], at);
    if (note) assert.equal(r.sub[0], note, at); else assert.ok(!r.sub.join('').includes('體重偏高'), at);
  }
  assert.equal(p('lecotin_solution', '11', '60').sub[1], '之後再腹瀉，加服：每次 10 mL');
  assert.deepEqual(p('ibuprofen_sol', '11', '45').sub, [A, '一天最多 90 mL。']);
  assert.deepEqual(p('ibuprofen_sol', '11', '70').sub, [A, '一天最多 120 mL。']); // 仿單每日 2400 mg
  assert.equal(p('ibuprofen_sol', '12', '40').kind, 'stop');
  assert.equal(p('ibuprofen_sol', '', '45').kind, 'needAge');
  assert.ok(!/體重偏高/.test(JSON.stringify(p('ped_asthma_meptin_liquid', '6', '30'))));
  const v = (id, y, w, d, t) => C.checkRx(D[id], inp(y, '', w), d, t).rows.map(x => x.verdict);
  assert.deepEqual(v('ibuprofen_sol', '11', '45', '11.25', '3'), ['ok', 'low', 'ok']); // 符合 39°C 以下、低於 39°C 以上
  assert.deepEqual(v('lecotin_solution', '15', '60', '24', ''), ['high', 'high', 'high']);
});
