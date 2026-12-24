/* LogikaMaster.gs - Master data, skema, asesor, TUK, dan jadwal uji. */
var CC = (typeof CC === 'undefined' || !CC) ? {} : CC;
CC.A = CC.A || {};

/* ---------- master sederhana ----------
   k = kolom huruf kapital otomatis, w = wajib, pakai = [tabel, kolom] yang mencegah penghapusan */
CC.M = {
  Instansi: { lihat: ['master.lihat', 'surat.lihat', 'tagihan.lihat'], ubah: 'master.ubah', kol: 'nama jenis alamat narahubung telepon email', k: 'nama alamat narahubung', w: 'nama' },
  Master_Data: { lihat: 'master.lihat', ubah: 'master.ubah', kol: 'kategori nilai urutan aktif', k: '', w: 'kategori nilai' },
  Field_Custom: { lihat: 'master.lihat', ubah: 'master.ubah', kol: 'formulir label tipe pilihan wajib tampil urutan', k: '', w: 'label tipe' },
  TUK: { lihat: ['tuk.lihat', 'jadwal.lihat'], ubah: 'tuk.ubah', kol: 'nama jenis alamat provinsi kab_kota kode_pos kapasitas status nama_pic telepon_pic tuk_sejak status_verifikasi berlaku_sampai verifikator', k: 'nama alamat nama_pic verifikator', w: 'nama jenis alamat kapasitas', pakai: ['Jadwal', 'id_tuk'], berkas: { id_spt_verifikator: 'pdf', id_sk_tuk: 'pdf' } },
  Fungsi_Surat: { lihat: 'surat.lihat', ubah: 'surat.jenis', kol: 'nama kode kepanjangan id_jenis perihal isi', k: '', w: 'nama kode', panjang: 'isi id_jenis' },
  Template_Invoice: { lihat: ['tagihan.lihat', 'tagihan.ubah'], ubah: 'tagihan.ubah', kol: 'nama atur bawaan', k: '', w: 'nama', panjang: 'atur' },
  Jenis_Surat: { lihat: 'surat.lihat', ubah: 'surat.jenis', kol: 'nama kode kepanjangan pola digit reset pakai_fungsi perihal isi', k: '', w: 'nama kode pola', panjang: 'isi', pakai: ['Surat', 'id_jenis'] },
  Logo_Klien: { lihat: 'landing.ubah', ubah: 'landing.ubah', kol: 'nama urutan tampil', k: '', w: 'nama', berkas: { id_logo: 'gambar' } },
  Struktur: { lihat: 'landing.ubah', ubah: 'landing.ubah', kol: 'jabatan nama urutan atasan', k: 'nama', w: 'jabatan nama', berkas: { id_foto: 'gambar' } },
  Galeri: { lihat: 'landing.ubah', ubah: 'landing.ubah', kol: 'judul tanggal tampil', k: '', w: 'judul', berkas: { id_foto: 'gambar' } },
  Narahubung: { lihat: 'landing.ubah', ubah: 'landing.ubah', kol: 'nama jabatan telepon jam urutan', k: 'nama', w: 'nama telepon' },
  Wilayah_Koreksi: { lihat: 'master.lihat', ubah: 'master.ubah', kol: 'provinsi kab_kota kecamatan kelurahan kode_pos', k: '', w: 'provinsi kab_kota kecamatan kelurahan kode_pos' },
  Desain_Sertifikat: { lihat: ['studio.ubah', 'sertifikat.ubah'], ubah: 'studio.ubah', kol: 'nama orientasi isian kalimat bawaan atur', k: '', w: 'nama', panjang: 'isian kalimat atur', berkas: { id_latar: 'gambar' }, pakai: ['Sertifikat', 'id_desain'] }
};
CC.mConf = function (ctx, t, ubah) { var c = CC.M[t]; CC.cek(c, 'Master tidak dikenal.'); CC.cek(CC.punya(ctx, ubah ? c.ubah : [].concat(c.lihat, c.ubah)), 'Anda tidak punya izin untuk data ini.', 'FORBIDDEN'); return c; };
CC.polos = function (r) { var o = {}; Object.keys(r).forEach(function (k) { if (['hapus', 'nik_enkripsi', 'nik_hmac', 'npwp_enkripsi', 'rekening_enkripsi', 'isian_baru', 'token', 'hash', 'salt'].indexOf(k) < 0) o[k] = r[k]; }); return o; };
CC.A['m.list'] = { fn: function (ctx, p) { CC.mConf(ctx, p.t); return CC.ada(p.t).map(CC.polos).sort(function (a, b) { return (Number(a.urutan) || 0) - (Number(b.urutan) || 0) || String(a.nama || a.label || a.nilai || '').localeCompare(String(b.nama || b.label || b.nilai || '')); }); } };
CC.A['m.simpan'] = { tulis: 1, fn: function (ctx, p) {
  var c = CC.mConf(ctx, p.t, true), d = p.data || {}, o = {}, kap = c.k.split(' '), pj = (c.panjang || '').split(' '), salah = {};
  c.kol.split(' ').forEach(function (k) { if (d[k] === undefined) return; var v = CC.teks(d[k], pj.indexOf(k) >= 0 ? 20000 : 500); if (pj.indexOf(k) >= 0) v = String(d[k] || '').slice(0, 20000); o[k] = kap.indexOf(k) >= 0 ? CC.kapital(v) : v; });
  var lama = d.id ? CC.ambil(p.t, d.id, 'Data sudah tidak ada.') : null;
  c.w.split(' ').forEach(function (k) { if (!lama && !o[k] || o[k] === '') salah[k] = 'Wajib diisi.'; });
  if (o.telepon_pic) o.telepon_pic = CC.hp(o.telepon_pic); if (o.email && !CC.emailValid(o.email)) salah.email = 'Format email belum benar.';
  if (Object.keys(salah).length) throw CC.galat('VALIDATION', 'Masih ada isian yang perlu diperbaiki.', salah);
  if (p.t === 'Jenis_Surat') CC.cek(/\{nomor\}/.test(o.pola || (lama && lama.pola)), 'Pola nomor harus memuat {nomor}.');
  if (lama) CC.cekVersi(lama, d.diubah);
  Object.keys(c.berkas || {}).forEach(function (k) { if (d[k] && d[k].b64) o[k] = CC.simpanBerkas(d[k], { jenis: c.berkas[k], folder: p.t, mb: c.berkas[k] === 'pdf' ? 5 : 4 }).id; });
  if (['Desain_Sertifikat', 'Template_Invoice'].indexOf(p.t) >= 0 && o.bawaan === 'ya') CC.ada(p.t).forEach(function (r) { if (r.bawaan === 'ya' && r.id !== d.id) CC.ubah(ctx, p.t, r.id, { bawaan: '' }); });
  var r = lama ? CC.ubah(ctx, p.t, lama.id, o) : CC.baru(ctx, p.t, o); CC.log(ctx, lama ? 'Ubah ' + p.t : 'Tambah ' + p.t, r.nama || r.label || r.nilai || r.judul || r.id, Object.keys(o).join(', ')); return CC.polos(r);
} };
CC.A['m.hapus'] = { tulis: 1, fn: function (ctx, p) { var c = CC.mConf(ctx, p.t, true), r = CC.ambil(p.t, p.id, 'Data sudah tidak ada.'); if (c.pakai) CC.cek(!CC.ada(c.pakai[0]).some(function (x) { return x[c.pakai[1]] === p.id; }), 'Data ini masih dipakai di ' + c.pakai[0].replace(/_/g, ' ') + ', jadi belum bisa dihapus.'); if (p.t === 'TUK') CC.cek(!CC.ada('Pendaftaran').some(function (x) { return x.id_tuk === p.id; }), 'TUK ini masih dipakai di data asesi, jadi belum bisa dihapus.'); CC.ubah(ctx, p.t, p.id, { hapus: CC.waktu() }); CC.log(ctx, 'Hapus ' + p.t, r.nama || r.label || r.nilai || p.id, 'masuk Tempat Sampah'); return true; } };

