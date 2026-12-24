/* aplikasi.js - Sesi, tema, menu, bilah atas, dan router. */
'use strict';
var TEMA = { lavender: ['Lavender', '#2E1F6B', '#6D4AD6', '#5B3BC0', '#EFEAFD', '#F5B301', '#F6F4FC', '#E4DFF2'], birutua: ['Biru Tua Emas', '#0F2A4A', '#1D5FA8', '#174C86', '#E5EFFA', '#F2B632', '#F3F7FB', '#D9E3EE'], hijau: ['Hijau Zamrud', '#0B3B30', '#0F7A5F', '#0B614B', '#E0F4EE', '#F4B740', '#F3FAF7', '#D3E8E0'], marun: ['Marun', '#4A1022', '#A3274B', '#82203C', '#FBE7ED', '#F2B632', '#FCF5F7', '#EFD8DF'], toska: ['Toska', '#0B3C49', '#0E7490', '#0B5C73', '#DFF3F8', '#FBBF24', '#F2FAFC', '#CFE5EC'], indigo: ['Indigo', '#1E1B4B', '#4F46E5', '#4038C7', '#E8E7FD', '#FBBF24', '#F5F5FE', '#DDDCF6'], batu: ['Batu', '#1F2937', '#475569', '#334155', '#E8ECF1', '#F5B301', '#F5F7F9', '#DCE1E8'], merah: ['Merah Bata', '#4C1510', '#B23A25', '#8F2E1D', '#FBE8E4', '#F6C04A', '#FDF6F4', '#F0D9D4'], cokelat: ['Cokelat Kopi', '#3A2418', '#8B5A34', '#704728', '#F6EBE2', '#F0B74A', '#FBF7F3', '#E9DBCF'], zaitun: ['Zaitun', '#2F3A12', '#5F7318', '#4C5C13', '#EFF3DC', '#F0B429', '#F9FAF2', '#DFE5C8'], laut: ['Laut', '#082F49', '#0369A1', '#075985', '#DFF1FC', '#FACC15', '#F2F9FD', '#CDE4F1'], anggrek: ['Anggrek', '#4A0E4E', '#A21CAF', '#86198F', '#FAE8FD', '#FBBF24', '#FDF6FE', '#EFD5F2'], malam: ['Malam', '#111827', '#3B5BDB', '#2F49B0', '#E6EBFD', '#F5B301', '#F4F6FC', '#DBE1F1'], hutan: ['Hutan', '#14331C', '#2F7D32', '#256428', '#E3F3E4', '#F4B740', '#F4FAF4', '#D3E6D4'], jingga: ['Jingga', '#4A2307', '#B45309', '#92430A', '#FCEEDD', '#FCD34D', '#FEF9F3', '#F1DFCB'], magenta: ['Magenta', '#500724', '#BE185D', '#9D174D', '#FCE7F0', '#FBBF24', '#FEF5F9', '#F3D5E1'], biru: ['Biru', '#172554', '#2563EB', '#1D4ED8', '#E4ECFE', '#FBBF24', '#F4F7FE', '#D6E0F7'], teal: ['Teal', '#113A38', '#0F766E', '#0C5F59', '#DDF4F1', '#F5B301', '#F2FAF9', '#CCE6E3'], plum: ['Plum', '#33163F', '#7E3AA0', '#672F84', '#F2E7F8', '#F2B632', '#FAF6FC', '#E4D6EB'], abu: ['Abu Netral', '#262626', '#525252', '#404040', '#ECECEC', '#EAB308', '#F7F7F7', '#DEDEDE'] };
var CORAK = { polos: 'Polos', bubble: 'Bubble', kawung: 'Batik Kawung', parang: 'Batik Parang', titik: 'Titik', kisi: 'Kisi', gelombang: 'Gelombang', diagonal: 'Diagonal', heksagon: 'Heksagon', mendung: 'Mega Mendung' };
function pakaiTema() {
  var s = App.set, t = TEMA[s.tema] || TEMA.lavender, r = document.documentElement, g = LS.a('gelap', false); r.dataset.mode = g ? 'gelap' : 'terang';
  ['--tua', '--utama', '--utama2', '--muda', '--emas', '--latar', '--garis'].forEach(function (k, i) { if (g && i && i !== 4) r.style.removeProperty(k); else r.style.setProperty(k, t[i + 1]); });
  document.body.dataset.corak = s.corak || 'polos'; document.body.dataset.animasi = s.animasi || 'ya'; document.body.dataset.huruf = s.huruf_ukuran || 'normal'; var m = $('meta[name=theme-color]'); if (m) m.content = t[1]; if (s.nama_singkat) document.title = s.nama_singkat;
}

