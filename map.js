// ===== マップ（index.html の後に読み込む） C109の机の配置を内蔵 =====
const PRI_COLORS = { 1: '#d62828', 2: '#f77f00', 3: '#1d6fd1', 4: '#8a5a2b' };

// ブロック：[文字の並び, 横の位置…]と、下から順の段 [下端, 上端, 机の行数]
// 壁：[開始番号, 終了番号, x1, y1, x2, y2]
const E = [[596,528,7],[515,437,8],[404,326,8],[314,245,7]];
const Ee = [[596,528,7],[515,456,6],[385,326,6],[314,245,7]];
const Es = [[572,528,5],[515,446,7],[391,323,7],[314,265,5]];
const Wo = [[822,758,6],[737,660,7],[646,579,6],[563,489,7]];
const Wu = [[462,344,11],[326,248,7],[231,142,8]];
const S23 = [[601,466,9],[427,320,7],[289,182,7]], S22 = [[601,466,9],[427,320,7],[289,199,6]], S21 = [[601,466,9],[427,320,7],[289,212,5]];
const SEGS7 = [[459,327,12],[296,163,12]], SEGL = [[781,649,12],[624,492,12]], SEGS = [[770,649,11],[624,492,12]];
const row = (names, xs, segs) => [...names].map((n, i) => [n, xs[i], segs]);

const MAPS = {
  '東7': { view: [95, 105, 590, 710], blocks: [
      ...row('MLKJIHGFEDCB', [178,219,258,298,351,389,427,482,520,558,595,633], SEGS7),
      ...row('WVUT', [178,219,258,298], SEGL), ...row('SRQ', [351,391,430], SEGS),
      ...row('PO', [482,520], [[624,492,12]]), ['N', 557, [[558,492,6]]]],
    wall: ['A', [[1,4,476,787,502,747],[5,8,510,734,537,692],[9,11,569,641,584,615],[12,15,603,590,627,553],[16,18,641,531,656,503],
      [19,22,501,126,449,126],[23,26,338,126,286,126],[27,30,256,126,206,126],[31,34,179,126,128,126],
      [35,38,121,548,121,596],[39,42,121,616,121,661],[43,44,121,682,121,697],[45,48,121,740,121,785]]] },
  '東123': { view: [40, 185, 1235, 430], blocks: [
      ['イ',1215,Ee], ...row('ウエオカキク', [1186,1157,1128,1100,1072,1044], E), ...row('ケコサシ', [1000,971,943,915], E), ['ス',877,Es],
      ['セ',836,Es], ...row('ソタチツテト', [807,778,750,722,694,665], E), ...row('ナニヌネ', [621,592,564,535], E), ['ノ',505,Es], ['ハ',463,Es],
      ...row('ヒフヘホマミム', [420,392,364,336,308,281,253], E), ...row('メモヤ', [199,170,141], E), ['ユ',112,Ee]],
    wall: ['ア', [[1,3,1252,569,1252,546],[4,7,1255,518,1255,485],[8,11,1252,466,1252,433],[12,15,1252,374,1252,341],[16,19,1255,322,1255,290],[20,22,1252,263,1252,240],
      [23,24,1209,214,1198,214],[25,25,1183,214,1183,214],[26,27,1165,214,1154,214],[28,29,1139,214,1128,214],[30,32,1102,201,1082,201],[33,34,978,214,967,214],
      [35,37,948,214,927,214],[38,39,906,214,895,214],[40,41,818,214,807,214],[42,44,788,214,767,214],[45,46,749,214,738,214],[47,49,712,201,691,201],
      [50,51,586,214,575,214],[52,54,558,214,537,214],[55,56,516,214,505,214],[57,58,415,214,404,214],[59,61,383,214,362,214],[62,63,339,214,328,214],
      [64,66,315,201,294,201],[67,68,185,214,174,214],[69,70,157,214,146,214],[71,71,130,214,130,214],[72,73,115,214,105,214],
      [74,76,65,244,65,265],[77,80,58,290,58,322],[81,84,65,341,65,374],[85,88,65,433,65,466],[89,92,58,485,58,518],[93,95,65,546,65,569]]] },
  '西12': { view: [80, 80, 1155, 795], blocks: [
      ...row('いうえおか', [1167,1125,1083,1041,999], Wo), ...row('きくけこさ', [1167,1125,1083,1041,999], Wu),
      ...row('しす', [959,918], [[312,248,5],[231,142,8]]), ...row('せそたち', [876,834,780,737], [[320,248,6],[231,142,8]]),
      ...row('つてとな', [580,537,481,440], [[320,248,6],[231,142,8]]), ...row('にぬ', [399,357], [[312,248,5],[231,142,8]]),
      ...row('ねのはひふ', [321,280,238,196,155], Wu), ...row('へほまみむ', [321,279,237,196,154], Wo)],
    wall: ['', []] },
  '南12': { view: [65, 120, 1180, 540], blocks: [
      ...row('bcd', [1165,1115,1058], S23), ...row('efg', [1004,950,895], S21), ...row('hi', [817,763], S22),
      ...row('jklmn', [710,630,582,533,485], S23), ...row('opqrst', [420,370,317,250,200,148], S22)],
    wall: ['a', [[1,4,1140,656,1197,656],[5,7,1230,570,1230,535],[8,10,1230,505,1230,475],[11,12,1230,450,1230,435],[13,16,1230,345,1230,298],
      [17,19,1230,268,1230,230],[20,20,1230,188,1230,188],[21,22,1158,139,1142,139],[23,26,1110,139,1052,139],[27,29,980,160,930,160],
      [30,30,795,139,795,139],[31,32,760,139,744,139],[33,38,558,139,452,139],[39,41,307,139,258,139],[42,42,194,139,194,139],
      [43,44,130,139,114,139],[45,46,80,530,80,545],[47,48,80,575,80,590],[49,50,80,620,80,635],[51,54,542,643,590,643]]] }
};
// 西の壁（西2が「あ」、左右を反転した西1が「め」）
const WA = [[1,15,980,854,1187,854],[16,18,1218,808,1218,775],[19,21,1218,745,1218,705],[22,24,1218,680,1218,645],[25,27,1218,555,1218,522],
  [28,30,1218,420,1218,385],[31,33,1218,305,1218,272],[34,36,1218,245,1218,200],[37,39,1218,170,1218,135],[40,42,1165,103,1135,103],
  [43,45,1100,95,1065,95],[46,48,1025,103,995,103],[49,51,890,103,860,103],[52,54,825,95,790,95],[55,57,745,103,710,103],[58,61,850,354,900,354]];