/* ---------- skema ---------- */
CC.skemaRingkas = function (s) { return { id: s.id, kode: s.kode, judul: s.judul, jenis: s.jenis, nomor_dokumen: s.nomor_dokumen, biaya_per_asesi: Number(s.biaya_per_asesi) || 0, versi: s.versi, aktif: s.aktif, tampil_publik: s.tampil_publik, jumlah_unit: Number(s.jumlah_unit) || 0, jumlah_elemen: Number(s.jumlah_elemen) || 0, masa_berlaku: s.masa_berlaku, deskripsi: s.deskripsi, diubah: s.diubah }; };
CC.unitSkema = function (id, versi) { return CC.env.db.all('Unit').filter(function (u) { return !u.hapus && u.id_skema === id && String(u.versi_skema) === String(versi); }).sort(function (a, b) { return a.urutan - b.urutan; }).map(function (u) { return { kode: u.kode, judul: u.judul, standar: u.standar, elemen: CC.json(u.elemen, []) }; }); };
CC.syaratSkema = function (id, versi) { return CC.env.db.all('Persyaratan').filter(function (u) { return !u.hapus && u.id_skema === id && String(u.versi_skema) === String(versi); }).sort(function (a, b) { return a.urutan - b.urutan; }).map(function (u) { return { id: u.id, kelompok: u.kelompok, pilihan: u.kelompok_pilihan, nama: u.nama, status: u.status, kunci: u.kunci }; }); };
CC.A['skema.list'] = { izin: ['master.lihat', 'jadwal.lihat', 'tagihan.lihat', 'surat.lihat'], fn: function () { return CC.ada('Skema').map(CC.skemaRingkas).sort(function (a, b) { return String(a.judul).localeCompare(String(b.judul)); }); } };
CC.A['skema.detail'] = { izin: ['master.lihat', 'jadwal.lihat', 'tugas.asesor'], fn: function (ctx, p) { var s = CC.ambil('Skema', p.id, 'Skema tidak ditemukan.'); return { skema: CC.skemaRingkas(s), unit: CC.unitSkema(s.id, s.versi), syarat: CC.syaratSkema(s.id, s.versi), dipakai: CC.ada('Jadwal').filter(function (j) { return j.id_skema === s.id && String(j.versi_skema) === String(s.versi); }).length }; } };
CC.SYARAT_KUNCI = [['ktp', 'Fotocopy KTP atau KK'], ['foto', 'Pas foto 3 X 4 = 3 lbr. ( latar belakang merah )']];
CC.A['skema.simpan'] = { izin: 'master.ubah', tulis: 1, fn: function (ctx, p) {
  var d = p.skema || {}, lama = d.id ? CC.ambil('Skema', d.id, 'Skema tidak ditemukan.') : null, judul = CC.teks(d.judul, 400), salah = {};
  if (!judul) salah.judul = 'Wajib diisi.'; if (!CC.teks(d.nomor_dokumen)) salah.nomor_dokumen = 'Wajib diisi.'; if (['KKNI', 'Okupasi', 'Klaster'].indexOf(d.jenis) < 0) salah.jenis = 'Pilih jenis skema.';
  if (Object.keys(salah).length) throw CC.galat('VALIDATION', 'Masih ada isian yang perlu diperbaiki.', salah); if (lama) CC.cekVersi(lama, d.diubah);
  var unit = (p.unit || []).map(function (u) { return { kode: CC.teks(u.kode, 60), judul: CC.teks(u.judul, 400), standar: CC.teks(u.standar, 300), elemen: (u.elemen || []).map(function (e) { return { j: CC.teks(e.j, 600), k: (e.k || []).map(function (k) { return CC.teks(k, 900); }).filter(Boolean) }; }).filter(function (e) { return e.j; }) }; }).filter(function (u) { return u.kode || u.judul; });
  unit.forEach(function (u, i) { CC.cek(u.kode && u.judul, 'Unit ' + (i + 1) + ' belum lengkap: kode dan judul wajib diisi.'); CC.cek(JSON.stringify(u.elemen).length < 45000, 'Unit ' + (i + 1) + ' terlalu panjang.'); });
  var syarat = (p.syarat || []).filter(function (s) { return CC.teks(s.nama); });
  CC.SYARAT_KUNCI.forEach(function (k, i) { var ada = syarat.filter(function (s) { return s.kunci === k[0]; })[0]; if (ada) { ada.status = 'Wajib'; ada.kelompok = 'administrasi'; ada.pilihan = ''; } else syarat.splice(i, 0, { kunci: k[0], nama: k[1], kelompok: 'administrasi', status: 'Wajib' }); });
  var o = { kode: CC.teks(d.kode, 60), judul: judul, jenis: d.jenis, nomor_dokumen: CC.teks(d.nomor_dokumen, 120), biaya_per_asesi: Math.max(0, Number(d.biaya_per_asesi) || 0), deskripsi: CC.teks(d.deskripsi, 3000), aktif: d.aktif === 'tidak' ? 'tidak' : 'ya', tampil_publik: d.tampil_publik === 'tidak' ? 'tidak' : 'ya', masa_berlaku: Number(d.masa_berlaku) || '', jumlah_unit: unit.length, jumlah_elemen: unit.reduce(function (a, u) { return a + u.elemen.length; }, 0) };
  var versi = lama ? Number(lama.versi) || 1 : 1, ganti = true;
  if (lama) {
    ganti = JSON.stringify(unit) !== JSON.stringify(CC.unitSkema(lama.id, versi)) || JSON.stringify(syarat.map(function (s) { return [s.kunci || '', s.kelompok, s.pilihan || '', CC.teks(s.nama), s.status]; })) !== JSON.stringify(CC.syaratSkema(lama.id, versi).map(function (s) { return [s.kunci || '', s.kelompok, s.pilihan || '', s.nama, s.status]; }));
    if (ganti && CC.env.db.all('Jadwal').some(function (j) { return j.id_skema === lama.id && String(j.versi_skema) === String(versi); })) versi++;   // jadwal lama tetap memakai versi lamanya
    else if (ganti) ['Unit', 'Persyaratan'].forEach(function (t) { CC.env.db.all(t).forEach(function (r) { if (!r.hapus && r.id_skema === lama.id && String(r.versi_skema) === String(versi)) CC.ubah(ctx, t, r.id, { hapus: 'diganti' }); }); });
  }
  o.versi = versi; var s = lama ? CC.ubah(ctx, 'Skema', lama.id, o) : CC.baru(ctx, 'Skema', o);
  if (ganti) { unit.forEach(function (u, i) { CC.baru(ctx, 'Unit', { id_skema: s.id, versi_skema: versi, urutan: i + 1, kode: u.kode, judul: u.judul, standar: u.standar, elemen: JSON.stringify(u.elemen) }); }); syarat.forEach(function (x, i) { CC.baru(ctx, 'Persyaratan', { id_skema: s.id, versi_skema: versi, kelompok: x.kelompok === 'dasar' ? 'dasar' : 'administrasi', kelompok_pilihan: CC.teks(x.pilihan, 40), nama: CC.teks(x.nama, 500), status: ['Wajib', 'Opsional', 'Tidak Diperlukan'].indexOf(x.status) >= 0 ? x.status : 'Opsional', urutan: i + 1, kunci: x.kunci || '' }); }); }
  CC.log(ctx, lama ? 'Ubah skema' : 'Tambah skema', judul, 'versi ' + versi); return { id: s.id, versi: versi };
} };
CC.A['skema.hapus'] = { izin: 'master.ubah', tulis: 1, fn: function (ctx, p) { var s = CC.ambil('Skema', p.id, 'Skema tidak ditemukan.'); CC.cek(!CC.ada('Jadwal').some(function (j) { return j.id_skema === p.id; }), 'Skema ini sudah dipakai di jadwal. Nonaktifkan saja, jangan dihapus.'); CC.cek(!CC.ada('Pendaftaran').some(function (r) { return r.id_skema === p.id; }), 'Skema ini sudah dipakai di data asesi. Nonaktifkan saja, jangan dihapus.'); CC.ubah(ctx, 'Skema', p.id, { hapus: CC.waktu() }); CC.log(ctx, 'Hapus skema', s.judul, 'masuk Tempat Sampah'); return true; } };