/* ---------- menu: [id, label, ikon, izin, [[tab, label, izin, lencana]]] ---------- */
var TA = 'tugas.asesor';
var MENU = [
  ['dashboard', 'Dashboard', 'layout-dashboard', ['dashboard.lihat', TA], []],
  ['asesi', 'Data Asesi', 'users', ['asesi.lihat', 'nik.putuskan', 'link.kelola', 'impor', TA], [['data', 'Data Asesi', ['asesi.lihat', TA]], ['nik', 'Persetujuan NIK', 'nik.putuskan', 'nik'], ['link', 'Link Asesi', 'link.kelola'], ['impor', 'Impor Excel', 'impor']]],
  ['asesor', 'Asesor', 'user-check', ['asesor.lihat'], [['data', 'Data Asesor', 'asesor.lihat'], ['daftar', 'Persetujuan Pendaftaran', 'asesor.ubah', 'asesor']]],
  ['tuk', 'TUK', 'map-pin', ['tuk.lihat'], []],
  ['link', 'Link Pendaftaran', 'link', ['link.kelola'], [['asesi', 'Asesi', 'link.kelola'], ['asesor', 'Asesor', 'link.kelola']]],
  ['uji', 'Pelaksanaan', 'calendar-days', ['jadwal.lihat', TA], [['jadwal', 'Jadwal Uji', ['jadwal.lihat', TA]], ['hadir', 'Daftar Hadir', ['hadir.ubah', 'jadwal.lihat']], ['ak01', 'AK 01', ['ak01.ubah', 'jadwal.lihat']], ['foto', 'Foto Lapangan', ['foto.ubah', TA]], ['hasil', 'Hasil Uji', ['hasil.isi', TA]], ['laporan', 'Laporan Asesmen', ['laporan.ubah', TA], 'laporan']]],
  ['verif', 'Verifikasi', 'clipboard-check', ['verif.apl01', 'verif.apl02', TA], [['apl01', 'APL 01', 'verif.apl01', 'apl01'], ['apl02', 'APL 02', ['verif.apl02', TA], 'apl02']]],
  ['sertifikat', 'Sertifikat', 'award', ['sertifikat.ubah', 'studio.ubah', 'kompetensi.ubah'], [['penyelesaian', 'Sertifikat Penyelesaian', 'sertifikat.ubah'], ['kompetensi', 'Sertifikat Kompetensi', ['kompetensi.ubah', 'sertifikat.ubah'], 'habis'], ['studio', 'Studio Sertifikat', 'studio.ubah']]],
  ['surat', 'Persuratan', 'mail', ['surat.lihat', 'ttd.setuju', 'stempel', TA], [['register', 'Surat Keluar', ['surat.lihat', TA], 'surat'], ['ttd', 'Persetujuan Tanda Tangan', 'ttd.setuju', 'ttd'], ['jenis', 'Jenis dan Penomoran', 'surat.jenis'], ['kop', 'Kop, Tanda Tangan, Stempel', 'stempel']]],
  ['tagihan', 'Tagihan', 'receipt', ['tagihan.lihat'], []],
  ['pantau', 'Pemantauan', 'chart-line', ['asesi.lihat'], []],
  ['master', 'Master Data', 'database', ['master.lihat'], [['skema', 'Skema', 'master.lihat'], ['instansi', 'Instansi', 'master.lihat'], ['pilihan', 'Pilihan Isian', 'master.lihat'], ['field', 'Field Custom', 'master.lihat']]],
  ['landing', 'Landing Page', 'globe', ['landing.ubah'], [['studio', 'Studio', 'landing.ubah'], ['klien', 'Logo Klien', 'landing.ubah'], ['galeri', 'Galeri Kegiatan', 'landing.ubah'], ['struktur', 'Struktur Organisasi', 'landing.ubah'], ['narahubung', 'Narahubung', 'landing.ubah']]],
  ['cetak', 'Export dan Cetak', 'printer', ['cetak'], [['berkas', 'Cetak Berkas Sekaligus', 'cetak'], ['export', 'Export Data', 'cetak'], ['nama', 'Penamaan Berkas', 'cetak'], ['atur', 'Pengaturan Cetak', 'cetak'], ['riwayat', 'Riwayat Unggahan', 'cetak']]],
  ['pesan', 'Komunikasi', 'message-square', ['link.kelola'], []],
  ['user', 'Manajemen User', 'user-cog', ['user.kelola', 'role.kelola'], [['data', 'User', 'user.kelola'], ['role', 'Role dan Izin', 'role.kelola']]],
  ['sistem', 'Sistem', 'settings', ['pengaturan.ubah', 'audit.lihat', 'data.cek', 'dummy'], [['atur', 'Pengaturan', 'pengaturan.ubah'], ['audit', 'Audit Log', 'audit.lihat'], ['data', 'Backup dan Cek Data', 'data.cek'], ['sampah', 'Tempat Sampah', 'data.cek'], ['dummy', 'Data Dummy', 'dummy']]],
  ['bantuan', 'Bantuan', 'circle-help', [], [['panduan', 'Panduan Pemakaian', []], ['pasang', 'Pasang Aplikasi', []]]]
];
function bolehMenu(z) { z = [].concat(z); return !z.length || punya(z); }
function menuSaya() { return MENU.filter(function (m) { return bolehMenu(m[3]); }); }
function anakMenu(m) { return m[4].filter(function (a) { return bolehMenu(a[2]); }); }