// すべての机の位置を作る → desks['東7']['B01'] = {x, y}
const desks = {}, labels = {};
for (const [hall, m] of Object.entries(MAPS)) {
  const d = desks[hall] = {};
  labels[hall] = [];
  for (const [name, px, segs] of m.blocks) {
    const x = hall === '東123' ? px - 2.5 : px;   // 図面とのずれを直す
    const total = segs.reduce((s, g) => s + g[2], 0);
    let k = 0;
    for (const [bottom, top, rows] of segs) {
      const h = (bottom - top) / rows;
      for (let i = 0; i < rows; i++) {
        k++;
        const y = bottom - h * (i + 0.5);
        d[name + k] = { x: x + 6.5, y, w: 13, h };                    // 右の列：下から1, 2…
        d[name + (total * 2 + 1 - k)] = { x: x - 6.5, y, w: 13, h };  // 左の列：上から続き
      }
    }
    // ブロックの文字は、段の間でいちばん広いすき間に置く
    let y = segs[0][0] + 12, gap = 0;
    for (let i = 1; i < segs.length; i++) {
      const g = segs[i - 1][1] - segs[i][0];
      if (g > gap) { gap = g; y = segs[i - 1][1] - g / 2; }
    }
    labels[hall].push({ name, x, y });
  }
}
function addWall(hall, name, runs) {
  for (const [from, to, x1, y1, x2, y2] of runs) {
    for (let n = from; n <= to; n++) {
      const t = to === from ? 0 : (n - from) / (to - from);
      desks[hall][name + n] = { x: x1 + (x2 - x1) * t, y: y1 + (y2 - y1) * t, w: 11, h: 11 };
    }
  }
}
for (const [hall, m] of Object.entries(MAPS)) addWall(hall, ...m.wall);
addWall('西12', 'あ', WA);
addWall('西12', 'め', WA.map(([a, b, x1, y1, x2, y2]) => [a, b, 1317 - x1, y1, 1317 - x2, y2]));