/* Unggah skema dari Excel atau Word. Berkasnya diurai di perangkat, server memeriksa dan menyimpan.
   uji = hanya memeriksa. Skema yang sudah ada tidak disentuh kecuali pengguna memilih memperbarui unitnya. */
CC.skemaKembar = function (d) { var n = function (v) { return CC.teks(v).toLowerCase().replace(/[^a-z0-9]/g, ''); }, a = CC.ada('Skema'), cari = function (k) { return n(d[k]) ? a.filter(function (s) { return n(s[k]) === n(d[k]); })[0] : null; }; return cari('judul') || (n(d.judul) ? null : cari('nomor_dokumen')); };
CC.A['skema.impor'] = { izin: 'master.ubah', tulis: 1, fn: function (ctx, p) {
  var L = (p.daftar || []).slice(0, 40); CC.cek(L.length, 'Tidak ada skema di berkas ini.');
  if (p.uji) return L.map(function (x) { var s = CC.skemaKembar(x.skema || {}); return s ? { id: s.id, judul: s.judul, nomor_dokumen: s.nomor_dokumen, unit: Number(s.jumlah_unit) || 0, dipakai: CC.ada('Jadwal').filter(function (j) { return j.id_skema === s.id; }).length } : null; });
  return L.map(function (x) {
    var d = x.skema || {}, s = CC.skemaKembar(d), y = (x.syarat || []).slice(0, 60);
    if (s && !x.perbarui) return { judul: s.judul, hasil: 'lewat' };
    CC.cek((x.unit || []).length, 'Skema ' + (d.judul || '') + ' belum punya unit kompetensi.');
    var isi = s ? { id: s.id, diubah: s.diubah, judul: s.judul, jenis: s.jenis, nomor_dokumen: s.nomor_dokumen, kode: s.kode, biaya_per_asesi: s.biaya_per_asesi, deskripsi: s.deskripsi, aktif: s.aktif, tampil_publik: s.tampil_publik, masa_berlaku: s.masa_berlaku } : { judul: d.judul, jenis: d.jenis, nomor_dokumen: d.nomor_dokumen, kode: d.kode, biaya_per_asesi: d.biaya_per_asesi, deskripsi: d.deskripsi, aktif: 'ya', tampil_publik: d.tampil_publik === 'ya' ? 'ya' : 'tidak', masa_berlaku: d.masa_berlaku };
    if (s) y = CC.syaratSkema(s.id, s.versi).map(function (z) { return { kunci: z.kunci, kelompok: z.kelompok, pilihan: z.pilihan, nama: z.nama, status: z.status }; });
    var r = CC.A['skema.simpan'].fn(ctx, { skema: isi, unit: x.unit, syarat: y }); return { id: r.id, judul: CC.teks(isi.judul), hasil: s ? 'diperbarui' : 'baru' };
  });
} };