/* ---------- sesi ---------- */
var Sesi = {
  terap: function (b) { App.me = b.me; App.izin = b.izin; App.set = b.set; App.master = b.master || {}; App.pola = b.pola || {}; App.extra = b.extra || {}; App.lencana = b.lencana || {}; App.login = b.login || App.login; App.ganti = b.wajib_ganti; App.perluHp = b.perlu_hp; try { sessionStorage.setItem('lsp_boot', JSON.stringify(b)); } catch (e) { } pakaiTema(); if ($('.kerangka')) Shell.segar(); },
  masuk: function (aksi, p) { Data.bersih(); return API.panggil(aksi, p, { lengkap: true, sesudah: [['auth.boot', {}], ['dash.data', {}]] }).then(function (r) { App.token = r.data.token; LS.s('token', App.token); var b = r.sesudah && r.sesudah[0]; if (b && b.ok) return; return API.panggil('auth.boot').then(Sesi.terap); }); },
  akhiri: function (p) { if (!App.token) { location.hash = '#/masuk'; return; } App.token = ''; App.me = null; LS.s('token', null); Data.bersih(); if (p) roti(p, 'bahaya'); location.hash = '#/masuk'; },
  mulai: function () { try { var b = JSON.parse(sessionStorage.getItem('lsp_boot') || 'null'); if (App.token && b) { Data.pulih(); Sesi.terap(b); API.panggil('auth.boot', {}, { diam: true }).then(function (x) { if (sidik(x) !== sidik(b)) Sesi.terap(x); }).catch(function () { }); return Promise.resolve(); } } catch (e) { } return App.token ? API.panggil('auth.boot').then(Sesi.terap) : Promise.resolve(); }
};
window.addEventListener('storage', function (e) { if (e.key === 'lsp_token' && !e.newValue && App.me) { App.token = ''; App.me = null; Data.bersih(); location.hash = '#/masuk'; } });