// ===== 地図の回転（180度か90度） =====
function rotate(hall, deg) {
  const [vx, vy, vw, vh] = MAPS[hall].view, cx = vx + vw / 2, cy = vy + vh / 2;
  for (const p of [...Object.values(desks[hall]), ...labels[hall]]) {
    const dx = p.x - cx, dy = p.y - cy;
    if (deg === 180) { p.x = cx - dx; p.y = cy - dy; }
    else { p.x = cx - dy; p.y = cy + dx; [p.w, p.h] = [p.h, p.w]; }   // 右に90度
  }
  if (deg === 90) MAPS[hall].view = [cx - vh / 2, cy - vw / 2, vh, vw];
}
rotate('東123', 180);
rotate('西12', 180);
rotate('南12', 90);
addWall('西12', 'め', WA.map(([a, b, x1, y1, x2, y2]) => [a, b, 1317 - x1, y1, 1317 - x2, y2]));

// 見た目と画面
document.head.append(el('style', { textContent: `
  #mapDlg { width: 100vw; height: 100vh; height: 100dvh; max-width: 100vw; max-height: 100dvh; border-radius: 0; }
  #mapDlg[open] { display: flex; flex-direction: column; }
  .mapBar { display: flex; flex-wrap: wrap; gap: 4px; padding: 6px; align-items: center; }
  .mapBar select { width: auto; }
  #mapStage { flex: 1; overflow: auto; background: #dbe6f8; touch-action: pan-x pan-y; }
  #mapStage svg { display: block; height: auto; font-weight: bold; text-anchor: middle; dominant-baseline: central; }
  #mapStage .num { display: none; fill: #13343b; font-size: 5.5px; }
  #mapStage svg.close .num { display: inline; }
`}));
document.body.append(el('dialog', { id: 'mapDlg', innerHTML: `
  <div class="mapBar">
    <select id="mapHall"></select>
    <button type="button" class="small" id="mapOut">－</button>
    <button type="button" class="small" id="mapIn">＋</button>
    <button type="button" class="small" id="mapClose">✕ 閉じる</button>
  </div>
  <div class="mapBar"><span id="mapMsg"></span></div>
  <div id="mapStage"></div>
` }));
Object.keys(MAPS).forEach(h => $('mapHall').append(new Option(h, h)));

let mapZoom = 1, mapFocus = null;
const groupOf = h => !h ? '' : h === '東7' ? '東7' : h[0] === '東' ? '東123' : h[0] + '12';

// 机を a と b の半分に分ける（a は番号が小さい側）
function halfOf(hall, key, side) {
  const d = desks[hall], p = d[key], n = Number(key.slice(1));
  const next = d[key[0] + (n + 1)], prev = d[key[0] + (n - 1)];
  let axis = p.w === 13 ? 'y' : 'x';   // 島の机
  if (p.w === p.h) {                   // 壁の机は、隣の机がある向きで分ける
    const q = next && Math.hypot(next.x - p.x, next.y - p.y) < 30 ? next : prev;
    axis = q && Math.abs(q.x - p.x) > Math.abs(q.y - p.y) ? 'x' : 'y';
  }
  let step = next ? next[axis] - p[axis] : 0;
  if (Math.abs(step) < 1 || Math.abs(step) > 30) step = prev ? p[axis] - prev[axis] : 1;
  const sign = (step < 0 ? -1 : 1) * (side === 'a' ? -1 : 1);
  const size = axis === 'x' ? 'w' : 'h';
  return { ...p, [size]: p[size] / 2, [axis]: p[axis] + sign * p[size] / 4 };
}

