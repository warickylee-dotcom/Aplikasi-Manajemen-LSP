/* LogikaInti.gs - Alat bantu, enkripsi, izin, login, dan pintu semua aksi.
   Logika murni: hanya memakai CC.env, jadi sama di server, demo, dan pengujian. */
var CC = (typeof CC === 'undefined' || !CC) ? {} : CC;
CC.A = CC.A || {};

/* ---------- alat bantu ---------- */
CC.galat = function (code, message, fields) { var e = new Error(message); e.code = code; e.fields = fields || null; return e; };
CC.cek = function (syarat, pesan, code) { if (!syarat) throw CC.galat(code || 'VALIDATION', pesan); };
/* Isi sel yang bentuknya lain dari yang diharapkan dianggap kosong, supaya satu sel yang rusak tidak menghentikan seluruh halaman */
CC.json = function (s, def) { var r = s; if (!(s && typeof s === 'object')) try { r = s ? JSON.parse(s) : def; } catch (e) { return def; } return def && typeof def === 'object' && (!r || typeof r !== 'object' || (Array.isArray(def) && !Array.isArray(r))) ? def : r; };
CC.teks = function (v, maks) { return String(v === undefined || v === null ? '' : v).replace(/[\u0000-\u0008\u000b-\u001f]/g, '').trim().slice(0, maks || 500); };
CC.BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
CC.HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
CC.ROMAWI = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
CC.JAMZONA = { WIB: 7, WITA: 8, WIT: 9 };
CC.lokal = function (d) { return new Date((d || CC.env.now()).getTime() + (CC.JAMZONA[CC.set('zona')] || 7) * 3600000); };
CC.hariIni = function () { var n = CC.env.now().getTime(), z = CC.set('zona'), m = CC._hari; if (m && m.z === z && n >= m.a && n < m.b) return m.h; var g = (CC.JAMZONA[z] || 7) * 3600000, a = Math.floor((n + g) / 86400000) * 86400000; m = CC._hari = { z: z, a: a - g, b: a - g + 86400000, h: new Date(a).toISOString().slice(0, 10) }; return m.h; };
CC.waktu = function () { return CC.lokal().toISOString().slice(0, 19).replace('T', ' '); };
CC.tglValid = function (s) { if (!/^\d{4}-\d{2}-\d{2}$/.test(s || '')) return false; s = String(s); var y = +s.slice(0, 4), b = +s.slice(5, 7), d = +s.slice(8); return b > 0 && b < 13 && d > 0 && d <= (b === 2 ? (y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0) ? 29 : 28) : b === 4 || b === 6 || b === 9 || b === 11 ? 30 : 31); };
CC.tglPanjang = function (s) { if (!CC.tglValid(s)) return s || ''; var a = s.split('-'); return +a[2] + ' ' + CC.BULAN[a[1] - 1] + ' ' + a[0]; };
CC.hari = function (s) { return CC.tglValid(s) ? CC.HARI[new Date(s + 'T00:00:00Z').getUTCDay()] : ''; };
CC.selisih = function (a, b) { return Math.round((new Date(String(b).slice(0, 10) + 'T00:00:00Z') - new Date(String(a).slice(0, 10) + 'T00:00:00Z')) / 86400000); };
CC.tambahHari = function (s, n) { if (!CC.tglValid(s)) return ''; return new Date(new Date(s + 'T00:00:00Z').getTime() + n * 86400000).toISOString().slice(0, 10); };
CC.tambahTahun = function (s, n) { var a = s.split('-').map(Number), y = a[0] + n; if (a[1] === 2 && a[2] === 29 && !(y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0))) a[2] = 28; return y + '-' + ('0' + a[1]).slice(-2) + '-' + ('0' + a[2]).slice(-2); };
CC.sisaBulan = function (s) { var h = CC.hariIni(), n = 0; while (n < 24 && CC.tambahBulan(h, n) < s) n++; return s < h ? -1 : n; };
CC.tambahBulan = function (s, n) { var a = s.split('-').map(Number), m = a[1] - 1 + n, y = a[0] + Math.floor(m / 12); m = ((m % 12) + 12) % 12; var akhir = new Date(Date.UTC(y, m + 1, 0)).getUTCDate(); return y + '-' + ('0' + (m + 1)).slice(-2) + '-' + ('0' + Math.min(a[2], akhir)).slice(-2); };
CC.umur = function (lahir, pada) { if (!CC.tglValid(lahir)) return ''; var a = lahir.split('-').map(Number), b = (pada || CC.hariIni()).split('-').map(Number), u = b[0] - a[0]; if (b[1] < a[1] || (b[1] === a[1] && b[2] < a[2])) u--; return u; };
CC.hp = function (v) { var s = String(v || '').replace(/[^\d+]/g, ''); if (!s) return ''; if (s.charAt(0) === '+') s = s.slice(1); if (s.charAt(0) === '0') s = '62' + s.slice(1); else if (s.charAt(0) === '8') s = '62' + s; return '+' + s; };
CC.hpValid = function (v) { return /^\+\d{9,15}$/.test(v); };
CC.emailValid = function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v || ''); };
CC.kapital = function (v) {
  v = CC.teks(v); if (!v || CC.set('kapital_otomatis') !== 'ya') return v;
  var singkat = {}; String(CC.set('singkatan')).split(/[\s,]+/).forEach(function (s) { if (s) singkat[s.toUpperCase()] = 1; });
  return v.split(/(\s+|-|\/)/).map(function (w) {
    if (!w || /^[\s\-\/]+$/.test(w)) return w;
    var inti = w.replace(/[^A-Za-z0-9]/g, '');
    if (singkat[inti.toUpperCase()]) return w.toUpperCase();
    if (/^[A-Z][a-z]*\.[A-Z]/.test(w) || /[a-z][A-Z]/.test(w)) return w;                 // gelar seperti S.Kom. atau ejaan khusus
    return w.toLowerCase().replace(/[a-z\u00e0-\u00ff]/, function (c) { return c.toUpperCase(); });
  }).join('');
};
CC.terbilang = function (n) {
  n = Math.floor(Math.abs(Number(n) || 0)); var s = ['nol', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan', 'sepuluh', 'sebelas'];
  function f(x) {
    if (x < 12) return x ? s[x] : ''; if (x < 20) return f(x - 10) + ' belas'; if (x < 100) return f(Math.floor(x / 10)) + ' puluh ' + f(x % 10);
    if (x < 200) return 'seratus ' + f(x - 100); if (x < 1000) return f(Math.floor(x / 100)) + ' ratus ' + f(x % 100); if (x < 2000) return 'seribu ' + f(x - 1000);
    if (x < 1e6) return f(Math.floor(x / 1000)) + ' ribu ' + f(x % 1000); if (x < 1e9) return f(Math.floor(x / 1e6)) + ' juta ' + f(x % 1e6); return f(Math.floor(x / 1e9)) + ' miliar ' + f(x % 1e9);
  }
  return n ? f(n).replace(/\s+/g, ' ').trim() : 'nol';
};
CC.slug = function (s) { return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50); };
CC.samaAman = function (a, b) { a = String(a); b = String(b); if (a.length !== b.length) return false; var r = 0; for (var i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i); return r === 0; };
CC.b64 = function (bytes) { var k = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_', s = ''; for (var i = 0; i < bytes.length; i += 3) { var a = bytes[i], b = bytes[i + 1], c = bytes[i + 2]; s += k[a >> 2] + k[((a & 3) << 4) | ((b || 0) >> 4)] + (b === undefined ? '' : k[((b & 15) << 2) | ((c || 0) >> 6)]) + (c === undefined ? '' : k[c & 63]); } return s; };
CC.b64balik = function (s) { var k = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_', o = [], n = 0, b = 0; for (var i = 0; i < s.length; i++) { var v = k.indexOf(s[i]); if (v < 0) continue; n = (n << 6) | v; b += 6; if (b >= 8) { b -= 8; o.push((n >> b) & 255); n &= (1 << b) - 1; } } return o; };
CC.utf8 = function (s) { s = unescape(encodeURIComponent(s)); var o = []; for (var i = 0; i < s.length; i++) o.push(s.charCodeAt(i)); return o; };
CC.dariUtf8 = function (b) { var s = ''; for (var i = 0; i < b.length; i++) s += String.fromCharCode(b[i]); return decodeURIComponent(escape(s)); };

/* ---------- rahasia: enkripsi, sidik, sandi, token ---------- */
CC.hmac = function (s, kunci) { return CC.b64(CC.env.hmac(s, CC.env.rahasia(kunci || 'SESSION_SECRET'))); };
CC.enkrip = function (t) {                                            // aliran kunci HMAC-SHA256 + tanda keaslian
  t = String(t || ''); if (!t) return ''; var k = CC.env.rahasia('KUNCI_DATA'), n = CC.env.acak(16), d = CC.utf8(t), o = [];
  for (var i = 0; i * 32 < d.length; i++) { var a = CC.env.hmac('e|' + n + '|' + i, k); for (var j = 0; j < 32 && i * 32 + j < d.length; j++) o.push(d[i * 32 + j] ^ a[j]); }
  var c = CC.b64(o); return 'v1.' + n + '.' + c + '.' + CC.b64(CC.env.hmac('m|' + n + '|' + c, k)).slice(0, 16);
};
CC.dekrip = function (s) {
  if (!s) return ''; var p = String(s).split('.'), k = CC.env.rahasia('KUNCI_DATA');
  if (p.length !== 4 || !CC.samaAman(CC.b64(CC.env.hmac('m|' + p[1] + '|' + p[2], k)).slice(0, 16), p[3])) return '';
  var d = CC.b64balik(p[2]), o = [];
  for (var i = 0; i * 32 < d.length; i++) { var a = CC.env.hmac('e|' + p[1] + '|' + i, k); for (var j = 0; j < 32 && i * 32 + j < d.length; j++) o.push(d[i * 32 + j] ^ a[j]); }
  return CC.dariUtf8(o);
};
CC.sidik = function (jenis, nilai) { return CC.hmac(jenis + '|' + String(nilai).toUpperCase().replace(/\s/g, ''), 'KUNCI_SIDIK'); };
CC.hash = function (pass, salt) { var h = String(pass); for (var i = 0; i < 300; i++) h = CC.b64(CC.env.hmac(h + salt, salt)); return h; };
CC.token = function (o, menit) { o.i = CC.env.now().getTime(); o.x = o.i + menit * 60000; var b = CC.b64(CC.utf8(JSON.stringify(o))); return b + '.' + CC.hmac(b); };
CC.bukaToken = function (t) { var p = String(t || '').split('.'); if (p.length !== 2 || !CC.samaAman(CC.hmac(p[0]), p[1])) return null; try { var o = JSON.parse(CC.dariUtf8(CC.b64balik(p[0]))); return o.x > CC.env.now().getTime() ? o : null; } catch (e) { return null; } };

/* ---------- data ---------- */
CC.db = function () { return CC.env.db; };
CC.ada = function (t) { return CC.env.db.all(t).filter(function (r) { return !r.hapus; }); };
CC.ambil = function (t, id, pesan) { var r = id ? CC.env.db.get(t, id) : null; if (!r || r.hapus) { if (pesan) throw CC.galat('NOT_FOUND', pesan); return null; } return r; };
CC.peta = function (t) { var o = {}; CC.env.db.all(t).forEach(function (r) { o[r.id] = r; }); return o; };
CC.baru = function (ctx, t, d) { var w = CC.waktu(); d.id = d.id || CC.env.uuid(); d.dibuat = w; d.diubah = w; d.pengubah = ctx && ctx.nama || 'sistem'; d.hapus = ''; if (ctx && ctx.dummy) d.dummy = 'ya'; else d.dummy = d.dummy || ''; CC.env.db.insert(t, [d]); return d; };
CC.ubah = function (ctx, t, id, patch) { patch.diubah = CC.waktu(); patch.pengubah = ctx && ctx.nama || 'sistem'; CC.env.db.update(t, id, patch); return CC.env.db.get(t, id); };
CC._set = null;
CC.setSemua = function () { if (CC._set && CC._set.v === CC.env.db.versi('Pengaturan')) return CC._set.d; var d = {}; Object.keys(CC.SET).forEach(function (k) { d[k] = CC.SET[k][0]; }); CC.env.db.all('Pengaturan').forEach(function (r) { if (r.kunci in CC.SET && r.nilai !== '') d[r.kunci] = r.nilai; }); CC._set = { v: CC.env.db.versi('Pengaturan'), d: d }; return d; };
CC.set = function (k) { return CC.setSemua()[k]; };
CC.simpanSet = function (ctx, k, v) { var r = CC.env.db.all('Pengaturan').filter(function (x) { return x.kunci === k; }); if (r.length) r.forEach(function (x) { CC.ubah(ctx, 'Pengaturan', x.id, { nilai: v }); }); else CC.baru(ctx, 'Pengaturan', { kunci: k, nilai: v }); CC._set = null; };
CC.setPublik = function () { var s = CC.setSemua(), o = {}; Object.keys(CC.SET).forEach(function (k) { if (CC.SET[k][1] && k !== 'lisensi_sampai') o[k] = s[k]; }); return o; };   // masa berlaku lisensi hanya untuk pengguna yang masuk
CC.log = function (ctx, aksi, objek, rincian) { CC.env.db.catat('Audit_Log', { id: CC.env.uuid(), dibuat: CC.waktu(), waktu: CC.waktu(), pelaku: ctx && ctx.nama || 'Tamu', peran: ctx && ctx.role || '', aksi: aksi, objek: CC.teks(objek, 200), rincian: CC.teks(typeof rincian === 'object' ? JSON.stringify(CC.redaksi(rincian)) : rincian, 900), dummy: ctx && ctx.dummy ? 'ya' : '' }); };
CC.redaksi = function (o, d) { d = d || 0; if (o === null || typeof o !== 'object' || d > 4) return o; if (Array.isArray(o)) return o.map(function (x) { return CC.redaksi(x, d + 1); }); var r = {}; Object.keys(o).forEach(function (k) { r[k] = /(token|password|sandi|secret|rahasia|api|hash|salt|nik|npwp|rekening|paspor)/i.test(k) ? '[DISAMARKAN]' : CC.redaksi(o[k], d + 1); }); return r; };
/* Perubahan yang menimpa milik orang lain ditolak */
CC.cekVersi = function (r, versi) { if (versi && r.diubah !== versi) throw CC.galat('CONFLICT', 'Data ini baru saja diubah oleh ' + (r.pengubah || 'pengguna lain') + '. Muat ulang dulu sebelum menyimpan.'); };

/* ---------- berkas ---------- */
CC.TANDA = { 'application/pdf': /^JVBERi/, 'image/jpeg': /^\/9j\//, 'image/png': /^iVBORw0KGgo/ };
CC.simpanBerkas = function (f, o) {                                  // f = {nama, mime, b64}; o = {jenis:'pdf'|'gambar'|'keduanya', mb, folder, nama}
  CC.cek(f && f.b64, 'Berkas belum dipilih.');
  var boleh = o.jenis === 'pdf' ? ['application/pdf'] : o.jenis === 'gambar' ? ['image/jpeg', 'image/png'] : ['application/pdf', 'image/jpeg', 'image/png'];
  CC.cek(boleh.indexOf(f.mime) >= 0 && CC.TANDA[f.mime].test(f.b64), o.jenis === 'pdf' ? 'Berkas harus PDF.' : o.jenis === 'gambar' ? 'Gambar harus JPEG atau PNG.' : 'Berkas harus PDF, JPEG, atau PNG.');
  var kb = Math.round(f.b64.length * 0.75 / 1024), maks = Math.min(10, Number(o.mb || CC.set('maks_mb')) || 2);
  CC.cek(kb <= maks * 1024, 'Ukuran berkas ' + (kb / 1024).toFixed(1).replace('.', ',') + ' MB, batasnya ' + maks + ' MB. Kecilkan dulu, lalu unggah lagi.');
  return { id: CC.env.simpanBerkas({ nama: o.nama || CC.teks(f.nama, 120) || 'berkas', mime: f.mime, b64: f.b64, folder: o.folder || 'Umum' }), kb: kb };
};

/* ---------- izin dan sesi ---------- */
CC.izinUser = function (u) { var r = CC.env.db.all('Role').filter(function (x) { return x.nama === u.role && !x.hapus; })[0]; var a = r ? CC.json(r.izin, []) : []; a = a.concat(CC.json(u.izin_tambahan, []) || []); if (CC.ada('Penanda_Tangan').some(function (x) { return x.id_user === u.id; })) a.push('ttd.saya'); return a; };
CC.sesiTugas = function (a) { return CC.token({ j: 'tugas', a: a.id, k: a.token }, Number(CC.set('sesi_menit')) || 60); };
/* Asesor yang masuk lewat link pribadinya: hanya bisa mengerjakan jadwal miliknya sendiri, tanpa akun dan password */
CC.ctxTugas = function (a) { var u = { id: 'as_' + a.id, nama: CC.namaAsesor(a), username: '', email: a.email, no_hp: a.no_hp, foto: a.id_foto || '', role: 'Asesor', id_asesor: a.id, id_ttd: a.id_ttd, status: 'Aktif', diubah: a.diubah, wajib_ganti: '' }; return { id: u.id, nama: u.nama, role: 'Asesor', izin: ['tugas.asesor'], u: u, id_asesor: a.id, login: '', link: true }; };
CC.asesorSiap = function (a) { return !!a && !a.hapus && a.aktif !== 'tidak' && a.status_pendaftaran === 'Disetujui'; };
CC.verifikasi = function (token, sesi) {
  var t = CC.bukaToken(token); if (!t) return null;
  if (t.j === 'tugas') { var s = CC.env.db.get('Asesor', t.a); if (!CC.asesorSiap(s) || !s.token || s.token !== t.k) return null; if (CC.env.now().getTime() - t.i > 300000 && sesi) sesi.tokenBaru = CC.sesiTugas(s); return CC.ctxTugas(s); }
  if (t.j !== 'asesi' && t.j !== 'user') return null;
  if (t.j === 'asesi') { var p = CC.env.db.get('Pendaftaran', t.p); if (!p || p.hapus || p.token !== t.k) return null; if (CC.env.now().getTime() - t.i > 300000 && sesi) sesi.tokenBaru = CC.token({ j: 'asesi', p: t.p, k: t.k }, 240); return { id: 'a_' + p.id, nama: 'Asesi', role: 'Asesi', izin: [], daftar: p }; }
  var u = CC.env.db.get('User', t.u); if (!u || u.hapus || u.status !== 'Aktif' || String(u.versi_sesi || 1) !== String(t.v)) return null;
  if (CC.env.now().getTime() - t.i > 300000 && sesi) sesi.tokenBaru = CC.sesiUser(u, t.l);
  return { id: u.id, nama: u.nama, role: u.role, izin: CC.izinUser(u), u: u, id_asesor: u.id_asesor || '', login: t.l };
};
CC.sesiUser = function (u, login) { return CC.token({ j: 'user', u: u.id, v: String(u.versi_sesi || 1), l: login || CC.waktu() }, Number(CC.set('sesi_menit')) || 60); };
CC.punya = function (ctx, izin) { return !!ctx && (ctx.izin.indexOf('*') >= 0 || [].concat(izin).some(function (i) { return ctx.izin.indexOf(i) >= 0; })); };
CC.aksi = function (n) { return Object.prototype.hasOwnProperty.call(CC.A, n) ? CC.A[n] : null; };
CC.handle = function (req, ctxSiap) {
  var a = CC.aksi(req.action), sesi = {}, res;
  try {
    if (!a) throw CC.galat('NOT_FOUND', 'Aksi tidak dikenal.'); if (req.payload && req.payload.ids && !Array.isArray(req.payload.ids)) req.payload.ids = [];
    var ctx = ctxSiap || null;
    if (!ctx && req.token) ctx = CC.verifikasi(req.token, sesi);
    if (!a.publik) {
      if (!ctx) throw CC.galat('AUTH_REQUIRED', 'Sesi berakhir. Silakan masuk lagi.');
      if (a.asesi) { if (!ctx.daftar) throw CC.galat('AUTH_REQUIRED', 'Buka link pribadi Anda lagi.'); }
      else if (ctx.daftar) throw CC.galat('FORBIDDEN', 'Halaman ini khusus tim LSP.');
      else {
        if (ctx.u.wajib_ganti === 'ya' && ['auth.ganti', 'auth.boot'].indexOf(req.action) < 0) throw CC.galat('GANTI_SANDI', 'Ganti password dulu sebelum memakai aplikasi.');
        if (a.izin && !CC.punya(ctx, a.izin)) throw CC.galat('FORBIDDEN', 'Anda tidak punya izin untuk tindakan ini.');
      }
    }
    /* Kiriman yang sama (koneksi putus lalu dikirim ulang) tidak dikerjakan dua kali. Nomor kirim dibuat di perangkat. */
    var rid = a.tulis && !a.tanpaKunci && /^[\w-]{16,60}$/.test(req.rid || '') && !/^auth\./.test(req.action) && CC.env.ingat ? (ctx ? ctx.id : 'p') + '_' + req.rid : '', isi = 0;
    var jalan = function () { if (!rid) return a.fn(ctx, req.payload || {}); var l = CC.env.ingat(rid); if (l) return l.d; var d = a.fn(ctx, req.payload || {}); isi = 1; CC.env.ingat(rid, { d: d === undefined ? null : d }); return d; };
    var data = a.tulis && !a.tanpaKunci ? CC.env.kunci(jalan) : jalan();
    res = { ok: true, data: data === undefined ? null : data };
  } catch (e) {
    if (isi) CC.env.ingat(rid, null);
    if (!e.code && a && !a.tulis && typeof galatLayanan_ === 'function' && galatLayanan_(e)) e = CC.galat('SERVER_BUSY', 'Layanan Google sedang sibuk. Mencoba lagi otomatis.');
    if (!e.code) { CC.env.db.catat('Log_Error', { id: CC.env.uuid(), dibuat: CC.waktu(), waktu: CC.waktu(), aksi: req.action, pesan: CC.teks((e && e.stack) || e, 900) }); }
    res = { ok: false, error: { code: e.code || 'SERVER', message: e.code ? e.message : 'Terjadi kesalahan di server. Rinciannya sudah dicatat di Log Error.', fields: e.fields || undefined } };
  }
  if (sesi.tokenBaru) res.tokenBaru = sesi.tokenBaru;
  return res;
};

/* ---------- login ---------- */
CC.berhasilMasuk = function (u, cara) {
  CC.ubah({ nama: u.nama }, 'User', u.id, { gagal_login: 0, terkunci_sampai: '', terakhir_login: CC.waktu(), batas_aktif: '', sandi_lupa: '', garam_lupa: '', lupa_sampai: '' });
  CC.log({ nama: u.nama, role: u.role }, 'Masuk', u.username, cara); return { token: CC.sesiUser(u), wajib_ganti: u.wajib_ganti === 'ya', me: CC.saya(u) };
};
CC.saya = function (u) { return { id: u.id, nama: u.nama, username: u.username, email: u.email, no_hp: u.no_hp, foto: u.foto, role: u.role, id_asesor: u.id_asesor || '', punya_ttd: !!u.id_ttd, link: /^as_/.test(u.id) || undefined }; };
CC.A['auth.login'] = { publik: 1, tulis: 1, fn: function (ctx, p) {
  var nama = CC.teks(p.username, 100).toLowerCase(), u = !nama ? null : CC.ada('User').filter(function (x) { return String(x.username).toLowerCase() === nama || String(x.email).toLowerCase() === nama; })[0];
  var umum = 'Username atau password salah.', kini = CC.env.now().getTime();
  if (!u) { CC.hash(String(p.password), 'garam-tiruan'); throw CC.galat('LOGIN', umum); }
  /* Password sementara dari Lupa password. Password lama tetap berlaku sampai yang sementara ini benar-benar dipakai. */
  if (u.status === 'Aktif' && u.sandi_lupa && CC.waktu() <= u.lupa_sampai && CC.samaAman(CC.hash(String(p.password), u.garam_lupa), u.sandi_lupa)) { u = CC.ubah({ nama: u.nama }, 'User', u.id, { hash: u.sandi_lupa, salt: u.garam_lupa, wajib_ganti: 'ya', versi_sesi: Number(u.versi_sesi || 1) + 1 }); return CC.berhasilMasuk(u, 'password sementara'); }
  if (Number(u.terkunci_sampai) > kini) throw CC.galat('LOGIN', 'Akun terkunci sementara. Coba lagi ' + Math.ceil((u.terkunci_sampai - kini) / 60000) + ' menit lagi.');
  if (u.status !== 'Aktif') throw CC.galat('LOGIN', 'Akun ini tidak aktif. Hubungi admin LSP.');
  if (!CC.samaAman(CC.hash(String(p.password), u.salt), u.hash)) {
    var g = Number(u.gagal_login || 0) + 1, patch = { gagal_login: g }; if (g >= Number(CC.set('batas_gagal'))) { patch.gagal_login = 0; patch.terkunci_sampai = kini + CC.set('kunci_menit') * 60000; }
    CC.ubah({ nama: u.nama }, 'User', u.id, patch); CC.log({ nama: u.nama, role: u.role }, 'Gagal masuk', u.username, ''); return { gagal: patch.terkunci_sampai ? 'Terlalu banyak percobaan. Akun terkunci ' + CC.set('kunci_menit') + ' menit.' : umum };
  }
  if (u.wajib_ganti === 'ya' && u.batas_aktif && CC.waktu() > u.batas_aktif) throw CC.galat('LOGIN', 'Password awal sudah tidak berlaku. Minta admin membuka akun Anda.');
  return CC.berhasilMasuk(u, 'password');
} };
CC.A['auth.google'] = { publik: 1, tulis: 1, fn: function (ctx, p) { var email = CC.env.googleEmail(p.kredensial, CC.set('google_client_id')); CC.cek(email, 'Akun Google tidak bisa diperiksa.', 'LOGIN'); var u = CC.ada('User').filter(function (x) { return String(x.email).toLowerCase() === email.toLowerCase() && x.status === 'Aktif'; })[0]; CC.cek(u, 'Email ' + email + ' belum terdaftar. Hubungi admin LSP.', 'LOGIN'); return CC.berhasilMasuk(u, 'Google'); } };
CC.sandiKuat = function (s) { s = String(s || ''); CC.cek(s.length >= 8 && /[A-Za-z]/.test(s) && /\d/.test(s), 'Password minimal 8 karakter, berisi huruf dan angka.'); CC.cek(s !== '12345678', 'Password itu tidak boleh dipakai.'); };
CC.A['auth.ganti'] = { tulis: 1, fn: function (ctx, p) {
  CC.cek(!ctx.link, 'Anda masuk lewat link asesor, jadi tidak memakai password.');
  var u = CC.ambil('User', ctx.id); CC.cek(CC.samaAman(CC.hash(String(p.lama), u.salt), u.hash), 'Password lama tidak cocok.');
  if (u.wajib_ganti === 'ya' && u.no_hp) CC.cek(String(p.hp4) === String(u.no_hp).slice(-4), 'Empat digit terakhir nomor HP tidak cocok.');
  CC.sandiKuat(p.baru); CC.cek(p.baru !== p.lama, 'Password baru harus berbeda.'); var salt = CC.env.acak(24);
  u = CC.ubah(ctx, 'User', u.id, { hash: CC.hash(p.baru, salt), salt: salt, wajib_ganti: '', batas_aktif: '', sandi_lupa: '', garam_lupa: '', lupa_sampai: '', versi_sesi: Number(u.versi_sesi || 1) + 1 }); CC.log(ctx, 'Ganti password', u.username, ''); return { token: CC.sesiUser(u), me: CC.saya(u) };
} };
CC.A['auth.lupa'] = { publik: 1, tulis: 1, fn: function (ctx, p) {
  var n = CC.teks(p.username, 100).toLowerCase(), u = CC.ada('User').filter(function (x) { return (String(x.username).toLowerCase() === n || String(x.email).toLowerCase() === n) && x.status === 'Aktif' && x.email; })[0];
  if (n && u && CC.env.batas('lupa_' + u.id, 3, 3600)) { var s = CC.env.acak(10) + '7', gr = CC.env.acak(24); CC.ubah({ nama: u.nama }, 'User', u.id, { sandi_lupa: CC.hash(s, gr), garam_lupa: gr, lupa_sampai: CC.tambahHari(CC.hariIni(), 1) + ' ' + CC.waktu().slice(11) }); CC.antre('EMAIL', u.email, u.nama, 'Password sementara ' + CC.set('nama_singkat'), 'Halo ' + u.nama + ',\n\nPassword sementara Anda: ' + s + '\nBerlaku 24 jam dan wajib diganti saat masuk.\n\n' + CC.set('nama_lsp'), true); }
  return 'Bila akun itu terdaftar, password sementara dikirim ke emailnya.';
} };
CC.sandiSementara = function (ctx, u, s) { var salt = CC.env.acak(24); CC.ubah(ctx, 'User', u.id, { hash: CC.hash(s, salt), salt: salt, wajib_ganti: 'ya', gagal_login: 0, terkunci_sampai: '', sandi_lupa: '', garam_lupa: '', lupa_sampai: '', batas_aktif: CC.tambahHari(CC.hariIni(), 1) + ' ' + CC.waktu().slice(11), versi_sesi: Number(u.versi_sesi || 1) + 1 }); };
CC.antre = function (kanal, tujuan, nama, subjek, isi, paksa, kunci) { if (!paksa && kunci && String(CC.set('email_mati')).split(',').indexOf(kunci) >= 0) return; if (!paksa && CC.set(kanal === 'WA' ? 'notif_wa' : 'notif_email') !== 'ya') return; if (!tujuan) return; CC.env.db.catat('Antrean', { id: CC.env.uuid(), dibuat: CC.waktu(), kanal: kanal, tujuan: tujuan, nama: nama, subjek: subjek, isi: isi, status: 'Antri', percobaan: 0 }); CC.env.antreanBaru(); };

CC.A['auth.boot'] = { fn: function (ctx) {
  var s = CC.setSemua(), pub = CC.setPublik(); pub.lisensi_sampai = s.lisensi_sampai; if (ctx.u.wajib_ganti === 'ya') return { me: CC.saya(ctx.u), wajib_ganti: true, perlu_hp: !!ctx.u.no_hp, set: pub, izin: [], lencana: {} };
  var m = {}; CC.ada('Master_Data').forEach(function (r) { if (r.aktif === 'tidak') return; (m[r.kategori] = m[r.kategori] || []).push([Number(r.urutan) || 0, r.nilai]); });
  Object.keys(m).forEach(function (k) { m[k] = m[k].sort(function (a, b) { return a[0] - b[0]; }).map(function (x) { return x[1]; }); });
  var pola = {}; Object.keys(CC.POLA).forEach(function (k) { pola[k] = CC.POLA[k]; }); CC.ada('Pola_Nama').forEach(function (r) { pola[r.jenis] = r.pola; });
  return { me: CC.saya(ctx.u), izin: ctx.izin, set: pub, extra: { peringatan_lisensi: s.peringatan_lisensi, tenggat_apl02: s.tenggat_apl02, pasang: !s.pasang_selesai && CC.punya(ctx, 'pengaturan.ubah'), cetak: CC.json(s.cetak, {}), nik_tampil: s.nik_tampil, dash_kartu: s.dash_kartu, dash_tata: ctx.u.dash_tata || '', siswa: CC.punya(ctx, 'asesi.ubah') && CC.ada('Sumber_Siswa').length > 0, instruktur: CC.punya(ctx, 'asesor.ubah') && CC.ada('Sumber_Instruktur').length > 0 }, master: m, pola: pola, lencana: CC.lencana(ctx), login: ctx.login };
} };
CC.A['profil.simpan'] = { tulis: 1, fn: function (ctx, p) {
  if (ctx.link) { var as = CC.ambil('Asesor', ctx.id_asesor, 'Data asesor tidak ditemukan.'), ox = {}; if (p.email !== undefined) { CC.cek(CC.emailValid(p.email), 'Format email belum benar.'); ox.email = CC.teks(p.email, 120); } if (p.no_hp !== undefined) { ox.no_hp = CC.hp(p.no_hp); CC.cek(CC.hpValid(ox.no_hp), 'Nomor HP belum benar.'); } if (p.ttd) { ox.id_ttd = CC.simpanBerkas(p.ttd, { jenis: 'gambar', folder: 'Tanda Tangan', nama: 'TTD ' + as.nama }).id; if (as.id_user && CC.ambil('User', as.id_user)) CC.ubah(ctx, 'User', as.id_user, { id_ttd: ox.id_ttd }); } if (p.kuasa_apl02 !== undefined) { ox.kuasa_apl02 = p.kuasa_apl02 ? 'ya' : ''; CC.log(ctx, p.kuasa_apl02 ? 'Memberi kuasa APL 02' : 'Mencabut kuasa APL 02', as.nama, 'lewat link asesor'); } return CC.saya(CC.ctxTugas(CC.ubah(ctx, 'Asesor', as.id, ox)).u); }
  var u = ctx.u, patch = {}; if (p.email !== undefined) { CC.cek(!p.email || CC.emailValid(p.email), 'Format email belum benar.'); patch.email = CC.teks(p.email, 120); CC.cek(!patch.email || !CC.ada('User').some(function (x) { return x.id !== u.id && String(x.email).toLowerCase() === patch.email.toLowerCase(); }), 'Email itu sudah dipakai user lain.'); } if (p.no_hp !== undefined) patch.no_hp = CC.hp(p.no_hp);
  if (p.foto) patch.foto = CC.simpanBerkas(p.foto, { jenis: 'gambar', folder: 'Profil', nama: 'Foto ' + u.nama }).id;
  if (p.ttd) { patch.id_ttd = CC.simpanBerkas(p.ttd, { jenis: 'gambar', folder: 'Tanda Tangan', nama: 'TTD ' + u.nama }).id; if (u.id_asesor) CC.ubah(ctx, 'Asesor', u.id_asesor, { id_ttd: patch.id_ttd }); }
  if (p.kuasa_apl02 !== undefined && u.id_asesor) { CC.ubah(ctx, 'Asesor', u.id_asesor, { kuasa_apl02: p.kuasa_apl02 ? 'ya' : '' }); CC.log(ctx, p.kuasa_apl02 ? 'Memberi kuasa APL 02' : 'Mencabut kuasa APL 02', u.nama, ''); }
  u = CC.ubah(ctx, 'User', u.id, patch); return CC.saya(u);
} };