/* ---------- asesor ---------- */
CC.namaAsesor = function (a) { return a ? a.nama + (a.gelar ? ', ' + a.gelar : '') : ''; };
CC.sertAsesor = function (id) { return CC.ada('Sertifikat_Asesor').filter(function (s) { return s.id_asesor === id; }); };
CC.masaAsesor = function () { var o = {}; CC.ada('Sertifikat_Asesor').forEach(function (s) { if (s.jenis === 'kompetensi' && (!o[s.id_asesor] || s.berlaku_sampai > o[s.id_asesor])) o[s.id_asesor] = s.berlaku_sampai; }); return o; };
CC.A['asesor.list'] = { izin: ['asesor.lihat', 'jadwal.lihat'], fn: function (ctx, p) {
  var masa = CC.masaAsesor(), jml = {}, uji = {}, tt = CC.nikMode(ctx) === 'tutup'; CC.ada('Jadwal').forEach(function (j) { CC.json(j.asesor, []).forEach(function (a) { jml[a] = (jml[a] || 0) + 1; }); }); CC.ada('Pendaftaran').forEach(function (r) { if (r.id_asesor && r.hasil) uji[r.id_asesor] = (uji[r.id_asesor] || 0) + 1; });
  return CC.ada('Asesor').filter(function (a) { return p.menunggu ? a.status_pendaftaran !== 'Disetujui' : a.status_pendaftaran === 'Disetujui'; }).map(function (a) { return { id: a.id, nama: CC.namaAsesor(a), no_registrasi: a.no_registrasi, nik4: tt ? '' : a.nik_4_akhir, bidang: a.bidang, no_hp: a.no_hp, email: a.email, kab_kota: a.kab_kota, berlaku_sampai: masa[a.id] || '', sisa: masa[a.id] ? CC.sisaBulan(masa[a.id]) : null, aktif: a.aktif, status: a.status_pendaftaran, jadwal: jml[a.id] || 0, diuji: uji[a.id] || 0, akun: !!a.id_user, ttd: !!a.id_ttd, id_foto: a.id_foto, dibuat: a.dibuat }; }).sort(function (a, b) { return a.nama.localeCompare(b.nama); });
} };
CC.A['asesor.detail'] = { fn: function (ctx, p) {
  var id = p.id || ctx.id_asesor; CC.cek(CC.punya(ctx, 'asesor.lihat') || id === ctx.id_asesor, 'Anda tidak punya izin untuk data ini.', 'FORBIDDEN');
  var a = CC.ambil('Asesor', id, 'Asesor tidak ditemukan.'), o = CC.polos(a), uang = CC.punya(ctx, 'asesor.keuangan') || id === ctx.id_asesor, sk = CC.peta('Skema'), tk = CC.peta('TUK');
  o.nik = CC.nikLihat(ctx, a); if (CC.nikMode(ctx) === 'tutup') delete o.nik_4_akhir; o.umur = CC.umur(a.tanggal_lahir); if (uang) { o.npwp = CC.dekrip(a.npwp_enkripsi); o.no_rekening = CC.dekrip(a.rekening_enkripsi); }
  o.sertifikat = CC.sertAsesor(id).map(CC.polos); o.berkas = CC.ada('Berkas_Asesor').filter(function (b) { return b.id_asesor === id; }).map(CC.polos);
  o.jadwal = CC.ada('Jadwal').filter(function (j) { return CC.json(j.asesor, []).indexOf(id) >= 0; }).map(function (j) { return { id: j.id, tanggal: j.tanggal_mulai, skema: (sk[j.id_skema] || {}).judul, tuk: (tk[j.id_tuk] || {}).nama, status: j.status }; }).sort(function (x, y) { return y.tanggal.localeCompare(x.tanggal); });
  o.surat = CC.ada('Surat').filter(function (s) { return s.id_asesor === id && s.status === 'Terbit'; }).map(function (s) { return { id: s.id, nomor: s.nomor, tanggal: s.tanggal, perihal: s.perihal }; });
  CC.env.logAkses(ctx, 'Buka profil asesor', a.nama); return o;
} };
CC.BERKAS_ASESOR = { foto: ['Pas foto', 'gambar'], ktp: ['KTP', 'pdf'], ijazah: ['Ijazah terakhir', 'pdf'], npwp: ['NPWP', 'pdf'], rekening: ['Buku rekening', 'keduanya'] };
CC.simpanAsesor = function (ctx, d, lama, publik) {
  var salah = {}, o = {}, perlu = function (k, pesan) { if (!CC.teks(d[k])) salah[k] = pesan || 'Wajib diisi.'; };
  ['nama', 'tempat_lahir', 'tanggal_lahir', 'jenis_kelamin', 'no_hp', 'email', 'alamat_lengkap', 'no_registrasi'].forEach(function (k) { perlu(k); });
  if (publik) ['npwp', 'bank', 'no_rekening', 'pemilik_rekening', 'provinsi', 'kab_kota', 'pendidikan_terakhir'].forEach(function (k) { perlu(k); });
  var nik = String(d.nik || '').replace(/\s/g, ''); if (!lama || nik) { if (!/^\d{16}$/.test(nik)) salah.nik = 'NIK harus 16 digit angka.'; }
  if (d.tanggal_lahir && !CC.tglValid(d.tanggal_lahir)) salah.tanggal_lahir = 'Tanggal belum benar.'; if (d.email && !CC.emailValid(d.email)) salah.email = 'Format email belum benar.'; if (d.no_hp && !CC.hpValid(CC.hp(d.no_hp))) salah.no_hp = 'Nomor HP belum benar.';
  var sert = (d.sertifikat || []).filter(function (s) { return CC.teks(s.nomor_sertifikat) || CC.teks(s.nama); }); sert.forEach(function (s) { if (!CC.tglValid(s.tanggal_terbit)) salah.sertifikat = 'Tanggal terbit sertifikat wajib diisi.'; });
  if (!sert.some(function (s) { return s.jenis === 'kompetensi'; }) && (!lama || d.sertifikat)) salah.sertifikat = salah.sertifikat || 'Sertifikat Asesor Kompetensi wajib diisi.';
  if (Object.keys(salah).length) throw CC.galat('VALIDATION', 'Masih ada isian yang perlu diperbaiki.', salah);
  'gelar no_registrasi email kode_pos bidang'.split(' ').forEach(function (k) { if (d[k] !== undefined) o[k] = CC.teks(d[k], 300); });
  'nama tempat_lahir instansi alamat_lengkap provinsi kab_kota kecamatan kelurahan bank pemilik_rekening'.split(' ').forEach(function (k) { if (d[k] !== undefined) o[k] = ['provinsi', 'kab_kota', 'kecamatan', 'kelurahan', 'bank'].indexOf(k) >= 0 ? CC.teks(d[k]) : CC.kapital(d[k]); });
  'tanggal_lahir jenis_kelamin pendidikan_terakhir tampil_foto tampil_publik aktif'.split(' ').forEach(function (k) { if (d[k] !== undefined) o[k] = CC.teks(d[k], 60); });
  if (d.no_hp) o.no_hp = CC.hp(d.no_hp); if (d.no_hp || d.no_wa) o.no_wa = CC.hp(d.no_wa || d.no_hp);
  if (nik) { o.nik_hmac = CC.sidik('nik', nik); CC.cek(!CC.ada('Asesor').some(function (a) { return a.nik_hmac === o.nik_hmac && a.status_pendaftaran !== 'Ditolak' && (!lama || a.id !== lama.id); }), publik ? 'Pendaftaran tidak bisa diproses. Hubungi admin LSP.' : 'NIK ini sudah terdaftar sebagai asesor.'); o.nik_enkripsi = CC.enkrip(nik); o.nik_4_akhir = nik.slice(-4); }
  if (d.npwp) o.npwp_enkripsi = CC.enkrip(d.npwp); if (d.no_rekening) o.rekening_enkripsi = CC.enkrip(d.no_rekening);
  if (d.ttd) o.id_ttd = CC.simpanBerkas(d.ttd, { jenis: 'gambar', folder: 'Tanda Tangan', nama: 'TTD ' + o.nama }).id;
  var a = lama ? CC.ubah(ctx, 'Asesor', lama.id, o) : CC.baru(ctx, 'Asesor', Object.assign(o, { status_pendaftaran: publik ? 'Menunggu' : 'Disetujui', aktif: 'ya', tampil_publik: 'ya', tampil_foto: 'ya', kode_kirim: d.kode_kirim || '' }));
  Object.keys(d.berkas || {}).forEach(function (k) { var j = CC.BERKAS_ASESOR[k], f = d.berkas[k]; if (!j || !f || !f.b64) return; var s = CC.simpanBerkas(f, { jenis: j[1], folder: 'Asesor', nama: j[0] + ' ' + a.nama }); CC.ada('Berkas_Asesor').forEach(function (b) { if (b.id_asesor === a.id && b.jenis === k) CC.ubah(ctx, 'Berkas_Asesor', b.id, { hapus: CC.waktu() }); }); CC.baru(ctx, 'Berkas_Asesor', { id_asesor: a.id, jenis: k, nama_file: CC.teks(f.nama, 150), id_drive: s.id, mime: f.mime, ukuran_kb: s.kb, status_verifikasi: publik ? 'Menunggu' : 'Sesuai' }); if (k === 'foto') CC.ubah(ctx, 'Asesor', a.id, { id_foto: s.id }); });
  if (d.sertifikat) {
    var ada = {}; sert.forEach(function (s) {
      var x = { id_asesor: a.id, jenis: s.jenis === 'kompetensi' ? 'kompetensi' : 'teknis', nama: CC.teks(s.nama || 'Sertifikat Asesor Kompetensi', 300), penerbit: CC.teks(s.penerbit), nomor_sertifikat: CC.teks(s.nomor_sertifikat, 100), nomor_blanko: CC.teks(s.nomor_blanko, 100), no_registrasi: CC.teks(s.no_registrasi, 100), tanggal_terbit: s.tanggal_terbit, berlaku_sampai: CC.tglValid(s.berlaku_sampai) ? s.berlaku_sampai : CC.tambahTahun(s.tanggal_terbit, 3) };
      if (s.berkas && s.berkas.b64) x.id_berkas = CC.simpanBerkas(s.berkas, { jenis: 'pdf', folder: 'Asesor', nama: x.nama + ' ' + a.nama }).id;
      var r = s.id && CC.ambil('Sertifikat_Asesor', s.id); if (r && r.id_asesor === a.id) { if (r.berlaku_sampai !== x.berlaku_sampai) x.notifikasi_terkirim = ''; CC.ubah(ctx, 'Sertifikat_Asesor', r.id, x); ada[r.id] = 1; } else ada[CC.baru(ctx, 'Sertifikat_Asesor', x).id] = 1;
    });
    CC.sertAsesor(a.id).forEach(function (s) { if (!ada[s.id]) CC.ubah(ctx, 'Sertifikat_Asesor', s.id, { hapus: CC.waktu() }); });
  }
  return a;
};
CC.A['asesor.simpan'] = { tulis: 1, fn: function (ctx, p) { var d = p.data || {}, sendiri = d.id && d.id === ctx.id_asesor; CC.cek(CC.punya(ctx, 'asesor.ubah') || sendiri, 'Anda tidak punya izin untuk tindakan ini.', 'FORBIDDEN'); var lama = d.id ? CC.ambil('Asesor', d.id, 'Asesor tidak ditemukan.') : null; if (sendiri) { delete d.aktif; delete d.tampil_publik; } if (lama) CC.cekVersi(lama, d.diubah); var a = CC.simpanAsesor(ctx, d, lama); CC.log(ctx, lama ? 'Ubah asesor' : 'Tambah asesor', a.nama, ''); return { id: a.id }; } };
CC.buatAkun = function (ctx, o) { var dasar = CC.slug(o.nama).replace(/-/g, '.').split('.').slice(0, 2).join('.') || 'user', u = dasar, n = 1, ada = {}; CC.env.db.all('User').forEach(function (x) { ada[String(x.username).toLowerCase()] = 1; }); while (ada[u]) u = dasar + (++n); var salt = CC.env.acak(24); return CC.baru(ctx, 'User', { nama: o.nama, username: u, email: o.email || '', no_hp: o.no_hp || '', hash: CC.hash('12345678', salt), salt: salt, role: o.role, status: 'Aktif', wajib_ganti: 'ya', gagal_login: 0, versi_sesi: 1, id_asesor: o.id_asesor || '', id_ttd: o.id_ttd || '', batas_aktif: CC.tambahHari(CC.hariIni(), 3) + ' 23:59:59' }); };
CC.A['asesor.akun'] = { izin: 'asesor.ubah', tulis: 1, fn: function (ctx, p) { var a = CC.ambil('Asesor', p.id, 'Asesor tidak ditemukan.'); CC.cek(!a.id_user || !CC.ambil('User', a.id_user), 'Asesor ini sudah punya akun.'); var u = CC.buatAkun(ctx, { nama: a.nama, email: a.email, no_hp: a.no_hp, role: 'Asesor', id_asesor: a.id, id_ttd: a.id_ttd }); CC.ubah(ctx, 'Asesor', a.id, { id_user: u.id }); CC.log(ctx, 'Buat akun asesor', a.nama, u.username); return { username: u.username }; } };
CC.A['asesor.putus'] = { izin: 'asesor.ubah', tulis: 1, fn: function (ctx, p) {
  var a = CC.ambil('Asesor', p.id, 'Pendaftaran tidak ditemukan.'); CC.cek(a.status_pendaftaran !== 'Disetujui', 'Pendaftaran ini sudah disetujui.'); if (!p.setuju) CC.cek(CC.teks(p.catatan), 'Catatan wajib diisi.');
  CC.ubah(ctx, 'Asesor', a.id, { status_pendaftaran: p.setuju ? 'Disetujui' : p.tolak ? 'Ditolak' : 'Dikembalikan', catatan_admin: CC.teks(p.catatan) }); var h = { nama: a.nama };
  if (p.setuju) { CC.ada('Berkas_Asesor').forEach(function (b) { if (b.id_asesor === a.id) CC.ubah(ctx, 'Berkas_Asesor', b.id, { status_verifikasi: 'Sesuai' }); }); h.username = CC.A['asesor.akun'].fn(ctx, { id: a.id }).username; }
  CC.antre('EMAIL', a.email, a.nama, 'Pendaftaran asesor ' + CC.set('nama_singkat'), 'Halo ' + a.nama + ',\n\n' + (p.setuju ? 'Pendaftaran Anda sebagai asesor sudah disetujui. Username Anda: ' + h.username + '. Password awal diberikan oleh admin LSP.' : 'Pendaftaran Anda perlu diperbaiki: ' + p.catatan) + '\n\n' + CC.set('nama_lsp'));
  CC.log(ctx, p.setuju ? 'Setujui asesor' : 'Kembalikan pendaftaran asesor', a.nama, p.catatan || ''); return h;
} };
CC.A['asesor.hapus'] = { izin: 'asesor.ubah', tulis: 1, fn: function (ctx, p) { var a = CC.ambil('Asesor', p.id, 'Asesor tidak ditemukan.'); CC.cek(!CC.ada('Jadwal').some(function (j) { return CC.json(j.asesor, []).indexOf(p.id) >= 0; }), 'Asesor ini sudah pernah dijadwalkan. Nonaktifkan saja.'); CC.ubah(ctx, 'Asesor', p.id, { hapus: CC.waktu() }); if (a.id_user && CC.ambil('User', a.id_user)) CC.ubah(ctx, 'User', a.id_user, { status: 'Nonaktif', versi_sesi: Number(CC.env.db.get('User', a.id_user).versi_sesi || 1) + 1 }); CC.log(ctx, 'Hapus asesor', a.nama, ''); return true; } };
/* Link pendaftaran asesor: satu token yang bisa diganti */
CC.tokenAsesor = function () { return CC.env.prop('LINK_ASESOR') || ''; };
CC.A['asesorLink.ambil'] = { izin: 'link.kelola', fn: function () { return { token: CC.tokenAsesor(), aktif: CC.env.prop('LINK_ASESOR_AKTIF') !== 'tidak' }; } };
CC.A['asesorLink.atur'] = { izin: 'link.kelola', tulis: 1, fn: function (ctx, p) { if (p.baru || !CC.tokenAsesor()) CC.env.setProp('LINK_ASESOR', CC.env.acak(14)); if (p.aktif !== undefined) CC.env.setProp('LINK_ASESOR_AKTIF', p.aktif ? 'ya' : 'tidak'); CC.log(ctx, 'Atur link pendaftaran asesor', '', ''); return CC.A['asesorLink.ambil'].fn(ctx); } };
CC.A['asesorDaftar.info'] = { publik: 1, fn: function (ctx, p) { CC.cek(CC.tokenAsesor() && CC.samaAman(p.token, CC.tokenAsesor()) && CC.env.prop('LINK_ASESOR_AKTIF') !== 'tidak', 'Link pendaftaran asesor tidak aktif. Hubungi admin LSP.', 'NOT_FOUND'); return { set: CC.setPublik(), pendidikan: CC.pilihan('pendidikan') }; } };
CC.pilihan = function (k) { return CC.ada('Master_Data').filter(function (r) { return r.kategori === k && r.aktif !== 'tidak'; }).sort(function (a, b) { return a.urutan - b.urutan; }).map(function (r) { return r.nilai; }); };
CC.A['asesorDaftar.kirim'] = { publik: 1, tulis: 1, fn: function (ctx, p) {
  CC.A['asesorDaftar.info'].fn(ctx, p); var d = p.data || {}; CC.cek(d.kode_kirim, 'Kode kirim tidak ada.'); var sama = CC.ada('Asesor').filter(function (a) { return a.kode_kirim === d.kode_kirim; })[0]; if (sama) return { nama: sama.nama };
  CC.cek(CC.env.batas('asesor_daftar', 30, 3600), 'Terlalu banyak pendaftaran. Coba lagi satu jam lagi.', 'SERVER_BUSY'); ['foto', 'ktp', 'ijazah', 'npwp', 'rekening'].forEach(function (k) { CC.cek(d.berkas && d.berkas[k] && d.berkas[k].b64, CC.BERKAS_ASESOR[k][0] + ' wajib diunggah.'); }); CC.cek(d.ttd, 'Tanda tangan wajib diisi.');
  delete d.id; var a = CC.simpanAsesor({ nama: 'Pendaftar asesor' }, d, null, true); CC.log(null, 'Pendaftaran asesor masuk', a.nama, ''); return { nama: a.nama };
} };