// サークルの配置から、地図上の机を探す
function deskOf(it) {
  const { rank, rest } = placeKey(it);
  const hall = groupOf(HALL_ORDER[rank]);
  const m = rest.match(/^(\D)0*(\d+)([a-z]*)/i);
  if (!hall || !m) return { hall, desk: null };
  let c = m[1];
  if (hall === '東7') c = c.toUpperCase();
  else if (hall === '南12') c = c.toLowerCase();
  else if (hall === '西12') c = c.replace(/[ァ-ヶ]/, k => String.fromCharCode(k.charCodeAt(0) - 96));
  else c = c.replace(/[ぁ-ゖ]/, k => String.fromCharCode(k.charCodeAt(0) + 96));
  const key = c + m[2], side = m[3].toLowerCase();
  if (!desks[hall][key]) return { hall, desk: null };
  // a か b だけならその半分、ab や指定なしなら机の真ん中
  return { hall, desk: side === 'a' || side === 'b' ? halfOf(hall, key, side) : desks[hall][key] };
}

function drawMap() {
  const hall = $('mapHall').value, [vx, vy, vw, vh] = MAPS[hall].view;
  let list = items.filter(it => deskOf(it).hall === hall && (it.day || '') === mapDay);
  if (sorts[sortNo].fn) list = list.sort(sorts[sortNo].fn);   // 今の「並び」の順に回る
  const found = list.filter(it => deskOf(it).desk), lost = list.filter(it => !deskOf(it).desk);

    // ほしい度の高い順に、サークルと机の場所を用意する
  const spots = found.map(it => [it, deskOf(it).desk]).sort((a, b) => (a[0].pri || 9) - (b[0].pri || 9));
  const cells = Object.keys(desks[hall]).map(key => ['a', 'b'].map(side => {
    const p = halfOf(hall, key, side);
    // この半分の机にサークルがあるか
    const hit = spots.find(([, d]) => Math.abs(d.x - p.x) <= d.w / 2 && Math.abs(d.y - p.y) <= d.h / 2);
    const color = hit && (PRI_COLORS[hit[0].pri] || '#777');
    return `<g ${hit ? `data-i="${items.indexOf(hit[0])}"` : ''}>` +
      `<rect class="desk" x="${p.x - p.w / 2 + .3}" y="${p.y - p.h / 2 + .3}" width="${p.w - .6}" height="${p.h - .6}" rx="1" ${hit ? `style="fill:${color}; stroke:${color}"` : ''}/>` +
      `<text class="num" x="${p.x}" y="${p.y}" ${hit ? 'style="fill:#fff"' : ''}>${key.slice(1).padStart(2, '0')}${side}</text></g>`;
  }).join('')).join('');
  const badges = labels[hall].map(l =>
    `<circle class="badge" cx="${l.x}" cy="${l.y}" r="11"/><text class="bname" x="${l.x}" y="${l.y}">${l.name}</text>`).join('');
  // カードの「マップ」から開いたサークルだけ、円で囲む
  const f = mapFocus && deskOf(mapFocus).desk;
  const pins = f ? `<circle cx="${f.x}" cy="${f.y}" r="11" fill="none" stroke="#ffb703" stroke-width="2" pointer-events="none"/>` : '';

  $('mapStage').innerHTML = `<svg viewBox="${vx} ${vy} ${vw} ${vh}" style="width:${mapZoom * 100}%; height:${mapZoom * 100}%" class="${mapZoom >= 2.5 ? 'close' : ''}">` +
    cells + badges + pins + '</svg>';
  if (lost.length) $('mapMsg').textContent = '場所が不明：' + lost.map(it => `${it.name}（${it.space || '配置なし'}）`).join('、');
    showInfo(mapFocus);
}

// 画面の中心を保ったまま拡大縮小する
// (cx, cy) の位置を中心に拡大縮小する（省略すると画面の中心）
function setZoom(z, cx, cy) {
  const s = $('mapStage'), svg = s.firstChild, box = s.getBoundingClientRect();
  const x = cx === undefined ? s.clientWidth / 2 : cx - box.left;
  const y = cy === undefined ? s.clientHeight / 2 : cy - box.top;
  const next = Math.min(8, Math.max(1, z)), k = next / mapZoom;
  const px = s.scrollLeft + x, py = s.scrollTop + y;
  mapZoom = next;
  // 地図は作り直さず、大きさだけ変える
  svg.style.width = svg.style.height = mapZoom * 100 + '%';
  svg.classList.toggle('close', mapZoom >= 2.5);
  s.scrollLeft = px * k - x;
  s.scrollTop = py * k - y;
}