/* ---------- kerangka tetap: samping dan atas tidak pernah ikut bergulir ---------- */
function fotoHtml(id, nama, px) { var s = px ? ' style="width:' + px + 'px;height:' + px + 'px;font-size:' + Math.round(px / 3) + 'px"' : '', x = Gbr.html(id, 'foto', nama); return x.replace('class="foto"', 'class="foto"' + s); }
var Shell = {
  pasang: function () {
    document.body.innerHTML = '<div class="bilah"></div>' + (DEMO ? '<div class="demo" style="height:28px;overflow:hidden">Mode demo, data contoh. Isi js/config.js untuk data sungguhan.</div>' : '') + '<div class="kerangka ' + (LS.a('ciut', false) ? 'ciut' : '') + '" ' + (DEMO ? 'style="height:calc(100dvh - 28px)"' : '') + '><aside class="samping" aria-label="Menu utama"><div class="merek"></div><button class="profil-s" data-k="profil"></button><nav class="menu"></nav></aside><div class="utama"><header class="atas"></header><main class="wadah" id="isi"></main></div></div>';
    this.segar(); if (!this.jam) this.jam = setInterval(this.detak, 1000);
  },
  segar: function () {
    var s = App.set, m = App.me, L = App.lencana, sisa = s.lisensi_sampai ? Math.round((new Date(s.lisensi_sampai) - new Date(hariIni())) / 864e5) : null, w = sisa === null ? '' : sisa < 0 ? 'bahaya' : sisa <= +(App.extra.peringatan_lisensi || 90) ? 'awas' : 'ok';
    var lis = '<span class="l ' + (s.no_lisensi ? 'utama' : 'awas') + '">' + (s.no_lisensi ? 'Lisensi ' + h(s.no_lisensi) : 'Nomor lisensi belum diisi') + '</span>' + (sisa === null ? '' : '<span class="l ' + w + '">' + (sisa < 0 ? 'Habis ' : 's.d. ') + tgl(s.lisensi_sampai, 1) + '</span>');
    $('.merek').innerHTML = logo('lg') + '<div class="isi1"><b>' + h(s.nama_singkat) + '</b><small>' + h(s.slogan) + '</small></div>';
    $('.profil-s').innerHTML = fotoHtml(m.foto, m.nama) + '<div class="isi1"><b>' + h(m.nama) + '</b><small>' + h(m.role) + '</small></div>';
    var n = ['nik', 'apl01', 'apl02', 'asesor', 'ttd', 'laporan', 'tagihan'].reduce(function (a, k) { return a + (L[k] || 0); }, 0);
    $('.atas').innerHTML = '<button class="bulat" data-k="menu" aria-label="Simpan atau munculkan menu">' + ik('menu') + '</button><span class="nm">' + h(s.nama_singkat) + '</span><span class="lis baris">' + lis + '</span><span class="jam"><b id="jm"></b><span class="tg"></span><span class="redup"> · Masuk ' + h((App.login || '').slice(11, 16).replace(':', '.')) + '</span></span><button class="bulat" data-k="notif" aria-label="Pemberitahuan, ' + n + ' perlu tindakan">' + ik('bell') + (n ? '<span class="titik">' + (n > 99 ? '99+' : n) + '</span>' : '') + '</button><button class="bulat" data-k="bantu" aria-label="Panduan halaman ini">' + ik('circle-help') + '</button><button class="baris t h pf" data-k="profil" style="padding:0 6px">' + fotoHtml(m.foto, m.nama) + '<div style="text-align:left;line-height:1.25"><span style="color:var(--teks)">' + h(m.nama) + '</span><br><small class="redup" style="font-weight:400">' + h(m.role) + '</small></div></button>';
    var g = $('.menu').scrollTop;
    $('.menu').innerHTML = menuSaya().map(function (x) { var a = anakMenu(x), j = a.reduce(function (n, y) { return n + (y[3] && L[y[3]] || 0); }, 0); return '<a href="#/' + x[0] + (a[0] ? '/' + a[0][0] : '') + '" data-m="' + x[0] + '" title="' + h(x[1]) + '">' + ik(x[2]) + '<span>' + h(x[1]) + '</span>' + (j ? '<span class="n">' + (j > 99 ? '99+' : j) + '</span>' : '') + '</a>'; }).join('') + '<a href="#/keluar" class="keluar" title="Keluar">' + ik('log-out') + '<span>Keluar</span></a>';
    $('.menu').scrollTop = g; this.tandai(); this.detak(); Gbr.isi($('.kerangka'));
  },
  tandai: function () { var id = (location.hash.slice(2).split(/[\/?]/)[0]) || 'dashboard', induk = { profil: 'asesi', skema: 'master', 'jadwal-buat': 'uji', 'asesor-detail': 'asesor', saya: '' }; if (id in induk) id = induk[id]; $$('.menu a').forEach(function (a) { var y = a.dataset.m === id; a.classList.toggle('aktif', y); if (y) { a.setAttribute('aria-current', 'page'); var n = a.parentNode, b = a.offsetTop - n.offsetTop; if (b < n.scrollTop || b + 46 > n.scrollTop + n.clientHeight) n.scrollTop = b - n.clientHeight / 2; } else a.removeAttribute('aria-current'); }); },
  detak: function () { var e = $('#jm'); if (!e) return; var z = App.set.zona || 'WIB', d = new Date(Date.now() + ({ WIB: 7, WITA: 8, WIT: 9 }[z]) * 36e5).toISOString(); e.textContent = d.slice(11, 19).replace(/:/g, '.') + ' ' + z; var t = $('.atas .tg'); if (t) t.textContent = ' · ' + hariTgl(d.slice(0, 10)); },
  pop: function (btn, isi) { var l = $('.pop'); if (l) { l.remove(); if (l._b === btn.dataset.k) return null; } var r = btn.getBoundingClientRect(), p = document.createElement('div'); p.className = 'pop'; p._b = btn.dataset.k; p.innerHTML = isi; p.style.position = 'fixed'; p.style.top = Math.min(r.bottom + 6, innerHeight - 260) + 'px'; if (r.left < innerWidth / 2) p.style.left = Math.max(8, r.left) + 'px'; else p.style.right = Math.max(8, innerWidth - r.right) + 'px'; document.body.appendChild(p); return p; }
};
var NOTIF = [['nik', 'NIK sama menunggu keputusan', 'asesi/nik', 'users'], ['apl01', 'APL 01 menunggu verifikasi', 'verif/apl01', 'clipboard-check'], ['apl02', 'APL 02 menunggu asesor', 'verif/apl02', 'clipboard-check'], ['apl02_lewat', 'APL 02 lewat tenggat', 'verif/apl02?lewat=1', 'clock'], ['asesor', 'Pendaftaran asesor baru', 'asesor/daftar', 'user-check'], ['ttd', 'Dokumen menunggu tanda tangan', 'surat/ttd', 'signature'], ['laporan', 'Laporan perlu diperiksa', 'uji/laporan', 'file-text'], ['surat', 'Surat masih draf', 'surat/register?status=Draf', 'mail'], ['habis', 'Sertifikat asesi akan habis', 'sertifikat/kompetensi?tab=Akan Habis', 'award'], ['asesor_habis', 'Sertifikat asesor akan habis', 'asesor/data?habis=1', 'user-check'], ['tagihan', 'Invoice lewat jatuh tempo', 'tagihan?status=Jatuh tempo', 'receipt']];
document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-k]'), p = $('.pop[style*=fixed]'); if (p && !e.target.closest('.pop') && !(b && b.dataset.k === p._b)) p.remove(); if (p && e.target.closest('.pop a')) p.remove();
  var K = $('.kerangka'); if (K && K.classList.contains('laci') && (e.target.closest('.menu a') || !e.target.closest('.samping,[data-k=menu]'))) K.classList.remove('laci'); if (!b || !App.me) return; var k = b.dataset.k;
  if (k === 'menu') { if (innerWidth <= 760) K.classList.toggle('laci'); else { K.classList.toggle('ciut'); LS.s('ciut', K.classList.contains('ciut')); } }
  if (k === 'notif') Shell.pop(b, NOTIF.filter(function (n) { return App.lencana[n[0]]; }).map(function (n) { return '<a href="#/' + n[2] + '">' + ik(n[3]) + '<span class="isi1">' + n[1] + '</span><span class="l utama">' + App.lencana[n[0]] + '</span></a>'; }).join('') || '<div class="kosong" style="padding:22px">' + ik('circle-check') + '<b>Semua beres</b><span>Tidak ada yang menunggu tindakan.</span></div>');
  if (k === 'bantu') location.hash = '#/bantuan/panduan?untuk=' + (location.hash.slice(2).split(/[\/?]/)[0] || 'dashboard');
  if (k === 'profil') Shell.pop(b, '<a href="#/saya">' + ik('user') + 'Profil saya</a><button class="mi" data-k="gelap">' + ik(LS.a('gelap', false) ? 'sun' : 'moon') + (LS.a('gelap', false) ? 'Mode terang' : 'Mode gelap') + '</button><a href="#/keluar">' + ik('log-out') + 'Keluar</a>');
  if (k === 'gelap') { LS.s('gelap', !LS.a('gelap', false)); pakaiTema(); if ($('.pop')) $('.pop').remove(); }
});

