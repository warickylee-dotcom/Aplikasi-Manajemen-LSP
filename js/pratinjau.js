/* pratinjau.js - Dipakai Studio Link Pendaftaran untuk menampilkan halaman asesi dan asesor di dalam bingkai.
   ?pratinjau=asli   : halaman dan jadwal sungguhan, tetapi tidak ada yang dikirim ke server.
   ?pratinjau=contoh : seluruhnya data contoh. Penyimpanan peramban dipisah, jadi sesi admin tidak terganggu. */
var PRATINJAU = (/[?&]pratinjau=(asli|contoh)\b/.exec(location.search) || [])[1] || '';
if (PRATINJAU) (function () {
  var demo = null; try { demo = PRATINJAU === 'asli' ? sessionStorage.getItem('lsp_demo') : null; } catch (e) { }
  var buat = function (m) { return { getItem: function (k) { return Object.prototype.hasOwnProperty.call(m, k) ? m[k] : null; }, setItem: function (k, v) { m[k] = String(v); }, removeItem: function (k) { delete m[k]; }, clear: function () { Object.keys(m).forEach(function (k) { delete m[k]; }); } }; };
  ['sessionStorage', 'localStorage'].forEach(function (n) { try { Object.defineProperty(window, n, { configurable: true, value: buat(n === 'sessionStorage' && demo ? { lsp_demo: demo } : {}) }); } catch (e) { } });
  if (PRATINJAU === 'contoh') window.CONFIG = { GAS_URL: '' };
})();
/* Jawaban tiruan untuk kiriman dari pratinjau jadwal sungguhan */
function tiruKirim(aksi, p) {
  if (aksi === 'daftar.buat') return { sesi: 'pratinjau', token: 'contoh', slug: 'pratinjau', status: 'Draf' }; if (aksi === 'pribadi.kirim') return { status: 'Aktif' }; if (aksi === 'asesorDaftar.kirim') return { nama: 'Nama Contoh' };
  if (aksi === 'pribadi.berkas') return { id: 'x' + Math.random(), nama: p.berkas.nama, kb: Math.round(p.berkas.b64.length * .75 / 1024) }; return null;
}
/* Mode contoh: identitas dan tema mengikuti aplikasi, lalu halaman yang diminta langsung dibuka */
function siapContoh() {
  var s = null, G = null, cx = { nama: 'pratinjau' }; try { if (window.parent !== window) { s = window.parent.App.set; G = window.parent.Gbr; } } catch (e) { }
  if (s) { Object.keys(s).forEach(function (k) { if (k in CC.SET && !/^id_/.test(k) && k !== 'url_aplikasi' && s[k] !== undefined && s[k] !== '') CC.simpanSet(cx, k, String(s[k])); }); if (s.id_logo && G && G.c[s.id_logo]) { Gbr.c[s.id_logo] = G.c[s.id_logo]; CC.simpanSet(cx, 'id_logo', s.id_logo); } }
  var m = /^#\/contoh\/([\w-]+)/.exec(location.hash), apa = m ? m[1] : '', D = CC.ada('Pendaftaran').filter(function (r) { return r.sumber === 'aplikasi' && r.id_asesi && r.id_jadwal; }), j = CC.ada('Jadwal').filter(function (x) { return x.status === 'Terbit'; }), terbit = {}; j.forEach(function (x) { terbit[x.id] = 1; });
  var ke = function (hs) { history.replaceState(null, '', location.pathname + location.search + hs); };
  if (/^asesi/.test(apa)) {
    var r = D.filter(function (x) { return apa === 'asesi-selesai' ? x.status === 'Selesai' && x.hasil === 'Kompeten' : terbit[x.id_jadwal] && x.status === 'Aktif'; })[0] || D[0], o = {};
    if (apa === 'asesi-baru') o = { apl01_status: 'Menunggu', apl01_kirim: CC.waktu(), apl02_status: '', apl02_kirim: '', ak01_berkas: '' }; if (apa === 'asesi-apl02' || apa === 'asesi-isi') o = { apl01_status: 'Disetujui', apl02_status: '', apl02_kirim: '', ak01_berkas: '' }; if (apa === 'asesi-perbaiki') o = { status: 'Perlu perbaikan', apl01_status: 'Dikembalikan', apl01_kirim: '', alasan_status: 'Foto KTP kurang jelas. Unggah ulang.' };
    if (apa === 'asesi-hadir') { o = { apl01_status: 'Disetujui', apl02_status: 'Disetujui', hadir: '', hasil: '' }; CC.ubah(cx, 'Jadwal', r.id_jadwal, { hadir_mode: 'digital', tanggal_mulai: CC.hariIni(), tanggal_selesai: CC.hariIni(), hadir_final: '' }); }
    if (Object.keys(o).length) CC.ubah(cx, 'Pendaftaran', r.id, o); if (apa === 'asesi-apl02' || apa === 'asesi-isi') CC.ada('Apl02').forEach(function (x) { if (x.id_pendaftaran === r.id) CC.ubah(cx, 'Apl02', x.id, { hapus: 'x', id_pendaftaran: '' }); });
    var l = r.slug + '-' + r.token; if (apa !== 'asesi-buka') sessionStorage.setItem('as_' + l, CC.token({ j: 'asesi', p: r.id, k: r.token }, 240)); return ke('#/a/' + l + (apa === 'asesi-isi' ? '/apl02' : ''));
  }
  if (/^asesor-daftar/.test(apa)) { CC.env.setProp('LINK_ASESOR', 'contohlinkasesor'); return ke('#/daftar-asesor/contohlinkasesor'); }
  if (/^asesor/.test(apa)) {
    var h0 = CC.hariIni(), jd = j[0], id = jd && CC.json(jd.asesor, [])[0], a = id ? CC.env.db.get('Asesor', id) : CC.ada('Asesor')[0]; if (jd) { CC.ubah(cx, 'Jadwal', jd.id, { tanggal_mulai: h0, tanggal_selesai: h0, hadir_final: 'ya', status: 'Berjalan', lap_status: '', lap_ttd_asesor: '' }); D.forEach(function (x) { if (x.id_jadwal === jd.id && x.status === 'Aktif') CC.ubah(cx, 'Pendaftaran', x.id, { id_asesor: a.id, hadir: 'ya', apl01_status: 'Disetujui', apl02_status: x.apl02_status || 'Menunggu', apl02_kirim: x.apl02_kirim || CC.waktu() }); }); }
    a = CC.ubah(cx, 'Asesor', a.id, { token: 'contohasesor', slug: CC.slug(a.nama), aktif: 'ya', status_pendaftaran: 'Disetujui' }); var la = a.slug + '-contohasesor'; if (apa === 'asesor-buka') return ke('#/as/' + la);
    App.token = CC.sesiTugas(a); LS.s('token', App.token); LS.s('link_as', la); return ke({ 'asesor-absen': '#/uji/absen', 'asesor-foto': '#/uji/foto', 'asesor-hasil': '#/uji/hasil', 'asesor-laporan': '#/uji/lapasesor' }[apa] || '#/dashboard');
  }
  if (apa === 'daftar' && j[0]) { CC.ubah(cx, 'Jadwal', j[0].id, { batas_link: CC.tambahHari(CC.hariIni(), 7), tanggal_mulai: CC.tambahHari(CC.hariIni(), 10), tanggal_selesai: CC.tambahHari(CC.hariIni(), 10), link_aktif: 'ya', kuota: Number(j[0].kuota) + 20 }); return ke('#/daftar/' + j[0].token); }
  ke('#/');
}