/* ---------- jadwal ---------- */
CC.HITUNG = function (r) { return !r.hapus && ['Draf', 'Ditolak', 'Mundur'].indexOf(r.status) < 0; };
CC.terisi = function (idj) { return CC.env.db.all('Pendaftaran').filter(function (r) { return r.id_jadwal === idj && CC.HITUNG(r); }).length; };
CC.tumpuk = function (a, b) { if (a.tanggal_mulai > (b.tanggal_selesai || b.tanggal_mulai) || b.tanggal_mulai > (a.tanggal_selesai || a.tanggal_mulai)) return false; return a.jam_mulai < b.jam_selesai && b.jam_mulai < a.jam_selesai; };
CC.jadwalHidup = function (kecuali) { return CC.ada('Jadwal').filter(function (j) { return j.id !== kecuali && ['Draf', 'Terbit', 'Berjalan'].indexOf(j.status) >= 0; }); };
CC.jadwalRingkas = function (j, sk, tk, as, isi) { return { id: j.id, tanggal: j.tanggal_mulai, selesai: j.tanggal_selesai, jam_mulai: j.jam_mulai, jam_selesai: j.jam_selesai, tanggal_pra: j.tanggal_pra, id_skema: j.id_skema, skema: (sk[j.id_skema] || {}).judul || '', jenis: j.jenis_skema, tuk: (tk[j.id_tuk] || {}).nama || '', id_tuk: j.id_tuk, asesor: CC.json(j.asesor, []).map(function (i) { return CC.namaAsesor(as[i]); }), id_asesor: CC.json(j.asesor, []), admin: j.admin_nama, kuota: Number(j.kuota) || 0, terisi: isi || 0, status: j.status, token: j.token, link_aktif: j.link_aktif, batas_link: j.batas_link, tampil_landing: j.tampil_landing, hadir_final: j.hadir_final, lap_status: j.lap_status, diubah: j.diubah }; };
CC.jadwalAsesor = function (ctx, j) { return !!ctx.id_asesor && CC.json(j.asesor, []).indexOf(ctx.id_asesor) >= 0; };
CC.A['jadwal.list'] = { izin: ['jadwal.lihat', 'tugas.asesor'], fn: function (ctx) { var sk = CC.peta('Skema'), tk = CC.peta('TUK'), as = CC.peta('Asesor'), isi = {}; CC.env.db.all('Pendaftaran').forEach(function (r) { if (CC.HITUNG(r)) isi[r.id_jadwal] = (isi[r.id_jadwal] || 0) + 1; }); return CC.ada('Jadwal').filter(function (j) { return CC.punya(ctx, 'jadwal.lihat') || CC.jadwalAsesor(ctx, j); }).map(function (j) { return CC.jadwalRingkas(j, sk, tk, as, isi[j.id]); }).sort(function (a, b) { return b.tanggal.localeCompare(a.tanggal); }); } };
CC.A['jadwal.detail'] = { izin: ['jadwal.lihat', 'tugas.asesor'], fn: function (ctx, p) { var j = CC.ambil('Jadwal', p.id, 'Jadwal tidak ditemukan.'); CC.cek(CC.punya(ctx, 'jadwal.lihat') || CC.jadwalAsesor(ctx, j), 'Jadwal ini bukan tugas Anda.', 'FORBIDDEN'); var o = CC.polos(j); o.token = CC.punya(ctx, 'jadwal.lihat') ? j.token : ''; o.asesor = CC.json(j.asesor, []); o.skkni = CC.json(j.skkni, []); o.bukti_ak01 = CC.json(j.bukti_ak01, []); o.lap_ttd_asesor = CC.json(j.lap_ttd_asesor, {}); return { jadwal: o, ringkas: CC.jadwalRingkas(j, CC.peta('Skema'), CC.peta('TUK'), CC.peta('Asesor'), CC.terisi(j.id)), unit: CC.unitSkema(j.id_skema, j.versi_skema).map(function (u) { return { kode: u.kode, judul: u.judul, standar: u.standar }; }), surat: CC.ada('Surat').filter(function (s) { return s.id_jadwal === j.id; }).map(function (s) { return { id: s.id, nomor: s.nomor, perihal: s.perihal, status: s.status, penerima: s.penerima }; }) }; } };
/* Satu panggilan untuk semua kebutuhan wizard jadwal */
CC.A['jadwal.opsi'] = { izin: 'jadwal.ubah', fn: function () { var masa = CC.masaAsesor(), h = CC.hariIni(); return {
  skema: CC.ada('Skema').filter(function (s) { return s.aktif !== 'tidak'; }).map(CC.skemaRingkas),
  tuk: CC.ada('TUK').filter(function (t) { return t.status !== 'Nonaktif'; }).map(function (t) { return { id: t.id, nama: t.nama, jenis: t.jenis, kapasitas: Number(t.kapasitas) || 0, berlaku_sampai: t.berlaku_sampai, alamat: t.alamat }; }),
  asesor: CC.ada('Asesor').filter(function (a) { return a.aktif !== 'tidak' && a.status_pendaftaran === 'Disetujui'; }).map(function (a) { return { id: a.id, nama: CC.namaAsesor(a), no_registrasi: a.no_registrasi, bidang: a.bidang, berlaku_sampai: masa[a.id] || '' }; }),
  sibuk: CC.jadwalHidup().filter(function (j) { return (j.tanggal_selesai || j.tanggal_mulai) >= h; }).map(function (j) { return { id: j.id, tanggal_mulai: j.tanggal_mulai, tanggal_selesai: j.tanggal_selesai, jam_mulai: j.jam_mulai, jam_selesai: j.jam_selesai, asesor: CC.json(j.asesor, []), id_tuk: j.id_tuk, kuota: Number(j.kuota) || 0 }; }),
  admin: CC.ada('User').filter(function (u) { return u.status === 'Aktif' && u.role !== 'Asesor'; }).map(function (u) { return { id: u.id, nama: u.nama, no_hp: u.no_hp }; }) }; } };