// it を渡すと、そのサークルの場所を開く
function openMap(it) {
  mapFocus = it || null;
  mapDay = it ? it.day || '' : day || '1';
  showDay();
  mapZoom = it ? 3 : 1;
  const hall = it ? deskOf(it).hall : groupOf(area);
  if (MAPS[hall]) $('mapHall').value = hall;
  $('mapMsg').textContent = '';
  $('mapDlg').showModal();
  drawMap();
  const p = it && deskOf(it).desk;
  if (!p) { $('mapStage').scrollTo(0, 0); return; }
  const s = $('mapStage'), [vx, vy, vw, vh] = MAPS[hall].view, svg = s.firstChild;
  const k = Math.min(svg.clientWidth / vw, svg.clientHeight / vh);   // 図の倍率
  const left = (svg.clientWidth - vw * k) / 2, top = (svg.clientHeight - vh * k) / 2;   // 余白
  s.scrollLeft = left + (p.x - vx) * k - s.clientWidth / 2;
  s.scrollTop = top + (p.y - vy) * k - s.clientHeight / 2;
}

$('mapStage').onclick = e => {
  const g = e.target.closest('g[data-i]');
  if (g) showInfo(items[g.dataset.i]);
};
// PC：マウスホイールで拡大縮小
$('mapStage').onwheel = e => {
  e.preventDefault();
  setZoom(mapZoom * Math.exp(-e.deltaY * 0.0015), e.clientX, e.clientY);
};

// スマホ：指2本。動かしている間は見た目だけ拡大し、離したら確定する
let pinch = null;
$('mapStage').ontouchstart = e => {
  if (e.touches.length !== 2) return;
  const [a, b] = e.touches, svg = $('mapStage').firstChild, box = svg.getBoundingClientRect();
  const x = (a.clientX + b.clientX) / 2, y = (a.clientY + b.clientY) / 2;
  pinch = { start: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), x, y, ratio: 1 };
  svg.style.transformOrigin = `${x - box.left}px ${y - box.top}px`;
  svg.style.willChange = 'transform';
};
$('mapStage').ontouchmove = e => {
  if (!pinch || e.touches.length !== 2) return;
  e.preventDefault();
  const [a, b] = e.touches, d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
  pinch.ratio = Math.min(8 / mapZoom, Math.max(1 / mapZoom, d / pinch.start));
  $('mapStage').firstChild.style.transform = `scale(${pinch.ratio})`;
};
$('mapStage').ontouchend = $('mapStage').ontouchcancel = () => {
  if (!pinch) return;
  const svg = $('mapStage').firstChild;
  svg.style.transform = svg.style.willChange = '';
  setZoom(mapZoom * pinch.ratio, pinch.x, pinch.y);
  pinch = null;
};
$('mapHall').onchange = () => { mapFocus = null; $('mapMsg').textContent = ''; drawMap(); };
$('mapIn').onclick = () => setZoom(mapZoom * 1.5);
$('mapOut').onclick = () => setZoom(mapZoom / 1.5);
$('mapClose').onclick = () => $('mapDlg').close();

// 左のパネルの一番下に「マップを開く」ボタンを置く
const openBtn = el('button', { type: 'button', textContent: 'マップを開く' });
openBtn.style.cssText = 'display:block; width:calc(100% - 32px); margin:0 16px 16px;';
openBtn.onclick = () => { drawer.close(); openMap(); };
drawer.append(openBtn);

