/* ekspor-pdf.js - Menyusun tabel menjadi PDF di perangkat, tanpa pustaka luar. Dimuat hanya saat tombol PDF ditekan. */
'use strict';
var LEBAR_H = [[278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 278, 278, 584, 584, 584, 556, 1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556, 333, 556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334, 260, 334, 584],
  [278, 333, 474, 556, 556, 889, 722, 238, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 333, 333, 584, 584, 584, 611, 975, 722, 722, 722, 722, 667, 611, 778, 722, 278, 556, 722, 611, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 333, 278, 333, 584, 556, 333, 556, 611, 556, 611, 556, 333, 611, 611, 278, 278, 556, 278, 889, 611, 611, 611, 611, 389, 556, 333, 611, 556, 778, 556, 556, 500, 389, 280, 389, 584]];
var KHUSUS_W = { '\u2018': 145, '\u2019': 146, '\u201C': 147, '\u201D': 148, '\u2022': 149, '\u2013': 150, '\u2014': 151, '\u2026': 133, '\u20AC': 128, '\u2122': 153, '\u0160': 138, '\u0161': 154, '\u017D': 142, '\u017E': 158, '\u0153': 156, '\u0152': 140 };
/* Huruf di luar Latin diganti padanan terdekat; yang tidak punya padanan ditulis tanda tanya */
function hurufP(s) {
  var o = '', a = Array.from(String(s === undefined || s === null ? '' : s).replace(/[\t\u00A0\u2000-\u200A\u202F]/g, ' ').replace(/[\u200B-\u200F\uFE0F\u2060]/g, '').replace(/\u2212/g, '-')); a.forEach(function (c) {
    var k = c.codePointAt(0); if (k === 10) { o += '\n'; return; } if (k < 32) return; if (k < 127 || (k >= 160 && k < 256)) { o += c; return; } if (KHUSUS_W[c]) { o += String.fromCharCode(KHUSUS_W[c]); return; } var n = c.normalize('NFKD').replace(/[\u0300-\u036F]/g, ''); o += n && /^[\x20-\x7E]+$/.test(n) ? n : '?';
  }); return o;
}
function lebarP(s, u, t) { var n = 0, L = LEBAR_H[t ? 1 : 0]; for (var i = 0; i < s.length; i++) { var k = s.charCodeAt(i); n += k < 127 ? L[k - 32] || 556 : k === 151 ? 1000 : k === 149 ? 350 : 600; } return n * u / 1000; }
function bungkusP(s, w, u, t) {
  var o = []; s.split('\n').forEach(function (p) {
    var b = ''; p.split(' ').forEach(function (k) {
      if (b && lebarP(b + ' ' + k, u, t) <= w) { b += ' ' + k; return; } if (!b && lebarP(k, u, t) <= w) { b = k; return; } if (b) { o.push(b); b = ''; }
      while (k && lebarP(k, u, t) > w) { var n = k.length; while (n > 1 && lebarP(k.slice(0, n), u, t) > w) n--; o.push(k.slice(0, n)); k = k.slice(n); } b = k;
    }); o.push(b);
  }); return o;
}
function logoP() {
  return new Promise(function (ok) {
    var g = new Image(); g.onload = function () { try { var c = document.createElement('canvas'), s = Math.min(1, 260 / Math.max(g.width, g.height)); c.width = Math.max(1, Math.round(g.width * s)); c.height = Math.max(1, Math.round(g.height * s)); var x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(g, 0, 0, c.width, c.height); ok({ w: c.width, t: c.height, d: atob(c.toDataURL('image/jpeg', .9).split(',')[1]) }); } catch (e) { ok(null); } }; g.onerror = function () { ok(null); };
    g.src = (App.set.id_logo && Gbr.c[App.set.id_logo]) || ASET('img/logo.png');
  });
}
function biner(s) { var u = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i) & 255; return u; }
function padat(s) { if (!window.CompressionStream) return Promise.resolve(null); return new Response(new Blob([biner(s)]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer().then(function (b) { return new Uint8Array(b); }, function () { return null; }); }
var KERTAS_P = [['A4', 595.28, 841.89], ['A4', 841.89, 595.28], ['A3', 1190.55, 841.89], ['A2', 1683.78, 1190.55]];
/* kolom: judul kolom; baris: array isi. Kertas dipilih sekecil mungkin yang masih memuat semua kolom dengan huruf terbaca. */
function pdfTabel(kolom, baris, nama, judul) {
  var U = 8, PAD = 4, TP = 30, K = kolom.map(hurufP), angka = kolom.map(function (_, i) { return i > 0 && baris.length > 0 && baris.every(function (r) { return typeof r[i] === 'number' || r[i] === '' || r[i] === null || r[i] === undefined; }) && baris.some(function (r) { return typeof r[i] === 'number'; }); });
  var B = baris.map(function (r) { return kolom.map(function (_, i) { var v = r[i]; return hurufP(typeof v === 'number' && i ? v.toLocaleString('id-ID') : v); }); });
  var alami = K.map(function (k, i) { var m = lebarP(k, U, 1), n = Math.max.apply(null, k.split(' ').map(function (x) { return lebarP(x, U, 1); })); B.forEach(function (r) { var s = r[i]; if (s.length > 200) { m = 220; return; } m = Math.max(m, Math.max.apply(null, s.split('\n').map(function (x) { return lebarP(x, U, 0); }))); });   /* nomor, NIK, dan email tidak dipotong ke baris baru */
    B.forEach(function (r) { r[i].split(/[ \n]/).forEach(function (x) { if (x.length * U * .4 > n) n = Math.max(n, Math.min(150, lebarP(x, U, 0))); }); }); return { m: Math.min(220, m) + PAD * 2 + 1, n: Math.max(Math.min(n, 150), Math.min(m, 46)) + PAD * 2 + 1 }; });
  var jm = alami.reduce(function (a, x) { return a + x.m; }, 0), jn = alami.reduce(function (a, x) { return a + Math.max(x.n, Math.min(x.m, x.n + (x.m - x.n) * .45)); }, 0), kt = KERTAS_P.find(function (k) { return k[1] - TP * 2 >= jn; }) || KERTAS_P[3], W = kt[1], T = kt[2], isi = W - TP * 2, sk = 1, nn = alami.reduce(function (a, x) { return a + x.n; }, 0);
  if (nn > isi) { sk = isi / nn; } var lb = alami.map(function (x) { return jm <= isi ? x.m + (isi - jm) * (x.m / jm) : nn >= isi ? x.n * sk : x.n + (isi - nn) * ((x.m - x.n) / Math.max(1, jm - nn)); });
  var u = Math.max(5, U * sk), pad = PAD * Math.max(.6, sk), g = u * 1.28, esc = function (s) { return s.replace(/[\\()]/g, '\\$&'); }, f2 = function (n) { return (Math.round(n * 100) / 100).toString(); };
  return logoP().then(function (lg) {
    var hal = [], c, y, teks = function (s, x, yy, uk, t, w) { c.push('BT /F' + (t ? 2 : 1) + ' ' + f2(uk) + ' Tf ' + (w || '0.12 0.1 0.2') + ' rg ' + f2(x) + ' ' + f2(yy) + ' Td (' + esc(s) + ') Tj ET'); };
    var kepala = K.map(function (k, i) { return bungkusP(k, lb[i] - pad * 2, u, 1); }), tk = Math.max.apply(null, kepala.map(function (x) { return x.length; })) * g + pad * 2;
    var garis = function (y0, t) { var x = TP; c.push('0.78 0.76 0.84 RG 0.5 w'); lb.forEach(function (w) { c.push(f2(x) + ' ' + f2(y0 - t) + ' ' + f2(w) + ' ' + f2(t) + ' re S'); x += w; }); };
    var jdl = function () { c.push('0.937 0.918 0.992 rg ' + f2(TP) + ' ' + f2(y - tk) + ' ' + f2(isi) + ' ' + f2(tk) + ' re f'); garis(y, tk); var x = TP; kepala.forEach(function (l, i) { l.forEach(function (s, n) { teks(s, x + pad, y - pad - u * .8 - n * g, u, 1); }); x += lb[i]; }); y -= tk; };
    var baru = function () { c = []; hal.push(c); y = T - TP; if (hal.length === 1) { var tx = TP; if (lg) { var tl = 40, wl = Math.min(90, tl * lg.w / lg.t); tl = wl * lg.t / lg.w; c.push('q ' + f2(wl) + ' 0 0 ' + f2(tl) + ' ' + f2(TP) + ' ' + f2(y - tl) + ' cm /L Do Q'); tx += wl + 12; } teks(hurufP(App.set.nama_lsp || App.set.nama_singkat || ''), tx, y - 9, 9, 0, '0.37 0.35 0.45'); teks(hurufP(judul || nama), tx, y - 25, 15, 1); teks(hurufP('Dicetak ' + tgl(hariIni()) + ', ' + baris.length.toLocaleString('id-ID') + ' baris'), tx, y - 38, 8, 0, '0.37 0.35 0.45'); y -= 54; } jdl(); };
    baru(); B.forEach(function (r) {
      var L = r.map(function (s, i) { return bungkusP(s, lb[i] - pad * 2, u, 0); }), n = Math.max.apply(null, L.map(function (x) { return x.length; })), dari = 0;
      while (dari < n) { var muat = Math.floor((y - TP - 14 - pad * 2) / g); if (muat < Math.min(n - dari, 3)) { baru(); muat = Math.floor((y - TP - 14 - pad * 2) / g); } var am = Math.min(muat, n - dari), t = am * g + pad * 2; garis(y, t); var x = TP; L.forEach(function (l, i) { l.slice(dari, dari + am).forEach(function (s, k) { if (s) teks(s, angka[i] ? x + lb[i] - pad - lebarP(s, u, 0) : x + pad, y - pad - u * .8 - k * g, u, 0); }); x += lb[i]; }); y -= t; dari += am; }
    });
    hal.forEach(function (x, i) { c = x; var s = 'Halaman ' + (i + 1) + ' dari ' + hal.length; teks(s, W - TP - lebarP(s, 7.5, 0), TP - 14, 7.5, 0, '0.37 0.35 0.45'); teks(hurufP(App.set.nama_singkat || ''), TP, TP - 14, 7.5, 0, '0.37 0.35 0.45'); });
    return Promise.all(hal.map(function (x) { var s = x.join('\n'); return padat(s).then(function (z) { return z ? { d: z, z: 1 } : { d: biner(s) }; }); })).then(function (H) {
      var bag = [], pos = 0, ofs = [], tambah = function (x) { var b = typeof x === 'string' ? biner(x) : x; bag.push(b); pos += b.length; }, obj = function (n, a, d) { ofs[n] = pos; tambah(n + ' 0 obj\n' + a); if (d) { tambah('\nstream\n'); tambah(d); tambah('\nendstream'); } tambah('\nendobj\n'); }, P0 = 7;
      tambah('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n'); obj(1, '<</Type/Catalog/Pages 2 0 R>>'); obj(2, '<</Type/Pages/Count ' + H.length + '/Kids[' + H.map(function (_, i) { return (P0 + i * 2) + ' 0 R'; }).join(' ') + ']>>'); obj(3, '<</Type/Font/Subtype/Type1/BaseFont/Helvetica/Encoding/WinAnsiEncoding>>'); obj(4, '<</Type/Font/Subtype/Type1/BaseFont/Helvetica-Bold/Encoding/WinAnsiEncoding>>');
      if (lg) obj(5, '<</Type/XObject/Subtype/Image/Width ' + lg.w + '/Height ' + lg.t + '/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ' + lg.d.length + '>>', biner(lg.d)); else obj(5, 'null');
      obj(6, '<</Title(' + esc(hurufP(judul || nama)) + ')/Producer(Aplikasi LSP)>>'); H.forEach(function (x, i) { obj(P0 + i * 2, '<</Type/Page/Parent 2 0 R/MediaBox[0 0 ' + f2(W) + ' ' + f2(T) + ']/Resources<</Font<</F1 3 0 R/F2 4 0 R>>' + (lg ? '/XObject<</L 5 0 R>>' : '') + '>>/Contents ' + (P0 + i * 2 + 1) + ' 0 R>>'); obj(P0 + i * 2 + 1, '<<' + (x.z ? '/Filter/FlateDecode' : '') + '/Length ' + x.d.length + '>>', x.d); });
      var xr = pos, n = ofs.length; tambah('xref\n0 ' + n + '\n0000000000 65535 f \n' + ofs.slice(1).map(function (o) { return ('000000000' + o).slice(-10) + ' 00000 n \n'; }).join('') + 'trailer\n<</Size ' + n + '/Root 1 0 R/Info 6 0 R>>\nstartxref\n' + xr + '\n%%EOF\n'); return new Blob(bag, { type: 'application/pdf' });
    });
  }).then(function (b) { unduh(b, nama + '.pdf'); });
}
