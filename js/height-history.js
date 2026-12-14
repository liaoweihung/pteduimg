(() => {
    const root = document.querySelector('#history-height');
    const get = id => root.querySelector('#hh-' + id);
    const sex = get('sex'), birth = get('birth'), date = get('date'), value = get('value');
    const status = get('status'), canvas = get('output').querySelector('canvas');
    const key = 'pteduimg.height.v1';
    const today = () => new Date().toLocaleDateString('sv-SE');
    date.value = birth.max = date.max = today();
    let records = [];

    // Fraction between calendar birthdays, including leap-day births.
    function age(day) {
        const [year, month, d] = birth.value.split('-').map(Number);
        const anniversary = y => Date.UTC(y, month - 1, Math.min(d, new Date(Date.UTC(y, month, 0)).getUTCDate()));
        const t = Date.parse(day);
        let y = Number(day.slice(0, 4));
        if (t < anniversary(y)) y--;
        return y - year + (t - anniversary(y)) / (anniversary(y + 1) - anniversary(y));
    }

    function interpolate(rows, a, p) {
        const i = rows.findIndex(r => r.age_years >= a);
        const hi = rows[i], lo = rows[i - 1];
        const field = 'p' + p;
        if (!lo || hi.age_years === a) return hi.percentiles[field];
        return lo.percentiles[field] + (hi.percentiles[field] - lo.percentiles[field]) *
            (a - lo.age_years) / (hi.age_years - lo.age_years);
    }

    function estimate(rows, {a, h}) {
        const ranks = [3, 15, 25, 50, 75, 85, 97];
        const heights = ranks.map(p => interpolate(rows, a, p));
        if (h < heights[0]) return '低於第 3 百分位';
        if (h > heights.at(-1)) return '高於第 97 百分位';
        const i = Math.max(1, heights.findIndex(v => v >= h));
        const fraction = (h - heights[i - 1]) / (heights[i] - heights[i - 1]);
        return '約第 ' + Math.round(ranks[i - 1] + fraction * (ranks[i] - ranks[i - 1])) + ' 百分位';
    }

    function draw() {
        const rows = window.TAIWAN_CHILD_GROWTH_DATA.data[sex.value].height;
        const points = records.map(r => ({...r, a: age(r.day)}));
        const rank = estimate(rows, points.at(-1));
        get('summary').textContent = '最新身高' + rank.replace('約第', '約為同齡、同性別孩子的第') + '。';
        plot(canvas, rows, points, sex.selectedOptions[0].text + '身高成長曲線', rank);
    }

    function drawExample() {
        const rows = window.TAIWAN_CHILD_GROWTH_DATA.data.boys.height;
        const points = [20, 20, 20, 50, 65, 65].map((p, i) => {
            const a = 7 + i;
            const [low, high] = p < 50 ? [15, 25] : [50, 75];
            const base = interpolate(rows, a, low);
            const h = base + (interpolate(rows, a, high) - base) * (p - low) / (high - low);
            return {a, h, p};
        });
        plot(get('example').querySelector('canvas'), rows, points, '男孩身高示例', '7～12 歲');
        get('example').hidden = false;
    }

    function plot(canvas, rows, points, title, rank) {
        const latest = points.at(-1);
        const example = latest.p !== undefined;
        const start = Math.max(0, Math.floor(points[0].a - .5));
        const end = Math.min(17, Math.ceil(latest.a + .5));
        const ages = [start, ...rows.map(r => r.age_years).filter(a => a > start && a < end), end];
        const lines = [3,15,50,85,97].map(p => ages.map(a => ({a, h: interpolate(rows,a,p)})));
        const all = [...lines.flat(), ...points].map(pt => pt.h);
        const step = Math.max(5, Math.ceil((Math.max(...all) - Math.min(...all)) / 35) * 5);
        const min = Math.floor((Math.min(...all)-1)/step)*step;
        const max = Math.ceil((Math.max(...all)+1)/step)*step;
        const x = a => 34 + (a-start)*266/(end-start);
        const y = h => 335 - (h-min)*240/(max-min);
        canvas.width = 1080;
        canvas.height = 1290;
        const c = canvas.getContext('2d');
        c.scale(3,3);
        c.fillStyle = '#fff';
        c.fillRect(0,0,360,430);
        const ink = '#183a45', accent = '#bc4022';
        function label(text, left, top, size=13, color=ink, align='left', bold=false) {
            c.fillStyle = color;
            c.font = (bold ? 'bold ' : '') + size + 'px sans-serif';
            c.textAlign = align;
            if (example && bold && /^P\d+$/.test(text)) {
                c.strokeStyle = '#fff';
                c.lineWidth = 4;
                c.strokeText(text,left,top);
            }
            c.fillText(text,left,top);
        }
        function line(coords, color, width=1) {
            c.beginPath();
            coords.forEach(([u,v]) => c.lineTo(u,v));
            c.strokeStyle = color;
            c.lineWidth = width;
            c.stroke();
        }
        label(title,10,25,18,ink,'left',true);
        label(rank,350,25,17,accent,'right',true);
        label(example ? '虛構紀錄，每年測量一次' : '最新測量  ' + latest.day + '   ·   ' + latest.h + ' cm',10,51,15,accent);
        label('身高 (cm)',8,78);
        label(example ? '● 示例身高' : '● 孩子的身高',350,78,13,accent,'right');
        for (let h=min; h<=max; h+=step) {
            line([[34,y(h)],[300,y(h)]],'#dce7eb');
            label(h,29,y(h)+4,12,ink,'right');
        }
        for (let a=start; a<=end; a++) {
            if (a !== end && (end-a)%Math.ceil((end-start)/7)) continue;
            label(a,x(a),354,13,ink,'center');
        }
        label('歲',335,354);
        let bottom = 340;
        lines.forEach((pts,i) => {
            const color = ['#627a99','#248378','#07574f','#248378','#627a99'][i];
            c.setLineDash(i===0 || i===4 ? [4,3] : []);
            line(pts.map(pt => [x(pt.a),y(pt.h)]),color,i===2 ? 2 : 1.4);
            c.setLineDash([]);
            const v = y(pts.at(-1).h);
            bottom = Math.min(bottom,v);
            line([[300,v],[309,bottom]],color);
            label(['P3','P15','P50','P85','P97'][i],312,bottom+4,12,color);
            bottom -= 15;
        });
        line(points.map(pt => [x(pt.a),y(pt.h)]),accent,2.6);
        points.forEach(pt => {
            c.beginPath();
            c.arc(x(pt.a),y(pt.h),pt===latest ? 6 : 4.5,0,Math.PI*2);
            c.fillStyle=accent;
            c.fill();
            c.strokeStyle='white';
            c.lineWidth=1.4;
            c.stroke();
            if (example) {
                label('P' + pt.p, x(pt.a)-5, y(pt.h)-13, 13, accent, 'center', true);
            }
        });
        label('資料來源｜國健署《兒童生長曲線摺頁之圖表原始數據》',8,389,12);
        label(example ? '示例不會存入紀錄。新增第一筆後會顯示孩子的曲線。' : '本站繪製・百分位為估算值　產生日期 ' + today(),8,412,12);
    }

    function render() {
        birth.disabled = sex.disabled = Boolean(records.length);
        get('output').hidden = !records.length;
        get('list').replaceChildren();
        if (!records.length) return drawExample();
        get('example').hidden = true;
        draw();
        for (const r of records.slice().reverse()) {
            const row = document.createElement('div');
            const remove = document.createElement('button');
            remove.textContent = '刪除';
            remove.setAttribute('aria-label','刪除 ' + r.day);
            remove.onclick = () => save(records.filter(item => item !== r));
            row.append(r.day + '　·　' + r.h + ' cm', remove);
            get('list').append(row);
        }
    }

    function save(next) {
        records = next;
        status.textContent = '';
        try {
            if (records.length) localStorage.setItem(key,JSON.stringify({sex:sex.value,birth:birth.value,records}));
            else localStorage.removeItem(key);
        } catch {
            status.textContent = '瀏覽器無法更新本機紀錄，重新開啟時可能仍會顯示舊資料。';
        }
        if (!records.length) root.querySelector('form').reset();
        value.value = '';
        date.value = today();
        render();
    }

    root.querySelector('form').onsubmit = event => {
        event.preventDefault();
        const day = date.value;
        if (age(day)<0 || age(day)>17) {
            status.textContent = '測量日期須介於出生當天與滿 17 歲當天之間。';
            return;
        }
        if (records.some(r => r.day===day)) {
            status.textContent = '當天已有紀錄，請先刪除該筆再新增。';
            return;
        }
        save([...records,{day,h:value.valueAsNumber}].sort((a,b)=>a.day.localeCompare(b.day)));
    };
    get('clear').onclick = () => {
        if (confirm('清除此瀏覽器保存的生日、性別與所有身高紀錄？')) save([]);
    };
    get('save').onclick = () => {
        draw();
        const link = document.createElement('a');
        link.download = 'height-' + today() + '.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
    };
    try {
        const stored = JSON.parse(localStorage.getItem(key));
        if (stored) {
            birth.value = stored.birth;
            sex.value = stored.sex;
            records = stored.records;
        }
        render();
    } catch {
        status.textContent = '無法讀取本機紀錄。';
    }
})();