// ===== 見た目（リストの画面と同じ色を使う） =====
document.head.append(el('style', { textContent: `
  #mapDlg { background: var(--bg); color: var(--text); }
  #mapDlg button, #mapDlg select { background: var(--bg); color: var(--accent); border: 1px solid var(--accent); border-radius: 6px; padding: 6px 14px; }
  #mapStage { margin: 0 8px 8px; border: 1px solid var(--line); border-radius: 8px; background: var(--bg); cursor: grab; user-select: none; }
  #mapStage .desk { fill: var(--card); stroke: var(--accent); stroke-width: .4; }
  #mapStage .num { fill: var(--text); font-size: 4px; }
  #mapStage .badge { fill: var(--accent); }
  #mapStage .bname { fill: var(--on); font-size: 13px; }
  #mapStage g circle { stroke-width: .8; }
`}));
// ===== マウスで押したまま動かすと移動 =====
let hand = null;
$('mapStage').onpointerdown = e => {
  const s = $('mapStage');
  if (e.pointerType === 'mouse' && e.button === 0) hand = { x: e.clientX, y: e.clientY, left: s.scrollLeft, top: s.scrollTop };
};
window.addEventListener('pointermove', e => {
  if (!hand) return;
  $('mapStage').scrollLeft = hand.left - (e.clientX - hand.x);
  $('mapStage').scrollTop = hand.top - (e.clientY - hand.y);
});
window.addEventListener('pointerup', () => hand = null);

// ===== 日にちの切り替え =====
let mapDay = '1';   // ''は未設定
const dayBar = el('div', { className: 'mapBar' });
for (const [value, label] of [['1', '1日目'], ['2', '2日目'], ['3', '3日目'], ['', '未設定']]) {
  const b = el('button', { type: 'button', value, textContent: label });
  b.onclick = () => { mapDay = value; mapFocus = null; $('mapMsg').textContent = ''; showDay(); drawMap(); };
  dayBar.append(b);
}
$('mapDlg').prepend(dayBar);
document.head.append(el('style', { textContent: '#mapDlg button.on { background: var(--accent); color: var(--on); }' }));
function showDay() {   // 選んでいる日のボタンに色を付ける
  [...dayBar.children].forEach(b => b.classList.toggle('on', b.value === mapDay));
}
// ===== 上の欄：左にボタン、右に選んだサークルの画像と名前 =====
const mapThumb = el('img', { id: 'mapThumb', alt: 'お品書き', hidden: true });
const [barDay, barTools, barMsg] = $('mapDlg').querySelectorAll('.mapBar');
const mapHead = el('div', { id: 'mapHead' },
  el('div', { id: 'mapBtns' }, barDay, barTools),
  el('div', { id: 'mapInfo' }, mapThumb, $('mapMsg')));
barMsg.remove();
$('mapDlg').prepend(mapHead);

// it があれば名前と画像を表示する。なければ画像を隠す
function showInfo(it) {
  const photos = !it ? [] : it.images?.length ? it.images : it.image ? [it.image] : [];
  mapThumb.hidden = !photos.length;
  if (photos.length) mapThumb.src = photos[0];
  mapThumb.onclick = () => openZoom(photos, 0);   // 押すと拡大
  $('mapMsg').classList.toggle('big', !!it);
  if (it) $('mapMsg').textContent = `${it.space} ${it.name}`;
}

document.head.append(el('style', { textContent: `
  #mapHead { display: flex; gap: 12px; height: 108px; flex-shrink: 0; padding: 4px 8px; overflow: hidden; }
  #mapBtns { flex-shrink: 0; }
  #mapBtns .mapBar { padding: 3px 0; }
  #mapInfo { flex: 1; min-width: 0; display: flex; flex-direction: row-reverse; align-items: center; gap: 10px; padding-right: 24px;}
  #mapMsg { min-width: 0; text-align: right; }
  #mapThumb { height: 100%; max-width: 120px; object-fit: contain; cursor: zoom-in; }
  #mapMsg { max-height: 100%; overflow: auto; overflow-wrap: anywhere; font-size: .85rem; }
  #mapMsg.big { font-size: 1.6rem; font-weight: bold; }
  @media (max-width: 700px) {   /* スマホは、ボタンの下に表示する */
    #mapHead { flex-direction: column; gap: 4px; height: 178px; }
    #mapInfo { flex: none; height: 72px; }
    #mapMsg.big { font-size: 1.15rem; }
  }
`}));