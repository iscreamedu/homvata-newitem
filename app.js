(function () {
'use strict';

/* ───────────── 상수 ───────────── */
var DEFAULT_SHEETS = { 2026: 'https://docs.google.com/spreadsheets/d/1onC-x2rQ2BrdiiZPLJDxsavqCssFcbX7gU3hXTP9eqY/edit' };
var THEMES = {
  pink:   { name: '핑크',   sw: ['#ffbbc3', '#ff4d7a'], bg1: '#fdf1ea', bg2: '#ffedf1', floor: '#fedfcf', pillFill: '#f9c8b8', pillStroke: '#fff1ea', ftx: '#704135', femph: '#e85053', tagFill: '#ff4d7a', tagStroke: '#d81646', ring: '#ca7550', noteFill: '#fcddde', noteTx: '#a95e61', hash: '#CC0C36', info: '#F5A4A6', bnTx: '#d34880' },
  mint:   { name: '민트',   sw: ['#99dcdc', '#07b179'], bg1: '#eaf9f3', bg2: '#e7f7fa', floor: '#caf0e4', pillFill: '#a7e7d3', pillStroke: '#eefbf6', ftx: '#2c5b52', femph: '#189cab', tagFill: '#07b179', tagStroke: '#018c5e', ring: '#4a8caa', noteFill: '#caecf0', noteTx: '#3c7e6f', hash: '#087a3b', info: '#7dc5d3', bnTx: '#118770' },
  yellow: { name: '옐로',   sw: ['#ffdb93', '#ff7d0c'], bg1: '#fff9e8', bg2: '#fff1da', floor: '#ffebb4', pillFill: '#ffdb93', pillStroke: '#fff8e0', ftx: '#794d34', femph: '#f08000', tagFill: '#ff7d0c', tagStroke: '#df5a12', ring: '#ba8152', noteFill: '#fae4c0', noteTx: '#986c36', hash: '#b04a01', info: '#ecbc6e', bnTx: '#b47c0f' },
  violet: { name: '바이올렛', sw: ['#d4c0ff', '#935ae9'], bg1: '#f3effc', bg2: '#fcebff', floor: '#e2d5fd', pillFill: '#d4c0ff', pillStroke: '#f7f2ff', ftx: '#5c4394', femph: '#ac52ed', tagFill: '#935ae9', tagStroke: '#773dcf', ring: '#6b61c4', noteFill: '#f2d6fd', noteTx: '#995db9', hash: '#612ab5', info: '#dea9f3', bnTx: '#865de6' }
};
var CATS = {
  '캐릭터': ['피부', '표정', '헤어'],
  '의상': ['상의', '하의', '한벌옷', '신발'],
  '코스튬': [],
  '액세서리': ['머리', '얼굴', '눈', '귀', '몸', '가방', '소품'],
  '단짝': [],
  '꾸미기': ['스티커', '프레임'],
  '배경': []
};
var PREFIX = {
  body: ['캐릭터', '피부'], face: ['캐릭터', '표정'], hair: ['캐릭터', '헤어'],
  top: ['의상', '상의'], bottom: ['의상', '하의'], set: ['의상', '한벌옷'], shoes: ['의상', '신발'],
  costume: ['코스튬', ''],
  acc_hd: ['액세서리', '머리'], acc_fc: ['액세서리', '얼굴'], acc_ey: ['액세서리', '눈'], acc_er: ['액세서리', '귀'],
  acc_bd: ['액세서리', '몸'], acc_bg: ['액세서리', '가방'], acc_pr: ['액세서리', '소품'],
  buddy: ['단짝', ''], sticker: ['꾸미기', '스티커'], frame: ['꾸미기', '프레임'], bg: ['배경', '']
};
var HEADER_CAT = {
  '표정': ['캐릭터', '표정'], '헤어': ['캐릭터', '헤어'], '피부': ['캐릭터', '피부'],
  '상의': ['의상', '상의'], '하의': ['의상', '하의'], '한벌옷': ['의상', '한벌옷'], '신발': ['의상', '신발'],
  '코스튬': ['코스튬', ''], '머리장식': ['액세서리', '머리'], '얼굴장식': ['액세서리', '얼굴'], '눈장식': ['액세서리', '눈'],
  '귀장식': ['액세서리', '귀'], '몸장식': ['액세서리', '몸'], '가방': ['액세서리', '가방'], '소품': ['액세서리', '소품'],
  '단짝': ['단짝', ''], '스티커': ['꾸미기', '스티커'], '프레임': ['꾸미기', '프레임'], '배경': ['배경', '']
};
var CDN = 'https://xcdn.home-learn.com/homelearn/homevatar/';
var HASH_PATH = 'M8.08203 1.01712C8.76172 1.1304 9.22266 1.77493 9.10938 2.45462L8.72656 4.75149H12.4414L12.8906 2.04446C13.0039 1.36478 13.6484 0.903838 14.3281 1.01712C15.0078 1.1304 15.4688 1.77493 15.3555 2.45462L14.9766 4.75149H17.25C17.9414 4.75149 18.5 5.31009 18.5 6.00149C18.5 6.6929 17.9414 7.25149 17.25 7.25149H14.5586L13.7266 12.2515H16C16.6914 12.2515 17.25 12.8101 17.25 13.5015C17.25 14.1929 16.6914 14.7515 16 14.7515H13.3086L12.8594 17.4585C12.7461 18.1382 12.1016 18.5991 11.4219 18.4859C10.7422 18.3726 10.2812 17.7281 10.3945 17.0484L10.7773 14.7554H7.0625L6.61328 17.4624C6.5 18.1421 5.85547 18.6031 5.17578 18.4898C4.49609 18.3765 4.03516 17.732 4.14844 17.0523L4.52344 14.7515H2.25C1.55859 14.7515 1 14.1929 1 13.5015C1 12.8101 1.55859 12.2515 2.25 12.2515H4.94141L5.77344 7.25149H3.5C2.80859 7.25149 2.25 6.6929 2.25 6.00149C2.25 5.31009 2.80859 4.75149 3.5 4.75149H6.19141L6.64062 2.04446C6.75391 1.36478 7.39844 0.903838 8.07812 1.01712H8.08203ZM8.30859 7.25149L7.47656 12.2515H11.1914L12.0234 7.25149H8.30859Z';
var INFO_PATH = 'M17.7917 2.33331H10.2083C8.12071 2.3364 6.11947 3.16707 4.64329 4.64326C3.16711 6.11944 2.33643 8.12068 2.33334 10.2083V17.7916C2.33643 19.8793 3.16711 21.8805 4.64329 23.3567C6.11947 24.8329 8.12071 25.6636 10.2083 25.6666H17.7917C19.8793 25.6636 21.8806 24.8329 23.3567 23.3567C24.8329 21.8805 25.6636 19.8793 25.6667 17.7916V10.2083C25.6636 8.12068 24.8329 6.11944 23.3567 4.64326C21.8806 3.16707 19.8793 2.3364 17.7917 2.33331ZM13.9533 7.65331C14.2433 7.65358 14.5228 7.76185 14.7373 7.95699C14.9518 8.15213 15.086 8.42016 15.1136 8.70883C15.1412 8.9975 15.0604 9.28612 14.8868 9.5184C14.7132 9.75069 14.4593 9.90999 14.1746 9.96526C13.8899 10.0205 13.5949 9.9678 13.347 9.81735C13.0991 9.6669 12.9161 9.42952 12.8337 9.15148C12.7513 8.87345 12.7754 8.57469 12.9013 8.31346C13.0272 8.05222 13.2459 7.84724 13.5147 7.73848C13.6577 7.6806 13.8107 7.65165 13.965 7.65331H13.9533ZM15.12 19.9966C15.12 20.3061 14.9971 20.6028 14.7783 20.8216C14.5595 21.0404 14.2628 21.1633 13.9533 21.1633C13.6439 21.1633 13.3472 21.0404 13.1284 20.8216C12.9096 20.6028 12.7867 20.3061 12.7867 19.9966V12.7983C12.7867 12.4889 12.9096 12.1921 13.1284 11.9734C13.3472 11.7546 13.6439 11.6316 13.9533 11.6316C14.2628 11.6316 14.5595 11.7546 14.7783 11.9734C14.9971 12.1921 15.12 12.4889 15.12 12.7983V19.9966Z';

/* ───────────── 상태 ───────────── */
function nextMonthInfo() {
  var d = new Date(); var m = d.getMonth() + 2, y = d.getFullYear();
  if (m > 12) { m = 1; y++; }
  return { y: y, m: m };
}
function A(p) { return (window.__ASSETS && window.__ASSETS[p]) || p; }
var ASSET_CACHE = {};
var PH_CODI = A('assets/shared/dummy_codi.png'), PH_ITEM = A('assets/shared/dummy_item.png'), PH_BANNER = A('assets/shared/dummy_banner.png'), PH_BANNER_SLOT = A('assets/shared/dummy_banner_slot.png');

var nm = nextMonthInfo();
function newItem() { return { code: '', img: null, cat1: '의상', cat2: '한벌옷', depth: 2, name: '' }; }
var S = {
  theme: 'pink', year: nm.y, month: nm.m,
  keywords: ['', ''],
  codi: [null, null, null, null], bannerImg: null,
  items: [newItem(), newItem(), newItem(), newItem()],
  sched: { mode: 'default', date: '', text: '' },
  tabName: '', folder: ''
};
var sheets = {};
try { sheets = JSON.parse(localStorage.getItem('hv_sheets') || 'null') || {}; } catch (e) { sheets = {}; }
Object.keys(DEFAULT_SHEETS).forEach(function (y) { if (!sheets[y]) sheets[y] = DEFAULT_SHEETS[y]; });
function saveSheets() { try { localStorage.setItem('hv_sheets', JSON.stringify(sheets)); } catch (e) {} }
var lastSheetInfo = '';

/* ───────────── 유틸 ───────────── */
var $ = function (s, r) { return (r || document).querySelector(s); };
var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
function el(tag, attrs, html) { var e = document.createElement(tag); if (attrs) Object.keys(attrs).forEach(function (k) { e.setAttribute(k, attrs[k]); }); if (html != null) e.innerHTML = html; return e; }
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function toast(msg, ms) { var t = $('#toast'); t.textContent = msg; t.hidden = false; clearTimeout(toast._t); toast._t = setTimeout(function () { t.hidden = true; }, ms || 2600); }
function readFile(file) { return new Promise(function (res, rej) { var r = new FileReader(); r.onload = function () { res(r.result); }; r.onerror = rej; r.readAsDataURL(file); }); }
function pad2(n) { return (n < 10 ? '0' : '') + n; }
function yymm() { return String(S.year).slice(2) + pad2(S.month); }
function blobToDataURL(b) { return new Promise(function (res) { var r = new FileReader(); r.onload = function () { res(r.result); }; r.readAsDataURL(b); }); }
function imgSize(src) { return new Promise(function (res) { var i = new Image(); i.onload = function () { res({ w: i.naturalWidth, h: i.naturalHeight }); }; i.onerror = function () { res(null); }; i.src = src; }); }
function hydrateIcons(root) {
  $$('[data-ic]', root).forEach(function (n) { if (!n.dataset.done) { n.innerHTML = window.ic(n.dataset.ic, +n.dataset.s || 16); n.dataset.done = 1; } });
}
async function assetURL(path) {
  if (ASSET_CACHE[path]) return ASSET_CACHE[path];
  var r = await fetch(path); var b = await r.blob(); var d = await blobToDataURL(b); ASSET_CACHE[path] = d; return d;
}
function moveItem(arr, from, to) { if (from === to || to < 0 || to >= arr.length) return; var x = arr.splice(from, 1)[0]; arr.splice(to, 0, x); }

/* ───────────── 미리보기 렌더 ───────────── */
function hashSvg(c) { return '<svg viewBox="0 0 20 20" fill="none"><path d="' + HASH_PATH + '" fill="' + c + '"/></svg>'; }
function chevSvg() { return '<svg viewBox="0 0 20 20" fill="none"><polyline points="7.2,4.7 12.8,10 7.2,15.3" stroke="#fff" stroke-width="1.875" stroke-linecap="round" stroke-linejoin="round"/></svg>'; }
function infoSvg(c) { return '<svg viewBox="0 0 28 28" fill="none"><path d="' + INFO_PATH + '" fill="' + c + '"/></svg>'; }
function applyTheme(node) {
  var T = THEMES[S.theme];
  var v = { '--bg1': T.bg1, '--bg2': T.bg2, '--floor': T.floor, '--pill-fill': T.pillFill, '--pill-stroke': T.pillStroke, '--ftx': T.ftx, '--femph': T.femph,
    '--tag-fill': T.tagFill, '--tag-stroke': T.tagStroke, '--ring': T.ring, '--note-fill': T.noteFill, '--note-tx': T.noteTx, '--bn-tx': T.bnTx };
  Object.keys(v).forEach(function (k) { node.style.setProperty(k, v[k]); });
}
var DEF_PRE = '홈바타 신규 아이템은 ', DEF_POST = '에 업데이트됩니다.', DEF_EMPH = '매월 마지막 주 화요일';
function schedPre() { return S.sched.pre == null ? DEF_PRE : S.sched.pre; }
function schedPost() { return S.sched.post == null ? DEF_POST : S.sched.post; }
function schedEmph() { return (S.sched.mode === 'custom') ? (S.sched.text || '') : DEF_EMPH; }
function catHtml(it) {
  var c1 = it.cat1 || '', c2 = it.cat2 || '';
  if (it.depth === 2 && c2) return '<span>' + esc(c1) + '</span>' + chevSvg() + '<span>' + esc(c2) + '</span>';
  return '<span>' + esc(c1) + '</span>';
}
function cleanKws() { return S.keywords.map(function (k) { return k.replace(/^#+\s*/, '').trim(); }).filter(Boolean); }
function renderStage() {
  var st = $('#stage'); var T = THEMES[S.theme]; var th = S.theme;
  applyTheme(st);
  var kws = S.keywords.map(function (k, i) { return k.replace(/^#+\s*/, '').trim() || ('해시태그' + (i + 1)); });
  var h = '';
  h += '<img class="top" src="' + A('assets/' + th + '/top.jpg') + '" alt="">';
  h += '<div class="title"><img src="' + A('assets/shared/title_base.png') + '" alt="">' +
    '<div class="badge"><span class="num">' + S.month + '</span><span class="wol">월</span></div></div>';
  h += '<div class="tags">' + kws.map(function (k) { return '<div class="tag-pill">' + hashSvg(T.hash) + '<span>' + esc(k) + '</span></div>'; }).join('') + '</div>';
  h += '<div class="codis">' + [0, 1, 2, 3].map(function (i) {
    return '<div class="codi" style="left:' + (298 * i) + 'px"><div class="in"><img src="' + (S.codi[i] || PH_CODI) + '" alt=""></div></div>';
  }).join('') + '</div>';
  h += '<div class="infonote">' + infoSvg(T.info) + '<span>위 이미지는 기존 서비스 중인 아이템들과 함께 연출되었습니다.</span></div>';
  h += '<div class="floor"></div>';
  h += '<img class="subtitle" src="' + A('assets/shared/subtitle_' + pad2(S.month) + '.png') + '" alt="">';
  h += [0, 1, 2, 3].map(function (i) {
    var it = S.items[i];
    return '<div class="hot" style="left:' + (112 + 266 * i) + 'px">' +
      '<img class="spot" src="' + A('assets/' + th + '/spot.png') + '" alt="">' +
      '<div class="card"><img src="' + (it.img || PH_ITEM) + '" alt=""></div>' +
      '<div class="cat"><div class="cat-pill">' + catHtml(it) + '</div></div>' +
      '<div class="name"><span>' + esc(it.name || '아이템명').replace(/\n/g, '<br>') + '</span></div></div>';
  }).join('');
  h += '<div class="footer"></div><img class="footer-deco" src="' + A('assets/' + th + '/foot.png') + '" alt="">';
  h += '<div class="footer-text"><span>' + esc(schedPre()) + (schedEmph() ? '<b>' + esc(schedEmph()) + '</b>' : '') + esc(schedPost()) + '</span></div>';
  st.innerHTML = h;
}
function renderBanner() {
  var b = $('#banner'); applyTheme(b); var th = S.theme;
  var cd = S.bannerImg ? '<img class="cd" src="' + S.bannerImg + '" alt="">' : '<img class="cd dm" src="' + PH_BANNER + '" alt="">';
  b.innerHTML = '<img class="bg" src="' + A('assets/' + th + '/banner_bg.png') + '" alt="">' + cd +
    '<img class="fg" src="' + A('assets/' + th + '/banner_fg.png') + '" alt="">' +
    '<div class="mon">' + S.month + '월</div>';
}
function render() { renderStage(); renderBanner(); }

/* ───────────── 줌 / 보기 ───────────── */
var view = 'notice', zoom = { notice: 0.75, banner: 1 };
function applyZoom() {
  var isN = view === 'notice'; var w = isN ? 1280 : 175, h = isN ? 1264 : 261; var z = Math.round(zoom[view] * 100) / 100; zoom[view] = z;
  var zb = isN ? $('#zoomNotice') : $('#zoomBanner'); var ho = isN ? $('#holderNotice') : $('#holderBanner');
  zb.style.transform = 'scale(' + z + ')'; ho.style.width = (w * z) + 'px'; ho.style.height = (h * z) + 'px';
  $('#zVal').textContent = Math.round(z * 100) + '%';
  $('#pvSize').textContent = isN ? '실제 저장 크기 1920 × 1896 px (1.5x · JPEG)' : '실제 저장 크기 350 × 522 px (2x · PNG)';
}
function setView(v) {
  view = v; $$('.tab').forEach(function (t) { t.classList.toggle('on', t.dataset.view === v); });
  $('#holderNotice').hidden = v !== 'notice'; $('#holderBanner').hidden = v !== 'banner'; applyZoom();
}

/* ───────────── 시트 (구글 시트) ───────────── */
function sheetId(url) { var m = /\/d\/([a-zA-Z0-9_-]+)/.exec(url || ''); return m ? m[1] : null; }
function parseCSV(t) {
  var rows = [], row = [], cur = '', q = false;
  for (var i = 0; i < t.length; i++) {
    var c = t[i];
    if (q) { if (c === '"') { if (t[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += c; }
    else if (c === '"') q = true;
    else if (c === ',') { row.push(cur); cur = ''; }
    else if (c === '\n') { row.push(cur); rows.push(row); row = []; cur = ''; }
    else if (c !== '\r') cur += c;
  }
  if (cur !== '' || row.length) { row.push(cur); rows.push(row); }
  return rows;
}
var jsonpSeq = 0;
// CORS 와 무관하게 동작하도록 gviz JSONP(script 태그) 방식으로 읽어요. (파일로 열어도 동작)
function gvizRows(id, tab) {
  return new Promise(function (resolve, reject) {
    var cb = '__hvgv' + (++jsonpSeq) + '_' + Date.now(), s = document.createElement('script'), done = false;
    function end() { done = true; try { delete window[cb]; } catch (e) { window[cb] = undefined; } if (s.parentNode) s.parentNode.removeChild(s); clearTimeout(tm); }
    var tm = setTimeout(function () { if (!done) { end(); reject(new Error('시간 초과')); } }, 15000);
    window[cb] = function (d) {
      if (done) return; end();
      if (!d || d.status === 'error' || !d.table) return reject(new Error('시트를 읽지 못했어요'));
      var cell = function (c) { return c == null ? '' : (c.f != null ? String(c.f) : (c.v == null ? '' : String(c.v))); };
      var rows = [d.table.cols.map(function (c) { return c.label || ''; })];
      d.table.rows.forEach(function (r) { rows.push((r.c || []).map(cell)); });
      resolve(rows);
    };
    s.onerror = function () { if (!done) { end(); reject(new Error('시트에 접근할 수 없어요 (링크 공유 설정 확인)')); } };
    s.src = 'https://docs.google.com/spreadsheets/d/' + id + '/gviz/tq?tqx=out:json;responseHandler:' + cb + '&sheet=' + encodeURIComponent(tab);
    document.head.appendChild(s);
  });
}
async function fetchTab(id, tab) {
  var rows = await gvizRows(id, tab);
  var head = rows[0] || [];
  var valid = head.some(function (c) { return /cdn\s*파일명$/.test(String(c).replace(/\s+/g, ' ').trim()); }) && String(head[0]).trim() === 'No';
  return valid ? rows : null;
}
function tabCandidates(y, m) {
  var from = new Date(y, m - 2, 22), to = new Date(y, m - 1, 9), tue = [], other = [];
  for (var d = new Date(from); d <= to; d.setDate(d.getDate() + 1)) {
    var name = m + '월(' + String(d.getFullYear()).slice(2) + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) + ')';
    (d.getDay() === 2 ? tue : other).push(name);
  }
  return { tue: tue, other: other };
}
var tabCache = {}; // key -> {tab, map}
function buildMap(rows) {
  var head = rows[0].map(function (c) { return String(c).replace(/\s+/g, ' ').trim(); });
  var map = {};
  head.forEach(function (h, i) {
    var mt = /^(.*?)\s*cdn\s*파일명$/.exec(h); if (!mt) return;
    var label = mt[1].replace(/\s/g, ''); var nameCol = i + 2;
    for (var r = 1; r < rows.length; r++) {
      var code = String(rows[r][i] || '').trim(); if (!code) continue;
      map[code] = { name: String(rows[r][nameCol] || '').trim(), label: label };
    }
  });
  return map;
}
async function probeSheet(id, y, m) {
  var c = tabCandidates(y, m);
  var tryN = function (n) { return fetchTab(id, n).then(function (r) { return r ? { n: n, r: r } : null; }, function () { return null; }); };
  var res = await Promise.all(c.tue.map(tryN)); var hit = res.filter(Boolean)[0];
  for (var i = 0; i < c.other.length && !hit; i += 6) { var part = await Promise.all(c.other.slice(i, i + 6).map(tryN)); hit = part.filter(Boolean)[0]; }
  return hit;
}
async function getMonthData() {
  var y = S.year, m = S.month; var key = y + '-' + m + '-' + S.tabName + '-' + Object.keys(sheets).join(',');
  if (tabCache[key]) return tabCache[key];
  // 시도 순서: 공지 년도 시트 → 나머지 등록된 시트(최근 년도 순)
  var order = [y].concat(Object.keys(sheets).map(Number).sort(function (a, b) { return b - a; }).filter(function (k) { return k !== y; }));
  var tried = [], found = null, tab = '', usedYear = null, seen = {};
  for (var k = 0; k < order.length && !found; k++) {
    var yr = order[k], id = sheetId(sheets[yr]); if (!id || seen[id]) continue; seen[id] = 1; tried.push(yr + '년');
    try {
      if (S.tabName) { var rr = await fetchTab(id, S.tabName); if (rr) { found = rr; tab = S.tabName; usedYear = yr; } }
      else { var hit = await probeSheet(id, y, m); if (hit) { found = hit.r; tab = hit.n; usedYear = yr; } }
    } catch (e) {}
  }
  if (!found) throw new Error((tried.length ? tried.join('·') + ' 시트에서 ' : '등록된 시트가 없어요. ') + y + '년 ' + m + '월 탭을 찾지 못했어요.\n  → ‘홈바타 관리 시트 연결’에서 ' + y + '년 시트 주소를 등록하거나 탭 이름을 직접 입력해 주세요. (시트는 ‘링크가 있는 모든 사용자 보기’ 공유 필요)');
  var data = { tab: tab, year: usedYear, map: buildMap(found) }; tabCache[key] = data; lastSheetInfo = usedYear + '년 시트 · ' + tab; return data;
}
function folderCandidates() {
  if (S.folder) return [S.folder];
  var out = [], y = S.year, m = S.month;
  [-1, 0, -2, 1, -3].forEach(function (d) { var dt = new Date(y, m - 1 + d, 1); out.push(String(dt.getFullYear()).slice(2) + pad2(dt.getMonth() + 1)); });
  return out;
}
async function fetchThumb(code) {
  var cands = folderCandidates();
  for (var i = 0; i < cands.length; i++) {
    try {
      var r = await fetch(CDN + cands[i] + '/' + code + '_thumb.png');
      if (r.ok) { var b = await r.blob(); if (/image/.test(b.type)) { if (!S.folder) { S.folder = cands[i]; $('#thumbFolder').value = S.folder; } return await blobToDataURL(b); } }
    } catch (e) {}
  }
  return null;
}
function catFromCode(code, label) {
  var mt = /^(.*?)_[A-Za-z]*\d+[A-Za-z0-9]*$/.exec(code); var p = mt && PREFIX[mt[1]];
  if (p) return p; return HEADER_CAT[label] || null;
}
var sheetIssues = {}; // 아이템 번호(0~3) -> 시트/불러오기 메시지 (점검 패널에 출력)
async function lookupItem(i, silent) {
  var it = S.items[i]; var code = (it.code || '').trim(); if (!code) return;
  var msgs = [];
  var data = null;
  try { data = await getMonthData(); } catch (e) { msgs.push('· 시트: ' + e.message); }
  var info = data && data.map[code];
  if (data && !info) msgs.push('· ' + code + ': 시트(' + data.tab + ')에서 이 코드를 찾지 못했어요.');
  if (info) {
    if (info.name) it.name = info.name; else msgs.push('· ' + code + ': 시트(' + data.tab + ')에 아이템명 칸이 비어 있어요. 직접 입력해 주세요.');
    var c = catFromCode(code, info.label); if (c) { it.cat1 = c[0]; it.cat2 = c[1]; it.depth = c[1] ? 2 : 1; }
  } else {
    var c2 = catFromCode(code, ''); if (c2) { it.cat1 = c2[0]; it.cat2 = c2[1]; it.depth = c2[1] ? 2 : 1; }
  }
  var img = await fetchThumb(code);
  if (img) it.img = img; else msgs.push('· ' + code + ': 썸네일 이미지를 찾지 못했어요. 직접 업로드하거나 썸네일 폴더를 확인해 주세요.');
  syncItems(); render();
  sheetIssues[i] = msgs;
  if (!silent) { if (msgs.length) runCheck(true); else { toast('✓ ' + code + ' 불러오기 완료' + (data ? ' (' + data.tab + ')' : '')); if ($('#checkResult .cr, #checkResult .ck-ok')) runCheck(true, true); } }
  return msgs;
}

/* ───────────── 정렬(끌어서 순서 변경) ───────────── */
var dragInfo = null;
function makeDraggable(node, type, idx, handle, onMove) {
  var h = handle || node;
  if (handle) { handle.onmousedown = function () { node.draggable = true; }; }
  else node.draggable = true;
  node.ondragstart = function (e) { dragInfo = { type: type, idx: idx() }; node.classList.add('dragging'); try { e.dataTransfer.setData('text/plain', 'hv'); e.dataTransfer.effectAllowed = 'move'; } catch (er) {} };
  node.ondragend = function () { node.classList.remove('dragging'); if (handle) node.draggable = false; dragInfo = null; $$('.over').forEach(function (x) { x.classList.remove('over'); }); };
  node.ondragover = function (e) { if (dragInfo && dragInfo.type === type) { e.preventDefault(); node.classList.add('over'); } };
  node.ondragleave = function () { node.classList.remove('over'); };
  node.addEventListener('drop', function (e) {
    node.classList.remove('over');
    if (dragInfo && dragInfo.type === type) { e.preventDefault(); e.stopPropagation(); var f = dragInfo.idx; dragInfo = null; onMove(f, idx()); }
  });
}

/* ───────────── 패널 UI ───────────── */
function imgFiles(list) { return Array.prototype.filter.call(list || [], function (f) { return /^image\//.test(f.type); }); }
function byName(a, b) { return a.name.localeCompare(b.name, 'ko', { numeric: true }); }
async function fillCodi(files, startAt) {
  files = imgFiles(files).sort(byName); if (!files.length) return;
  var n = 0;
  for (var k = 0; k < files.length && (startAt + k) < 4; k++) { S.codi[startAt + k] = await readFile(files[k]); n++; }
  if (files.length > 4 - startAt) toast('코디 이미지는 4장까지만 들어가요. 앞의 ' + (4 - startAt) + '장만 적용했어요.');
  syncCodi(); render();
}
// 일괄 선택/드롭: 빈 칸부터 이어서 채우고, 4칸이 모두 차 있으면 1번부터 덮어써요.
async function fillCodiMulti(files) {
  files = imgFiles(files).sort(byName); if (!files.length) return;
  var empties = []; for (var i = 0; i < 4; i++) if (!S.codi[i]) empties.push(i);
  var targets = empties.length ? empties : [0, 1, 2, 3];
  for (var k = 0; k < files.length && k < targets.length; k++) S.codi[targets[k]] = await readFile(files[k]);
  if (files.length > targets.length) toast('코디 이미지는 4장까지만 들어가요. 앞의 ' + targets.length + '장만 적용했어요.');
  syncCodi(); render();
}
function buildPanel() {
  hydrateIcons(document);
  // 섹션 접기/펼치기
  $$('.sec .sh').forEach(function (h) { h.onclick = function (e) { if (e.target.closest('button')) return; h.parentElement.classList.toggle('closed'); updateToggle(); }; });
  $('#btnToggleAll').onclick = function () { var anyOpen = $$('.sec').some(function (s) { return !s.classList.contains('closed'); }); $$('.sec').forEach(function (s) { s.classList.toggle('closed', anyOpen); }); updateToggle(); };
  // 테마
  var sw = $('#swatches');
  Object.keys(THEMES).forEach(function (k) {
    var T = THEMES[k]; var b = el('div', { 'class': 'sw' + (k === S.theme ? ' on' : ''), 'data-t': k, title: T.name }); b.style.background = T.sw[1];
    b.onclick = function () { S.theme = k; $$('.sw').forEach(function (x) { x.classList.toggle('on', x.dataset.t === k); }); render(); };
    sw.appendChild(b);
  });
  // 년 / 월
  var sy = $('#selYear'), sm = $('#selMonth'); var y0 = new Date().getFullYear();
  for (var y = y0 - 1; y <= y0 + 2; y++) sy.appendChild(el('option', { value: y }, y + '년'));
  for (var m = 1; m <= 12; m++) sm.appendChild(el('option', { value: m }, m + '월'));
  sy.onchange = function () { S.year = +sy.value; S.folder = ''; $('#thumbFolder').value = ''; render(); };
  sm.onchange = function () { S.month = +sm.value; S.folder = ''; $('#thumbFolder').value = ''; render(); };
  $('#btnNextMonth').onclick = function () { var n = nextMonthInfo(); S.year = n.y; S.month = n.m; syncBasic(); render(); };
  $('#btnAddKw').onclick = function () { if (S.keywords.length >= 4) return; S.keywords.push(''); buildKw(); render(); };
  // 코디
  var cg = $('#codiGrid');
  for (var i = 0; i < 4; i++) (function (i) {
    var slot = el('div', { 'class': 'codi-slot', 'data-i': i }, '<img alt=""><span class="n">' + (i + 1) + '</span><button class="del" title="삭제">' + window.ic('x', 14) + '</button>');
    var fi = el('input', { type: 'file', accept: 'image/*', hidden: '' }); slot.appendChild(fi);
    slot.onclick = function (e) { if (e.target.closest('.del')) { S.codi[i] = null; syncCodi(); render(); return; } fi.click(); };
    fi.onchange = async function () { if (fi.files[0]) { S.codi[i] = await readFile(fi.files[0]); syncCodi(); render(); fi.value = ''; } };
    slot.addEventListener('dragover', function (e) { if (e.dataTransfer && Array.prototype.indexOf.call(e.dataTransfer.types || [], 'Files') >= 0) { e.preventDefault(); slot.classList.add('drag'); } });
    slot.addEventListener('dragleave', function () { slot.classList.remove('drag'); });
    slot.addEventListener('drop', async function (e) { slot.classList.remove('drag'); if (e.dataTransfer.files && e.dataTransfer.files.length) { e.preventDefault(); e.stopPropagation(); var fs = imgFiles(e.dataTransfer.files); if (fs.length === 1) { S.codi[i] = await readFile(fs[0]); syncCodi(); render(); } else await fillCodi(fs, i); } });
    makeDraggable(slot, 'codi', function () { return i; }, null, function (f, t) { moveItem(S.codi, f, t); syncCodi(); render(); });
    cg.appendChild(slot);
  })(i);
  var dz = $('#codiDrop'), multi = $('#codiMulti');
  dz.onclick = function () { multi.click(); };
  multi.onchange = async function () { await fillCodiMulti(multi.files); multi.value = ''; };
  dz.ondragover = function (e) { e.preventDefault(); dz.classList.add('drag'); }; dz.ondragleave = function () { dz.classList.remove('drag'); };
  dz.ondrop = async function (e) { e.preventDefault(); dz.classList.remove('drag'); await fillCodiMulti(e.dataTransfer.files); };
  // 배너
  var bs = $('#bannerSlot'), bf = $('#bannerFile');
  bs.onclick = function () { bf.click(); };
  bf.onchange = async function () { if (bf.files[0]) { S.bannerImg = await readFile(bf.files[0]); syncBannerSlot(); render(); bf.value = ''; } };
  bs.ondragover = function (e) { e.preventDefault(); bs.classList.add('drag'); }; bs.ondragleave = function () { bs.classList.remove('drag'); };
  bs.ondrop = async function (e) { e.preventDefault(); bs.classList.remove('drag'); var f = imgFiles(e.dataTransfer.files)[0]; if (f) { S.bannerImg = await readFile(f); syncBannerSlot(); render(); } };
  // 아이템
  var il = $('#itemList');
  for (var j = 0; j < 4; j++) (function (j) {
    var cats = Object.keys(CATS).map(function (c) { return '<option>' + c + '</option>'; }).join('');
    var card = el('div', { 'class': 'item-card', 'data-i': j },
      '<div class="item-head"><span class="grip" title="끌어서 순서 변경">' + window.ic('grip-vertical', 16) + '</span><span class="n">' + (j + 1) + '</span>아이템<span class="sp"></span>' +
      '<button class="btn xs mv up" title="위로" style="margin:0">' + window.ic('arrow-up', 14) + '</button><button class="btn xs mv dn" title="아래로" style="margin:0">' + window.ic('arrow-down', 14) + '</button></div>' +
      '<div class="item-body"><div class="thumb" title="클릭해서 이미지 업로드"><img alt=""></div><div class="item-fields">' +
      '<div class="row"><input type="text" class="code" placeholder="예) hair_B01"><button class="btn sm go">불러오기</button></div>' +
      '<div class="row depth-row"><label class="radio"><input type="radio" class="d1" name="depth' + j + '"><span>1depth</span></label><label class="radio"><input type="radio" class="d2" name="depth' + j + '"><span>2depth</span></label></div>' +
      '<div class="row"><select class="c1">' + cats + '</select><select class="c2"></select></div>' +
      '<textarea class="nm" rows="2" placeholder="아이템명 (Enter로 줄바꿈)"></textarea></div></div>');
    var fi = el('input', { type: 'file', accept: 'image/*', hidden: '' }); card.appendChild(fi);
    var IT = function () { return S.items[j]; };
    $('.thumb', card).onclick = function () { fi.click(); };
    fi.onchange = async function () { if (fi.files[0]) { IT().img = await readFile(fi.files[0]); syncItems(); render(); fi.value = ''; } };
    var code = $('.code', card);
    var tmr = null, lastLoaded = '';
    var auto = function () { var v = code.value.trim(); IT().code = v; if (v && v !== lastLoaded) { lastLoaded = v; lookupItem(j); } if (!v) { lastLoaded = ''; sheetIssues[j] = []; } };
    code.oninput = function () { IT().code = code.value.trim(); clearTimeout(tmr); tmr = setTimeout(auto, 700); };
    code.onchange = function () { clearTimeout(tmr); auto(); };
    code.onkeydown = function (e) { if (e.key === 'Enter') { clearTimeout(tmr); lastLoaded = ''; auto(); } };
    $('.go', card).onclick = function () { IT().code = code.value.trim(); if (!IT().code) return toast('아이템 코드를 입력해 주세요.'); lastLoaded = IT().code; lookupItem(j); };
    var c1 = $('.c1', card), c2 = $('.c2', card);
    c1.onchange = function () { var it = IT(); it.cat1 = c1.value; var subs = CATS[it.cat1]; it.cat2 = subs.length ? subs[0] : ''; it.depth = subs.length ? 2 : 1; syncItems(); render(); };
    c2.onchange = function () { IT().cat2 = c2.value; syncItems(); render(); };
    $('.d1', card).onchange = function () { IT().depth = 1; syncItems(); render(); };
    $('.d2', card).onchange = function () { var it = IT(); if (CATS[it.cat1].length) { it.depth = 2; if (!it.cat2) it.cat2 = CATS[it.cat1][0]; } syncItems(); render(); };
    $('.nm', card).oninput = function (e) { IT().name = e.target.value; render(); };
    var mv = function (f, t) { moveItem(S.items, f, t); syncItems(); render(); };
    $('.up', card).onclick = function () { mv(j, j - 1); }; $('.dn', card).onclick = function () { mv(j, j + 1); };
    makeDraggable(card, 'item', function () { return j; }, $('.grip', card), mv);
    il.appendChild(card);
  })(j);
  $('#btnLoadAll').onclick = async function () {
    var b = $('#btnLoadAll'); b.disabled = true; var all = [];
    $$('.item-card .code').forEach(function (inp, k) { S.items[k].code = inp.value.trim(); });
    for (var k = 0; k < 4; k++) { if (S.items[k].code) { var r = await lookupItem(k, true); all = all.concat(r || []); } }
    if (all.length) runCheck(true); else toast('✓ 불러오기 완료' + (lastSheetInfo ? ' (' + lastSheetInfo + ')' : '')); b.disabled = false;
  };
  // 일정
  $$('input[name=sched]').forEach(function (r) { r.onchange = function () { S.sched.mode = r.value; if (r.value === 'custom' && !S.sched.text) fillSchedFromDate(); syncSched(); render(); }; });
  $('#schedPre').oninput = function () { S.sched.pre = this.value; render(); };
  $('#schedPost').oninput = function () { S.sched.post = this.value; render(); };
  $('#btnSchedReset').onclick = function () { S.sched.pre = null; S.sched.post = null; S.sched.mode = 'default'; syncSched(); render(); };
  $('#schedDate').onchange = function () { S.sched.date = this.value; fillSchedFromDate(); syncSched(); render(); };
  $('#schedText').oninput = function () { S.sched.text = this.value; if (S.sched.mode !== 'custom') { S.sched.mode = 'custom'; $$('input[name=sched]').forEach(function (r) { r.checked = r.value === 'custom'; }); $('#schedCustom').hidden = false; } render(); };
  // 시트
  $('#btnAddSheet').onclick = function () {
    var y = +$('#newSheetYear').value, u = $('#newSheetUrl').value.trim();
    if (!y || !sheetId(u)) return toast('년도와 올바른 구글 시트 주소를 입력해 주세요.');
    sheets[y] = u; saveSheets(); $('#newSheetUrl').value = ''; buildSheets(); tabCache = {}; toast(y + '년 시트를 등록했어요.');
  };
  $('#manualTab').oninput = function () { S.tabName = this.value.trim(); };
  $('#thumbFolder').oninput = function () { S.folder = this.value.trim(); };
  $('#btnCheck').onclick = function () { runCheck(true); };
  buildKw(); buildSheets();
}
function updateToggle() {
  var anyOpen = $$('.sec').some(function (s) { return !s.classList.contains('closed'); });
  $('#toggleTx').textContent = anyOpen ? '모든 패널 닫기' : '모든 패널 열기';
  $('#toggleIc').innerHTML = window.ic(anyOpen ? 'chevrons-down-up' : 'chevrons-up-down', 14);
}
function fillSchedFromDate() {
  if (!S.sched.date) return; var p = S.sched.date.split('-'); var d = new Date(+p[0], +p[1] - 1, +p[2]);
  S.sched.text = (d.getMonth() + 1) + '월 ' + d.getDate() + '일 ' + '일월화수목금토'[d.getDay()] + '요일';
}
function buildKw() {
  var box = $('#kwList'); box.innerHTML = '';
  var add = $('#btnAddKw'); if (add) add.disabled = S.keywords.length >= 4;
  S.keywords.forEach(function (k, i) {
    var row = el('div', { 'class': 'kw-row' }, '<span class="grip" title="끌어서 순서 변경">' + window.ic('grip-vertical', 16) + '</span><input type="text" placeholder="해시태그 입력 (예: 즐거운_연말)"><button class="btn x" title="삭제">' + window.ic('trash-2', 16) + '</button>');
    var inp = $('input', row); inp.value = k;
    inp.oninput = function () { S.keywords[i] = inp.value; render(); };
    $('.x', row).disabled = S.keywords.length <= 2;
    $('.x', row).onclick = function () { if (S.keywords.length <= 2) return; S.keywords.splice(i, 1); buildKw(); render(); };
    makeDraggable(row, 'kw', function () { return i; }, $('.grip', row), function (f, t) { moveItem(S.keywords, f, t); buildKw(); render(); });
    box.appendChild(row);
  });
}
function buildSheets() {
  var box = $('#sheetList'); box.innerHTML = '';
  Object.keys(sheets).sort().forEach(function (y) {
    var row = el('div', { 'class': 'sheet-item' }, '<b>' + y + '년</b><span title="' + esc(sheets[y]) + '">' + esc(sheets[y]) + '</span><button class="btn xs ibtn" style="margin:0" title="삭제">' + window.ic('trash-2', 14) + '</button>');
    $('button', row).onclick = function () { delete sheets[y]; saveSheets(); buildSheets(); tabCache = {}; };
    box.appendChild(row);
  });
  if (!Object.keys(sheets).length) box.innerHTML = '<p class="hint">등록된 시트가 없어요.</p>';
}
function syncBasic() {
  $('#selYear').value = S.year; $('#selMonth').value = S.month; $('#thumbFolder').value = S.folder || ''; $('#manualTab').value = S.tabName || '';
  $$('.sw').forEach(function (x) { x.classList.toggle('on', x.dataset.t === S.theme); });
  buildKw(); syncCodi(); syncBannerSlot(); syncItems(); syncSched();
}
function syncCodi() { $$('.codi-slot').forEach(function (s, i) { $('img', s).src = S.codi[i] || PH_CODI; s.classList.toggle('has', !!S.codi[i]); }); }
function syncBannerSlot() { var im = $('#bannerSlot img'); im.src = S.bannerImg || PH_BANNER_SLOT; im.classList.toggle('real', !!S.bannerImg); }
function syncItems() {
  $$('.item-card').forEach(function (card, j) {
    var it = S.items[j];
    $('.thumb img', card).src = it.img || PH_ITEM; $('.code', card).value = it.code || '';
    var c1 = $('.c1', card), c2 = $('.c2', card); c1.value = it.cat1;
    var subs = CATS[it.cat1] || [];
    c2.innerHTML = subs.map(function (s) { return '<option>' + s + '</option>'; }).join(''); c2.disabled = !subs.length || it.depth === 1;
    if (subs.length) c2.value = it.cat2 || subs[0];
    $('.d1', card).checked = it.depth === 1; $('.d2', card).checked = it.depth === 2 && subs.length > 0; $('.d2', card).disabled = !subs.length;
    if (!subs.length) $('.d1', card).checked = true;
    $('.nm', card).value = it.name || '';
  });
}
function syncSched() {
  $$('input[name=sched]').forEach(function (r) { r.checked = r.value === S.sched.mode; });
  $('#schedCustom').hidden = S.sched.mode !== 'custom';
  $('#schedDate').value = S.sched.date || ''; $('#schedText').value = S.sched.mode === 'custom' ? (S.sched.text || '') : DEF_EMPH;
  $('#schedPre').value = schedPre(); $('#schedPost').value = schedPost();
}

/* ───────────── 점검 ───────────── */
async function runCheck(show, quiet) {
  var R = [];
  var add = function (lv, msg, sec, sel) { R.push({ lv: lv, msg: msg, sec: sec, sel: sel }); };
  var kws = cleanKws();
  if (kws.length < 2) add('err', '해시태그가 ' + kws.length + '개예요. 2개 이상 입력해 주세요.', 'secMonth', '#kwList input');
  S.keywords.forEach(function (k, i) { if (!k.trim() && S.keywords.length > 2) add('err', '해시태그 ' + (i + 1) + '번이 비어 있어요.', 'secMonth', '#kwList .kw-row:nth-child(' + (i + 1) + ') input'); });
  var tw = 0; $$('#stage .tag-pill').forEach(function (p) { tw += p.offsetWidth + 12; });
  if (tw > 1170) add('warn', '해시태그가 너무 길어서 한 줄에 다 안 들어갈 수 있어요. 글자 수를 줄여 주세요.', 'secMonth', '#kwList input');
  S.keywords.forEach(function (k, i) { if (k.trim().length > 12) add('warn', '해시태그 ' + (i + 1) + '번이 12자를 넘어요. (' + k.trim().length + '자)', 'secMonth', '#kwList .kw-row:nth-child(' + (i + 1) + ') input'); });
  for (var i = 0; i < 4; i++) {
    if (!S.codi[i]) add('err', '코디 이미지 ' + (i + 1) + '번이 비어 있어요. (더미 이미지 상태)', 'secCodi', '#codiGrid .codi-slot:nth-child(' + (i + 1) + ')');
    else { var z = await imgSize(S.codi[i]); if (z && (z.w < 258 || z.h < 280)) add('warn', '코디 이미지 ' + (i + 1) + '번 해상도가 낮아요. (' + z.w + '×' + z.h + ' · 1x 기준 258×280 이상 필요)', 'secCodi', '#codiGrid .codi-slot:nth-child(' + (i + 1) + ')'); }
  }
  if (!S.bannerImg) add('err', '배너 홈바타 이미지가 비어 있어요. (더미 이미지 상태)', 'secBanner', '#bannerSlot');
  else { var bz = await imgSize(S.bannerImg); if (bz && (bz.w < 228 || bz.h < 248)) add('warn', '배너 이미지 해상도가 낮아요. (' + bz.w + '×' + bz.h + ' · 1x 기준 228×248 이상 필요)', 'secBanner', '#bannerSlot'); }
  var codes = {};
  for (var j = 0; j < 4; j++) {
    (sheetIssues[j] || []).forEach(function (m) { add('warn', '아이템 ' + (j + 1) + '번 · ' + m.replace(/^·\s*/, ''), 'secItems', '#itemList .item-card:nth-child(' + (j + 1) + ') .code'); });
    var it = S.items[j], card = '#itemList .item-card:nth-child(' + (j + 1) + ')', n = j + 1;
    if (!it.img) add('err', '아이템 ' + n + '번 이미지가 비어 있어요.', 'secItems', card + ' .thumb');
    else { var iz = await imgSize(it.img); if (iz && (iz.w < 200 || iz.h < 200)) add('warn', '아이템 ' + n + '번 이미지 해상도가 낮아요. (' + iz.w + '×' + iz.h + ' · 1x 기준 200×200 이상 필요)', 'secItems', card + ' .thumb'); }
    if (!it.name.trim()) add('err', '아이템 ' + n + '번 아이템명이 비어 있어요.', 'secItems', card + ' .nm');
    if (!it.cat1) add('err', '아이템 ' + n + '번 카테고리가 비어 있어요.', 'secItems', card + ' .c1');
    if (it.code) { if (codes[it.code]) add('warn', '아이템 코드 ' + it.code + ' 가 중복돼요. (' + codes[it.code] + '번, ' + n + '번)', 'secItems', card + ' .code'); codes[it.code] = n; }
    var nameEl = $('#stage .hot:nth-of-type(' + (j + 1) + ') .name span'); var hots = $$('#stage .hot');
    if (hots[j]) { var sp = $('.name span', hots[j]); if (sp && sp.offsetHeight > 54) add('warn', '아이템 ' + n + '번 아이템명이 3줄 이상이에요. 줄이거나 줄바꿈을 확인해 주세요.', 'secItems', card + ' .nm'); }
  }
  if (S.sched.mode === 'custom' && !(S.sched.text || '').trim()) add('warn', '하단 문구의 강조 문구가 비어 있어요. (강조 없이 표시돼요)', 'secSched', '#schedText');
  if (!(schedPre() + schedEmph() + schedPost()).trim()) add('err', '하단 문구가 모두 비어 있어요.', 'secSched', '#schedPre');
  var ft = $('#stage .footer-text span'); if (ft && ft.scrollWidth > 1120) add('warn', '하단 문구가 길어서 박스 밖으로 넘칠 수 있어요. 글자 수를 줄여 주세요.', 'secSched', '#schedPre');
  var ok = !R.some(function (r) { return r.lv === 'err'; });
  add('info', S.year + '년 ' + S.month + '월 공지로 만들어져요. (파일명: homvata_update_' + yymm() + ')', 'secMonth', '#selMonth');
  if (lastSheetInfo) add('info', '시트 정보는 ' + lastSheetInfo + ' 탭에서 불러왔어요. 시트의 아이템명·코드가 최신인지 확인해 주세요.', 'secSheet', '#manualTab');
  if (show) renderCheck(R, quiet);
  return R;
}
function renderCheck(R, quiet) {
  var cnt = { err: 0, warn: 0, info: 0 }; R.forEach(function (r) { cnt[r.lv]++; });
  var lab = { err: '오류', warn: '수정 필요', info: '안내' };
  var h = '<div class="ck-sum">' + ['err', 'warn', 'info'].map(function (k) { return '<span class="lv ' + k + '">' + lab[k] + ' ' + cnt[k] + '</span>'; }).join('') + '</div>';
  if (!cnt.err && !cnt.warn) h += '<div class="ck-ok">' + window.ic('circle-check', 18) + '오류가 없어요. 내보내도 좋아요!</div>';
  ['err', 'warn', 'info'].forEach(function (lv) {
    R.forEach(function (r, i) { if (r.lv === lv) h += '<div class="cr" data-i="' + i + '"><span class="lv ' + lv + '">' + lab[lv] + '</span><span>' + esc(r.msg) + '</span></div>'; });
  });
  var box = $('#checkResult'); box.innerHTML = h;
  $$('.cr', box).forEach(function (row) {
    row.onclick = function () {
      var r = R[+row.dataset.i]; if (!r.sec) return;
      var sec = $('#' + r.sec); sec.classList.remove('closed'); updateToggle();
      var t = $(r.sel); if (t) { t.scrollIntoView({ behavior: 'smooth', block: 'center' }); if (t.focus && /INPUT|SELECT/.test(t.tagName)) t.focus(); else { t.style.outline = '2px solid #5857F7'; setTimeout(function () { t.style.outline = ''; }, 1400); } }
    };
  });
  if (!quiet) { $('#secCheck').classList.remove('closed'); updateToggle(); }
}

/* ───────────── 내보내기 ───────────── */
function canvasBlob(cv, type, q) { return new Promise(function (res) { cv.toBlob(res, type, q); }); }
async function renderNode(node, pr, w, h) {
  var opt = { pixelRatio: pr, width: w, height: h, cacheBust: false, skipAutoScale: true, backgroundColor: null };
  await document.fonts.ready;
  await window.htmlToImage.toCanvas(node, opt);
  return await window.htmlToImage.toCanvas(node, opt);
}
async function inlineAssets(root) {
  var imgs = $$('img', root);
  for (var i = 0; i < imgs.length; i++) { var s = imgs[i].getAttribute('src'); if (s && s.indexOf('assets/') === 0) imgs[i].src = await assetURL(s); }
  await Promise.all(imgs.map(function (im) { return im.complete ? 0 : new Promise(function (r) { im.onload = im.onerror = r; }); }));
}
async function exportNoticeJpeg() {
  var cv = await renderNode($('#stage'), 1.5, 1280, 1264);
  var out = document.createElement('canvas'); out.width = cv.width; out.height = cv.height;
  var cx = out.getContext('2d'); cx.fillStyle = '#fff'; cx.fillRect(0, 0, out.width, out.height); cx.drawImage(cv, 0, 0);
  var LIM = 1000000, q = 0.95, blob;
  for (; q >= 0.5; q -= 0.02) { blob = await canvasBlob(out, 'image/jpeg', q); if (blob.size <= LIM) break; }
  return { blob: blob, q: Math.round(q * 100) / 100, w: out.width, h: out.height };
}
async function exportBannerPng() {
  var cv = await renderNode($('#banner'), 2, 175, 261);
  var id = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height);
  var LIM = 50000, best = null; var steps = [0, 256, 192, 160, 128, 96, 64, 48, 32];
  for (var i = 0; i < steps.length; i++) {
    var buf = UPNG.encode([id.data.buffer.slice(0)], cv.width, cv.height, steps[i]); best = { buf: buf, colors: steps[i] };
    if (buf.byteLength <= LIM) break;
  }
  return { blob: new Blob([best.buf], { type: 'image/png' }), colors: best.colors, w: cv.width, h: cv.height };
}
function exportJson() { return JSON.stringify({ app: 'homvata-update-maker', version: 2, savedAt: new Date().toISOString(), state: S }, null, 1); }
async function doExport() {
  var R = await runCheck(true); var errs = R.filter(function (r) { return r.lv === 'err'; }).length;
  if (errs && !window.confirm('점검에서 오류가 ' + errs + '개 발견됐어요.\n(빈 이미지·내용은 더미 상태로 저장돼요)\n그래도 내보낼까요?')) return;
  var btn = $('#btnExport'); btn.disabled = true; var old = btn.innerHTML; btn.textContent = '만드는 중…';
  var prevView = view, zN = $('#zoomNotice'), zB = $('#zoomBanner'), tN = zN.style.transform, tB = zB.style.transform;
  try {
    $('#holderNotice').hidden = false; $('#holderBanner').hidden = false; zN.style.transform = 'none'; zB.style.transform = 'none';
    await inlineAssets($('#stage')); await inlineAssets($('#banner'));
    var n = await exportNoticeJpeg(); var b = await exportBannerPng();
    zN.style.transform = tN; zB.style.transform = tB; $('#holderNotice').hidden = prevView !== 'notice'; $('#holderBanner').hidden = prevView !== 'banner';
    render(); applyZoom();
    var zip = new JSZip(); var tag = yymm();
    zip.file('homvata_update_' + tag + '.jpg', n.blob); zip.file('homvata_update_banner_' + tag + '.png', b.blob); zip.file('homvata_update_' + tag + '.json', exportJson());
    var zb = await zip.generateAsync({ type: 'blob' });
    var a = document.createElement('a'); a.href = URL.createObjectURL(zb); a.download = 'homvata_update_' + tag + '.zip'; document.body.appendChild(a); a.click(); a.remove();
    toast('공지 ' + Math.round(n.blob.size / 1024) + 'KB · 배너 ' + (b.blob.size / 1024).toFixed(1) + 'KB — zip 저장 완료', 4500);
  } catch (e) { console.error(e); toast('내보내기에 실패했어요: ' + (e.message || e), 5000); zN.style.transform = tN; zB.style.transform = tB; }
  finally { btn.disabled = false; btn.innerHTML = old; hydrateIcons(btn); }
}

/* ───────────── 작업파일 / 기타 ───────────── */
function loadState(obj) {
  var st = obj && (obj.state || obj); if (!st || !st.theme) throw new Error('올바른 작업파일이 아니에요.');
  S = Object.assign(S, st); S.keywords = (st.keywords && st.keywords.length ? st.keywords : ['', '']).slice();
  if (!S.bannerImg && st.codi && st.bannerCodi != null && st.codi[st.bannerCodi]) S.bannerImg = st.codi[st.bannerCodi]; // 이전 버전 작업파일 호환
  while (S.items.length < 4) S.items.push(newItem());
  tabCache = {}; syncBasic(); render();
}
function init() {
  buildPanel(); syncBasic(); render(); updateToggle();
  $$('.tab').forEach(function (t) { t.onclick = function () { setView(t.dataset.view); }; });
  $('#zIn').onclick = function () { zoom[view] = Math.min(4, zoom[view] + 0.05); applyZoom(); };
  $('#zOut').onclick = function () { zoom[view] = Math.max(0.1, zoom[view] - 0.05); applyZoom(); };
  $('#btnExport').onclick = doExport;
  $('#btnLoadJson').onclick = function () { $('#fileJson').click(); };
  $('#fileJson').onchange = async function (e) { var f = e.target.files[0]; if (!f) return; try { loadState(JSON.parse(await f.text())); toast('작업파일을 불러왔어요.'); } catch (err) { toast(err.message); } e.target.value = ''; };
  $('#btnHelp').onclick = function () { $('#modalBody').innerHTML = window.buildHelp(A); hydrateIcons($('#modalBody')); $('#modal').hidden = false; $('#modalBody').scrollTop = 0; };
  $('#modalClose').onclick = function () { $('#modal').hidden = true; };
  $('#modal').onclick = function (e) { if (e.target.id === 'modal') $('#modal').hidden = true; };
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') $('#modal').hidden = true; });
  setView('notice');
  window.__hv = { S: function () { return S; }, render: render, doExport: doExport, loadState: loadState, lookupItem: lookupItem, getMonthData: getMonthData, runCheck: runCheck, setView: setView, syncBasic: syncBasic };
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