CC.A['jadwal.unit'] = { izin: 'jadwal.ubah', fn: function (ctx, p) { var s = CC.ambil('Skema', p.id_skema, 'Skema tidak ditemukan.'), akhir = CC.ada('Jadwal').filter(function (j) { return j.id_skema === s.id; }).sort(function (a, b) { return b.dibuat.localeCompare(a.dibuat); })[0]; return { versi: s.versi, unit: CC.unitSkema(s.id, s.versi).map(function (u) { return { kode: u.kode, judul: u.judul, standar: u.standar }; }), salin: akhir ? { jenis_skema: akhir.jenis_skema, tujuan: akhir.tujuan, skkni: CC.json(akhir.skkni, []), asesor: CC.json(akhir.asesor, []), id_tuk: akhir.id_tuk, jenis_tuk: akhir.jenis_tuk, bukti_ak01: CC.json(akhir.bukti_ak01, []), kuota: akhir.kuota } : null }; } };
CC.A['jadwal.simpan'] = { izin: 'jadwal.ubah', tulis: 1, fn: function (ctx, p) {
  var d = p.data || {}, lama = d.id ? CC.ambil('Jadwal', d.id, 'Jadwal tidak ditemukan.') : null, terbit = p.terbit || (lama && lama.status !== 'Draf'), s, t, o;
  if (lama) { CC.cekVersi(lama, d.diubah); CC.cek(['Selesai', 'Dibatalkan'].indexOf(lama.status) < 0, 'Jadwal yang sudah selesai atau dibatalkan tidak bisa diubah.'); }
  CC.cek(CC.tglValid(d.tanggal_mulai), 'Tanggal uji belum diisi.'); CC.cek(!d.tanggal_selesai || d.tanggal_selesai >= d.tanggal_mulai, 'Tanggal selesai tidak boleh sebelum tanggal mulai.');
  CC.cek(/^\d{2}:\d{2}$/.test(d.jam_mulai) && /^\d{2}:\d{2}$/.test(d.jam_selesai) && d.jam_mulai < d.jam_selesai, 'Jam selesai harus setelah jam mulai.');
  CC.cek(!d.tanggal_pra || (CC.tglValid(d.tanggal_pra) && d.tanggal_pra <= d.tanggal_mulai), 'Tanggal pra asesmen tidak boleh melewati tanggal uji.');
  s = CC.ambil('Skema', d.id_skema, 'Skema belum dipilih.');
  if (lama && lama.id_skema !== s.id) CC.cek(!CC.terisi(lama.id), 'Skema tidak bisa diganti karena sudah ada asesi terdaftar.');
  o = { tanggal_mulai: d.tanggal_mulai, tanggal_selesai: d.tanggal_selesai || d.tanggal_mulai, jam_mulai: d.jam_mulai, jam_selesai: d.jam_selesai, tanggal_pra: d.tanggal_pra || '', id_skema: s.id, versi_skema: lama && lama.id_skema === s.id ? lama.versi_skema : s.versi, jenis_skema: ['KKNI', 'Okupasi', 'Klaster'].indexOf(d.jenis_skema) >= 0 ? d.jenis_skema : s.jenis, tujuan: CC.teks(d.tujuan || 'Sertifikasi', 60), skkni: JSON.stringify((d.skkni || []).map(function (x) { return { nama: CC.teks(x.nama, 300), unit: (x.unit || []).map(Number) }; }).filter(function (x) { return x.nama; })), asesor: JSON.stringify((d.asesor || []).filter(function (x, i, a) { return x && a.indexOf(x) === i; })), id_tuk: d.id_tuk || '', jenis_tuk: CC.teks(d.jenis_tuk, 30), bukti_ak01: JSON.stringify((d.bukti_ak01 || []).filter(function (b) { return CC.BUKTI.indexOf(b) >= 0; })), admin_id: CC.teks(d.admin_id, 60), admin_nama: CC.kapital(d.admin_nama), admin_hp: CC.hp(d.admin_hp), kuota: Math.max(0, Math.floor(Number(d.kuota) || 0)), judul_link: CC.teks(d.judul_link, 200), teks_link: CC.teks(d.teks_link, 1500), tampil_landing: d.tampil_landing === 'tidak' ? 'tidak' : 'ya' };
  var batas = o.tanggal_pra || o.tanggal_mulai; o.batas_link = CC.tglValid(d.batas_link) && d.batas_link <= batas ? d.batas_link : batas;
  if (terbit) {
    CC.cek(o.tanggal_pra, 'Tanggal pra asesmen belum diisi.'); var as = CC.json(o.asesor, []); CC.cek(as.length, 'Pilih minimal satu asesor.'); t = CC.ambil('TUK', o.id_tuk, 'TUK belum dipilih.'); CC.cek(o.jenis_tuk, 'Jenis TUK belum dipilih.'); CC.cek(o.kuota > 0, 'Kuota belum diisi.');
    CC.cek(Number(s.jumlah_unit) > 0, 'Skema ini belum punya unit kompetensi.'); var masa = CC.masaAsesor(), hidup = CC.jadwalHidup(lama && lama.id).filter(function (j) { return j.status !== 'Draf'; });
    as.forEach(function (id) { var a = CC.ambil('Asesor', id, 'Asesor tidak ditemukan.'); CC.cek(masa[id] && masa[id] >= o.tanggal_selesai, 'Sertifikat asesor ' + a.nama + ' tidak berlaku pada tanggal uji.'); hidup.forEach(function (j) { CC.cek(!(CC.json(j.asesor, []).indexOf(id) >= 0 && CC.tumpuk(j, o)), 'Waktu ' + a.nama + ' bertumpuk dengan jadwal ' + CC.tglPanjang(j.tanggal_mulai) + ' pukul ' + j.jam_mulai + '.'); }); });
    CC.cek(!t.berlaku_sampai || t.berlaku_sampai >= o.tanggal_selesai, 'Masa berlaku TUK ' + t.nama + ' habis sebelum tanggal uji.');
    var pakai = hidup.filter(function (j) { return j.id_tuk === t.id && CC.tumpuk(j, o); }).reduce(function (n, j) { return n + Number(j.kuota || 0); }, 0); CC.cek(pakai + o.kuota <= Number(t.kapasitas), 'Kapasitas ' + t.nama + ' ' + t.kapasitas + ' orang. Sudah terpakai ' + pakai + ' di waktu yang sama.');
    if (lama) CC.cek(CC.terisi(lama.id) <= o.kuota, 'Kuota lebih kecil dari jumlah asesi yang sudah terdaftar.');
  }
  o.status = lama && lama.status !== 'Draf' ? lama.status : p.terbit ? 'Terbit' : 'Draf';
  var dampak = []; if (lama && lama.status !== 'Draf' && (lama.tanggal_mulai !== o.tanggal_mulai || lama.id_tuk !== o.id_tuk || lama.asesor !== o.asesor)) dampak = CC.ada('Surat').filter(function (x) { return x.id_jadwal === lama.id && x.status === 'Terbit'; }).map(function (x) { return x.nomor + ' ' + x.perihal; });
  var j = lama ? CC.ubah(ctx, 'Jadwal', lama.id, o) : CC.baru(ctx, 'Jadwal', Object.assign(o, { token: CC.env.acak(12), link_aktif: 'ya', lap_status: '', hadir_final: '' }));
  if (lama && lama.asesor !== o.asesor) { var boleh = CC.json(o.asesor, []); CC.ada('Pendaftaran').forEach(function (r) { if (r.id_jadwal === j.id && boleh.indexOf(r.id_asesor) < 0) CC.ubah(ctx, 'Pendaftaran', r.id, { id_asesor: boleh.length === 1 ? boleh[0] : '' }); }); }
  if (p.terbit && (!lama || lama.status === 'Draf')) CC.drafSPT(ctx, j);
  CC.log(ctx, lama ? 'Ubah jadwal' : 'Buat jadwal', s.judul + ' ' + CC.tglPanjang(o.tanggal_mulai), 'status ' + o.status); return { id: j.id, token: j.token, status: j.status, dampak: dampak };
} };
CC.A['jadwal.status'] = { izin: 'jadwal.ubah', tulis: 1, fn: function (ctx, p) { var j = CC.ambil('Jadwal', p.id, 'Jadwal tidak ditemukan.'), boleh = { Terbit: ['Berjalan', 'Dibatalkan', 'Selesai'], Berjalan: ['Selesai', 'Dibatalkan'], Draf: ['Dibatalkan'], Dibatalkan: [], Selesai: [] }; CC.cek((boleh[j.status] || []).indexOf(p.status) >= 0, 'Status tidak bisa diubah ke ' + p.status + '.'); if (p.status === 'Dibatalkan') CC.cek(CC.teks(p.alasan), 'Alasan pembatalan wajib diisi.'); CC.ubah(ctx, 'Jadwal', j.id, { status: p.status, alasan: CC.teks(p.alasan), link_aktif: p.status === 'Dibatalkan' ? 'tidak' : j.link_aktif }); CC.log(ctx, 'Status jadwal', CC.tglPanjang(j.tanggal_mulai), p.status + ' ' + (p.alasan || '')); return true; } };
CC.A['jadwal.link'] = { izin: 'link.kelola', tulis: 1, fn: function (ctx, p) { var j = CC.ambil('Jadwal', p.id, 'Jadwal tidak ditemukan.'), o = {}; if (p.aktif !== undefined) o.link_aktif = p.aktif ? 'ya' : 'tidak'; if (p.baru) o.token = CC.env.acak(12); if (p.batas_link) { CC.cek(CC.tglValid(p.batas_link) && p.batas_link <= (j.tanggal_pra || j.tanggal_mulai), 'Batas link paling lambat tanggal pra asesmen.'); o.batas_link = p.batas_link; } CC.ubah(ctx, 'Jadwal', j.id, o); CC.log(ctx, 'Atur link pendaftaran', CC.tglPanjang(j.tanggal_mulai), Object.keys(o).join(', ')); return true; } };
CC.A['jadwal.bagi'] = { izin: 'jadwal.ubah', tulis: 1, fn: function (ctx, p) { var j = CC.ambil('Jadwal', p.id, 'Jadwal tidak ditemukan.'), boleh = CC.json(j.asesor, []); Object.keys(p.bagi || {}).forEach(function (id) { var r = CC.ambil('Pendaftaran', id); if (r && r.id_jadwal === j.id && boleh.indexOf(p.bagi[id]) >= 0) CC.ubah(ctx, 'Pendaftaran', id, { id_asesor: p.bagi[id] }); }); CC.log(ctx, 'Bagi asesi ke asesor', CC.tglPanjang(j.tanggal_mulai), ''); return true; } };
/* ---------- daftar rujukan dari Excel data lama: skema, TUK, dan asesor yang belum ada dibuat seperlunya ---------- */
CC.rapat = function (v) { return String(v || '').toLowerCase().replace(/[^a-z0-9]+/g, ''); };
CC.cariNama = function (t, nama) { var k = CC.rapat(nama); if (!k) return null; return CC.ada(t).filter(function (r) { return CC.rapat(t === 'Skema' ? r.judul : t === 'Asesor' ? CC.namaAsesor(r) : r.nama) === k || (t === 'Asesor' && CC.rapat(r.nama) === k); })[0] || null; };
CC.IZIN_RUJUK = { Skema: 'master.ubah', TUK: 'tuk.ubah', Asesor: 'asesor.ubah' };
CC.buatRujukan = function (ctx, t, nama) {
  nama = CC.teks(nama, 400).replace(/\s+/g, ' '); CC.cek(CC.punya(ctx, CC.IZIN_RUJUK[t]), 'Anda tidak punya izin menambah ' + t + ' "' + nama + '".', 'FORBIDDEN');
  if (t === 'Skema') { var s = CC.baru(ctx, 'Skema', { kode: '', judul: nama, jenis: '', nomor_dokumen: '', biaya_per_asesi: 0, deskripsi: '', versi: 1, aktif: 'ya', tampil_publik: 'tidak', jumlah_unit: 0, jumlah_elemen: 0 }); CC.SYARAT_KUNCI.forEach(function (k, i) { CC.baru(ctx, 'Persyaratan', { id_skema: s.id, versi_skema: 1, kelompok: 'administrasi', nama: k[1], status: 'Wajib', urutan: i + 1, kunci: k[0] }); }); return s; }
  if (t === 'TUK') return CC.baru(ctx, 'TUK', { nama: nama, jenis: '', alamat: '', kapasitas: '', status: 'Aktif' });
  var b = nama.split(','), n = b.shift().trim(); return CC.baru(ctx, 'Asesor', { nama: n, gelar: b.join(',').trim(), status_pendaftaran: 'Disetujui', aktif: 'ya', tampil_publik: 'tidak', catatan_admin: 'Dari data lama. Lengkapi biodata dan sertifikatnya.' });
};
CC.A['rujukan.impor'] = { izin: 'impor', tulis: 1, fn: function (ctx, p) { var o = {}, n = 0; [['Skema', p.skema], ['TUK', p.tuk], ['Asesor', p.asesor]].forEach(function (x) { var sudah = {}, baru = []; (x[1] || []).slice(0, 300).forEach(function (nama) { nama = CC.teks(nama, 400); var k = CC.rapat(nama); if (!k || sudah[k]) return; sudah[k] = 1; if (CC.cariNama(x[0], nama)) return; baru.push(nama); if (!p.uji) { CC.buatRujukan(ctx, x[0], nama); n++; } }); o[x[0].toLowerCase()] = baru; }); if (n) CC.log(ctx, 'Tambah rujukan dari Excel', p.nama_berkas || '', n + ' data'); return o; } };