/* ---------- router ----------
   Hal['menu/tab'] = { judul, muat(st,ctx) -> [[aksi,isi]], gambar(ctx,data), siap(ctx,data), atas(ctx,data), aksi:{}, tetap } */
var Hal = {}, Pub = {};
var Router = {
  seq: 0, st: {}, kini: null,
  urai: function () { var x = decodeURIComponent(location.hash.replace(/^#\/?/, '')).split('?'), q = {}; (x[1] || '').split('&').forEach(function (y) { if (y) { var i = y.indexOf('='); q[y.slice(0, i)] = y.slice(i + 1); } }); return { jalur: x[0].split('/').filter(Boolean), q: q }; },
  jalan: function () {
    var u = Router.urai(), j = u.jalur, a = j[0] || ''; $$('.tirai,.pop').forEach(function (x) { x.remove(); }); if (a === 'keluar') { Sesi.akhiri(); return; }
    if (!a || (Pub[a] && a !== 'ganti')) { Router.kini = null; Data.dipakai = {}; Router.seq++; Pub[a || 'beranda'](j.slice(1), u.q, Router.seq); window.scrollTo(0, 0); return; }
    if (!App.me) { LS.s('tuju', location.hash); location.hash = '#/masuk'; return; } if (App.ganti) { Pub.ganti(); return; } if (!$('.kerangka')) Shell.pasang();
    var m = MENU.find(function (x) { return x[0] === a; }), tab = j[1], awal = '#/' + (menuSaya()[0][0]); if (awal === '#/bantuan') awal += '/panduan';
    if (m && !bolehMenu(m[3])) { location.replace(awal); return; } if (m && m[4].length && !anakMenu(m).some(function (t) { return t[0] === tab; })) { location.replace('#/' + a + '/' + anakMenu(m)[0][0]); return; }
    var id = m ? (m[4].length ? a + '/' + tab : a) : a; if (!Hal[id]) { location.replace(awal); return; }
    var c = { id: id, q: u.q, p: m ? j.slice(m[4].length ? 2 : 1) : j.slice(1), menu: m, tab: tab, no: ++Router.seq }, ks = id + '/' + c.p.join('/'); c.st = Router.st[ks] = Router.st[ks] || {};
    if (Object.keys(u.q).length && c.st._q !== location.hash) { Object.keys(c.st).forEach(function (k) { delete c.st[k]; }); Object.assign(c.st, u.q, { hal: 0 }); c.st._q = location.hash; }
    c.basi = function () { return c.no !== Router.seq; }; Router.kini = c; Data.dipakai = {}; Shell.tandai(); Router.lukis(c, true);
  },
  lukis: function (c, baru) {
    var H = Hal[c.id], w = $('#isi'), dt = H.muat ? H.muat(c.st, c) : [], siap = dt.map(function (x) { return Data.ada(x[0], x[1]); }), penuh = siap.every(function (x) { return x !== null; }), t;
    var taruh = function (d) {
      if (c.basi()) return; clearTimeout(t); var g = $('.gulir', w), bd = g && $('.bidang', g), y = !baru && g ? [g.scrollTop, bd ? bd.scrollTop : 0, bd ? bd.scrollLeft : 0] : null, ak = document.activeElement, fk = ak && ak.dataset && ak.dataset.cari !== undefined ? ak.selectionStart : null, isi; c.d = d;
      try { isi = H.gambar(c, d); } catch (e) { console.error(e); isi = kosong('Halaman ini gagal ditampilkan', 'Muat ulang halaman. Bila berulang, hubungi admin.', '', 'triangle-alert'); }
      w.innerHTML = Router.kepala(c, d) + '<div class="gulir ' + (H.tetap ? 'tetap' : '') + '">' + isi + '</div>'; c.el = $('.gulir', w); if (H.siap) H.siap(c, d); pasangTTD(w); Gbr.isi(w);
      if (y) { c.el.scrollTop = y[0]; bd = $('.bidang', c.el); if (bd) { bd.scrollTop = y[1]; bd.scrollLeft = y[2]; } } if (fk !== null) { var s = $('[data-cari]', w); if (s) { s.focus(); s.setSelectionRange(fk, fk); } }
    };
    if (penuh) { taruh(siap); dt.forEach(function (x) { Q(x[0], x[1]); }); return Promise.resolve(); }
    if (baru) t = setTimeout(function () { if (!c.basi()) w.innerHTML = Router.kepala(c, null) + '<div class="gulir ' + (H.tetap ? 'tetap' : '') + '">' + (H.tetap ? '<div class="alat"><span class="rk" style="width:300px;max-width:100%;height:40px;border-radius:12px"></span></div>' + tabel([{ l: 'Nama', w: 240 }, { l: '', w: 200 }, { l: '', w: 170 }, { l: '', w: 170 }, { l: '', w: 170 }], null) : '<div class="kk">' + Array(6).fill('<div class="kartu"><span class="rk" style="width:36px;height:36px;border-radius:50%"></span><br><span class="rk" style="width:60%"></span><br><span class="rk"></span></div>').join('') + '</div>') + '</div>'; }, 90);
    return Promise.all(dt.map(function (x) { return Q(x[0], x[1]); })).then(taruh, function (e) { clearTimeout(t); if (c.basi() || e.code === 'AUTH_REQUIRED') return; if (e.code === 'GANTI_SANDI') { App.ganti = true; Pub.ganti(); return; } w.innerHTML = Router.kepala(c, null) + '<div class="gulir">' + kosong('Data belum bisa dimuat', e.message, '<button class="t u" onclick="Router.segar()">' + ik('refresh-cw') + 'Coba lagi</button>', 'triangle-alert') + '</div>'; });
  },
  kepala: function (c, d) { var H = Hal[c.id], m = c.menu, a = m ? anakMenu(m) : [], j = typeof H.judul === 'function' ? H.judul(c, d) : H.judul || (m ? m[1] : ''); return '<div class="kepala"><div class="baris bungkus">' + (H.balik ? '<a class="bulat" href="' + (typeof H.balik === 'function' ? H.balik(c) : H.balik) + '" aria-label="Kembali">' + ik('arrow-left') + '</a>' : '') + '<div class="isi1"><h1>' + h(j) + '</h1></div>' + (d && H.atas ? H.atas(c, d) : '') + '</div>' + (a.length > 1 ? '<nav class="tab" aria-label="Submenu">' + a.map(function (t) { var n = t[3] && App.lencana[t[3]]; return '<a href="#/' + m[0] + '/' + t[0] + '" class="' + (t[0] === c.tab ? 'aktif' : '') + '">' + h(t[1]) + (n ? '<span class="l awas">' + n + '</span>' : '') + '</a>'; }).join('') + '</nav>' : '') + '</div>'; },
  segar: function () { if (this.kini) return this.lukis(this.kini, false); },
  segarDiam: debounce(function () { var a = document.activeElement, c = Router.kini; if (!c || Hal[c.id].kunciIsi || $('.tirai') || (a && a.closest && a.closest('.gulir') && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && a.dataset.cari === undefined)) return; Router.lukis(c, false); }, 120),
  muat: function () { var c = this.kini; if (!c) return []; var H = Hal[c.id]; return (H.muat ? H.muat(c.st, c) : []).slice(0, 5).concat([['auth.boot', {}]]); }
};
/* Simpan lalu tampilkan data terbaru dalam satu panggilan */
function simpan(b, aksi, p, pesan, akar, o) { return kerja(b, function () { return T(aksi, p, Object.assign({ sesudah: Router.muat() }, o)); }, pesan, akar).then(function (r) { if (!(o && o.diamDiam)) Router.segar(); return r; }); }
document.addEventListener('click', function (e) { var c = Router.kini, b = e.target.closest('[data-a]'); if (!c) return; var hl = e.target.closest('[data-hal]'); if (hl && hl.closest('#isi')) { c.st.hal = +hl.dataset.hal; Router.lukis(c, false).then(function () { var bd = $('.bidang', c.el); if (bd) bd.scrollTop = 0; }); return; } if (b && b.closest('#isi') && Hal[c.id].aksi && Hal[c.id].aksi[b.dataset.a]) { e.preventDefault(); Hal[c.id].aksi[b.dataset.a](c, b, e); } });
document.addEventListener('change', function (e) { var c = Router.kini, b = e.target; if (!c || !b.closest || !b.closest('#isi')) return; if (b.dataset.saring) { c.st[b.dataset.saring] = b.value; c.st.hal = 0; Router.lukis(c, false); } else if (b.dataset.ubah && Hal[c.id].aksi[b.dataset.ubah]) Hal[c.id].aksi[b.dataset.ubah](c, b, e); });
var cariLambat = debounce(function (c, v) { c.st.q = v; c.st.hal = 0; Router.lukis(c, false); }, 260);
document.addEventListener('input', function (e) { var c = Router.kini; if (c && e.target.dataset && e.target.dataset.cari !== undefined && e.target.closest('#isi')) { var q = e.target.value.toLowerCase().trim(), b = $$('#isi .tbl tbody tr:not(.rangka)'), k = b.filter(function (r) { return !q || r.textContent.toLowerCase().indexOf(q) >= 0; }); if (k.length) b.forEach(function (r) { r.hidden = k.indexOf(r) < 0; }); cariLambat(c, e.target.value); } });
function kotakCari(c, ph) { return '<label class="cari">' + ik('search') + '<span class="sr">Cari</span><input class="in" type="search" data-cari value="' + h(c.st.q || '') + '" placeholder="' + h(ph || 'Cari…') + '"></label>'; }
function saring(c, k, l, o, gaya) { return '<select class="in" data-saring="' + k + '" aria-label="' + h(l) + '" style="' + (gaya || 'max-width:220px') + '"><option value="">' + h(l) + '</option>' + o.map(function (x) { x = [].concat(x); return '<option value="' + h(x[0]) + '"' + (String(c.st[k] || '') === String(x[0]) ? ' selected' : '') + '>' + h(x[1] || x[0]) + '</option>'; }).join('') + '</select>'; }
function cocok(q, a) { q = (q || '').toLowerCase().trim(); return !q || a.join(' ').toLowerCase().indexOf(q) >= 0; }
/* Ambil lebih dulu saat kursor atau jari mendekati menu */
var niat = {}; ['pointerover', 'touchstart', 'focusin'].forEach(function (ev) { document.addEventListener(ev, function (e) { var a = e.target.closest && e.target.closest('a[href^="#/"]'); if (!a || !App.me || App.ganti) return; var k = a.getAttribute('href'), j = k.slice(2).split('?')[0].split('/'), id = Hal[j.slice(0, 2).join('/')] ? j.slice(0, 2).join('/') : j[0], H = Hal[id]; if (!H || !H.muat || k.indexOf('?') > 0 || Date.now() - (niat[k] || 0) < 25000) return; niat[k] = Date.now(); try { var p = j.slice(id.split('/').length); Data.prefetch(H.muat(Object.assign({}, Router.st[id + '/' + p.join('/')]), { p: p, q: {} })); } catch (x) { } }, { passive: true }); });

function mulaiAplikasi() {
  if (!DEMO) fetch(CFG.GAS_URL + '?w=1', { mode: 'no-cors' }).catch(function () { }); pakaiTema(); window.addEventListener('hashchange', Router.jalan);
  Sesi.mulai().catch(function (e) { if (e.code === 'JARINGAN') roti(e.message, 'bahaya'); }).then(function () { Router.jalan(); if (App.me && !App.ganti) setTimeout(prefetchAwal, 1200); });
  setInterval(function () { if (document.visibilityState === 'visible' && App.me && !App.ganti && !DEMO) API.panggil('auth.boot', {}, { diam: true }).then(function (b) { if (sidik(b.lencana) !== sidik(App.lencana)) Sesi.terap(b); }).catch(function () { }); }, 120000);
  if ('serviceWorker' in navigator && /^https?:/.test(location.protocol) && !window.ASET_INLINE) navigator.serviceWorker.register('./sw.js').catch(function () { });
}
/* Menu dimuat lebih dulu bertahap: halaman pertama tiap menu, lalu tab lainnya. Klik berikutnya langsung tampil. */
function prefetchAwal() {
  var muat = function (l) { l.forEach(function (id) { var H = Hal[id]; if (H && H.muat && ['sistem/audit', 'sistem/data', 'landing/galeri'].indexOf(id) < 0) try { Data.prefetch(H.muat({}, { p: [], q: {} })); } catch (e) { } }); }, satu = [], lain = [];
  menuSaya().forEach(function (m) { if (!m[4].length) satu.push(m[0]); else anakMenu(m).forEach(function (a, i) { (i ? lain : satu).push(m[0] + '/' + a[0]); }); });
  muat(satu.slice(0, 7)); setTimeout(function () { if (App.me) muat(satu.slice(7)); }, 1500); setTimeout(function () { if (App.me) muat(lain); }, 4000);
}
window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); window._pasang = e; });
