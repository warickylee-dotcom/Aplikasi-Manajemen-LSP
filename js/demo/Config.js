/* Config.gs - Struktur tabel, izin, peran bawaan, dan pengaturan bawaan.
   Berkas ini dipakai bersama oleh server, mode demo, dan pengujian. */
var CC = (typeof CC === 'undefined' || !CC) ? {} : CC;
CC.A = CC.A || {};
CC.VERSI = '1.9.2';
CC.UMUM = ['id', 'dibuat', 'diubah', 'pengubah', 'hapus', 'dummy'];
CC.TABEL = {
  Pengaturan: 'kunci nilai',
  User: 'nama username email no_hp foto hash salt role status wajib_ganti gagal_login terkunci_sampai versi_sesi id_asesor id_ttd terakhir_login batas_aktif izin_tambahan sandi_lupa garam_lupa lupa_sampai dash_tata',
  Role: 'nama izin bawaan',
  Master_Data: 'kategori nilai urutan aktif',
  Field_Custom: 'formulir label tipe pilihan wajib tampil urutan',
  Skema: 'kode judul jenis nomor_dokumen biaya_per_asesi deskripsi versi aktif tampil_publik masa_berlaku jumlah_unit jumlah_elemen berlaku_sampai',
  Unit: 'id_skema versi_skema urutan kode judul standar elemen',
  Persyaratan: 'id_skema versi_skema kelompok kelompok_pilihan nama status urutan kunci',
  TUK: 'nama jenis alamat provinsi kab_kota kode_pos kapasitas status nama_pic telepon_pic tuk_sejak status_verifikasi berlaku_sampai verifikator id_spt_verifikator id_sk_tuk peta',
  Asesor: 'nik_enkripsi nik_hmac nik_4_akhir nama gelar tempat_lahir tanggal_lahir jenis_kelamin pendidikan_terakhir instansi alamat_lengkap provinsi kab_kota kecamatan kelurahan kode_pos no_hp no_wa email npwp_enkripsi bank rekening_enkripsi pemilik_rekening no_registrasi bidang id_foto tampil_foto id_ttd id_user kuasa_apl02 status_pendaftaran catatan_admin tampil_publik aktif kode_kirim token slug link_dibuka gagal_buka kunci_buka skema',
  Berkas_Asesor: 'id_asesor jenis nama_file id_drive mime ukuran_kb status_verifikasi catatan',
  Sertifikat_Asesor: 'id_asesor jenis nama penerbit nomor_sertifikat nomor_blanko no_registrasi tanggal_terbit berlaku_sampai id_berkas notifikasi_terkirim',
  Instansi: 'nama jenis alamat narahubung telepon email',
  Jadwal: 'tanggal_mulai tanggal_selesai jam_mulai jam_selesai tanggal_pra id_skema versi_skema jenis_skema tujuan skkni asesor id_tuk jenis_tuk bukti_ak01 admin_id admin_nama admin_hp kuota token link_aktif batas_link judul_link teks_link tampil_landing status hadir_final lap_status lap_ttd_asesor lap_setuju_ketua lap_stempel lap_foto alasan hadir_mode foto_selesai foto_oleh batas_jam ceklis',
  Asesi: 'jenis_identitas nik_enkripsi nik_hmac nik_4_akhir nama tempat_lahir tanggal_lahir jenis_kelamin kebangsaan negara pendidikan_terakhir pekerjaan alamat_lengkap provinsi kab_kota kecamatan kelurahan kode_pos telepon_rumah no_hp no_wa email punya_siapkerja email_siapkerja kantor_nama kantor_jabatan kantor_alamat kantor_kode_pos kantor_telepon kantor_fax kantor_email id_ttd id_foto izin_foto tambahan domisili',
  Sumber_Siswa: 'nama jenis alamat tab baris_judul peta kunci_enkripsi cara_kunci otomatis terakhir jumlah hasil_akhir galat cara_tarik',
  Siswa: 'id_sumber nik_enkripsi nik_hmac nik_4_akhir nama tempat_lahir tanggal_lahir jenis_kelamin pendidikan_terakhir pekerjaan alamat_lengkap provinsi kab_kota kecamatan kelurahan kode_pos no_hp no_wa email kantor_nama kelompok sidik_isi',
  Sumber_Instruktur: 'nama jenis alamat tab baris_judul peta kunci_enkripsi cara_kunci otomatis terakhir jumlah hasil_akhir galat cara_tarik',
  Instruktur: 'id_sumber nik_enkripsi nik_hmac nik_4_akhir nama gelar tempat_lahir tanggal_lahir jenis_kelamin pendidikan_terakhir instansi bidang alamat_lengkap provinsi kab_kota kecamatan kelurahan kode_pos no_hp no_wa email no_registrasi nomor_sertifikat nomor_blanko tanggal_terbit berlaku_sampai npwp_enkripsi bank rekening_enkripsi pemilik_rekening sidik_isi',
  Pendaftaran: 'id_asesi id_jadwal id_skema id_asesor tujuan tanggal_daftar sumber nomor_absen status alasan_status kode_kirim token slug isian_baru catatan link_dibuka gagal_buka kunci_buka apl01_status apl01_keputusan apl01_tanggal apl01_penyetuju apl01_catatan apl01_waktu apl01_kirim apl02_status apl02_keputusan apl02_tanggal apl02_kirim apl02_penyetuju apl02_atas_nama apl02_alasan apl02_waktu ak01_berkas hadir hasil unit_bk tindak_lanjut hasil_catatan hasil_waktu tanggal_uji id_tuk tanggal_input status_sertifikat versi_skema hadir_foto hadir_waktu',
  Apl02: 'id_pendaftaran jawab bukti',
  Antrean_NIK: 'nik_hmac id_pendaftaran_baru id_asesi_lama selisih_hari dalam_masa_tunggu keputusan alasan pemutus waktu',
  Berkas_Asesi: 'id_pendaftaran id_persyaratan nama_syarat jenis nama_file id_drive mime ukuran_kb versi aktif status_verifikasi catatan',
  Foto_Lapangan: 'id_jadwal id_pendaftaran id_drive waktu petugas keterangan lepas',
  Hadir_Asesor: 'id_jadwal id_asesor tanggal waktu id_drive',
  Laporan_Asesor: 'id_jadwal id_asesor pelaksanaan kendala saran status waktu nama no_reg id_ttd',
  Foto_Asesor: 'id_jadwal id_asesor id_drive waktu keterangan',
  Desain_Sertifikat: 'nama orientasi id_latar isian kalimat bawaan atur',
  Sertifikat: 'id_pendaftaran nomor tanggal_terbit id_desain tampil_hasil kode status penyetuju waktu_setuju ubahan alasan',
  Sertifikat_Kompetensi: 'id_pendaftaran id_asesi id_skema nomor_sertifikat nomor_blanko no_registrasi tanggal_terbit berlaku_sampai sumber diperpanjang notifikasi_terkirim batal alasan',
  Jenis_Surat: 'nama kode kepanjangan pola digit reset pakai_fungsi perihal isi penanda',
  Fungsi_Surat: 'nama kode kepanjangan id_jenis perihal isi',
  Surat: 'nomor id_jenis kode_fungsi tanggal perihal penerima alamat_penerima id_jadwal id_pendaftaran id_asesor isi rincian status penyetuju waktu_setuju pakai_stempel alasan penanda ttd_data',
  Penanda_Tangan: 'jabatan nama id_user id_ttd urutan',
  Surat_Masuk: 'agenda nomor asal tanggal_surat tanggal_terima perihal ringkasan id_berkas nama_berkas status disposisi disposisi_oleh disposisi_waktu kepada tindak_lanjut riwayat',
  Arsip_Keluar: 'nomor tanggal jenis perihal penerima keterangan id_berkas nama_berkas',
  Penomoran: 'kunci periode terakhir',
  Tagihan: 'nomor jenis penerima alamat_penerima id_pendaftaran id_jadwal id_instansi tanggal_terbit jatuh_tempo status total terbayar item catatan id_template',
  Template_Invoice: 'nama atur bawaan',
  Studio_Dokumen: 'kode atur',
  Pembayaran: 'id_tagihan ke tanggal jumlah metode penerima id_bukti pencatat nomor_kwitansi',
  Pola_Nama: 'jenis pola',
  Logo_Klien: 'nama id_logo urutan tampil',
  Struktur: 'jabatan nama id_foto urutan atasan',
  Galeri: 'judul tanggal id_foto tampil',
  Narahubung: 'nama jabatan telepon jam urutan',
  Wilayah_Koreksi: 'provinsi kab_kota kecamatan kelurahan kode_pos',
  Riwayat_Unggahan: 'nama_berkas jenis tujuan masuk ditolak oleh',
  Antrean: 'kanal tujuan nama subjek isi status percobaan pesan_gagal',
  Audit_Log: 'waktu pelaku peran aksi objek rincian',
  Log_Error: 'waktu aksi pesan'
};
Object.keys(CC.TABEL).forEach(function (t) { if (typeof CC.TABEL[t] === 'string') CC.TABEL[t] = CC.UMUM.concat(CC.TABEL[t].split(' ')); });
/* Tabel yang perubahannya tidak mematikan cache halaman lain */
CC.SENYAP = { Apl02: 1, Audit_Log: 1, Log_Error: 1, Antrean: 1, Penomoran: 1, Riwayat_Unggahan: 1 };

/* kunci izin: [label, kelompok] */
CC.IZIN = {
  'dashboard.lihat': ['Lihat dashboard', 'Utama'],
  'asesi.lihat': ['Lihat data asesi', 'Data Asesi'], 'asesi.ubah': ['Tambah dan ubah asesi', 'Data Asesi'], 'asesi.hapus': ['Hapus asesi', 'Data Asesi'],
  'nik.penuh': ['Buka NIK penuh', 'Data Asesi'], 'nik.putuskan': ['Putuskan NIK ganda', 'Data Asesi'], 'link.kelola': ['Kelola link asesi dan pendaftaran', 'Data Asesi'], 'impor': ['Impor Excel dan data lama', 'Data Asesi'],
  'asesor.lihat': ['Lihat asesor', 'Asesor dan TUK'], 'asesor.ubah': ['Kelola dan setujui asesor', 'Asesor dan TUK'], 'asesor.keuangan': ['Lihat NPWP dan rekening', 'Asesor dan TUK'],
  'tuk.lihat': ['Lihat TUK', 'Asesor dan TUK'], 'tuk.ubah': ['Kelola TUK', 'Asesor dan TUK'],
  'jadwal.lihat': ['Lihat jadwal uji', 'Pelaksanaan'], 'jadwal.ubah': ['Buat dan ubah jadwal', 'Pelaksanaan'], 'hadir.ubah': ['Isi daftar hadir', 'Pelaksanaan'], 'ak01.ubah': ['Unggah AK 01', 'Pelaksanaan'],
  'foto.ubah': ['Foto lapangan', 'Pelaksanaan'], 'hasil.isi': ['Isi hasil uji', 'Pelaksanaan'], 'laporan.ubah': ['Kelola laporan asesmen', 'Pelaksanaan'],
  'verif.apl01': ['Verifikasi APL 01', 'Verifikasi'], 'verif.apl02': ['Ambil alih APL 02', 'Verifikasi'],
  'sertifikat.ubah': ['Terbitkan sertifikat', 'Sertifikat'], 'studio.ubah': ['Studio Sertifikat', 'Sertifikat'], 'kompetensi.ubah': ['Catat sertifikat kompetensi', 'Sertifikat'],
  'surat.lihat': ['Lihat surat', 'Persuratan'], 'surat.ubah': ['Buat surat', 'Persuratan'], 'surat.jenis': ['Jenis surat dan penomoran', 'Persuratan'], 'ttd.setuju': ['Persetujuan tanda tangan Ketua LSP', 'Persuratan'], 'stempel': ['Kop, tanda tangan, dan stempel', 'Persuratan'],
  'tagihan.lihat': ['Lihat tagihan', 'Tagihan'], 'tagihan.ubah': ['Buat invoice dan catat pembayaran', 'Tagihan'],
  'master.lihat': ['Lihat master data', 'Master Data'], 'master.ubah': ['Ubah skema dan master data', 'Master Data'],
  'landing.ubah': ['Studio landing page', 'Landing Page'], 'cetak': ['Cetak dan export', 'Export dan Cetak'],
  'user.kelola': ['Kelola user', 'Sistem'], 'role.kelola': ['Kelola role dan izin', 'Sistem'], 'pengaturan.ubah': ['Ubah semua pengaturan', 'Sistem'], 'audit.lihat': ['Lihat audit log', 'Sistem'], 'data.cek': ['Backup, cek data, tempat sampah', 'Sistem'], 'dummy': ['Data dummy', 'Sistem'],
  'set.tampilan': ['Tampilan, tema, dan susunan dashboard bawaan', 'Bagian Pengaturan'], 'set.identitas': ['Identitas LSP', 'Bagian Pengaturan'], 'set.kebijakan': ['Kebijakan', 'Bagian Pengaturan'], 'set.dokumen': ['Dokumen, nomor, dan rekening', 'Bagian Pengaturan'], 'set.email': ['Email LSP', 'Bagian Pengaturan'], 'set.siswa': ['Sumber data siswa', 'Bagian Pengaturan'], 'set.instruktur': ['Sumber data instruktur', 'Bagian Pengaturan']
};
/* Pengaturan yang bisa dibuka per bagian lewat izin role. NIK, keamanan, sambungan, dan impor tetap memakai izin Ubah semua pengaturan. */
CC.SET_BAGIAN = {
  'set.tampilan': 'tema corak corak_kuat huruf_ukuran animasi login_judul login_teks dash_kartu'.split(' '),
  'set.identitas': 'nama_lsp nama_singkat nama_laporan kode_lsp slogan no_lisensi lisensi_sampai alamat kota telepon whatsapp email jam_layanan zona istilah_asesi situs_bnsp'.split(' '),
  'set.kebijakan': 'masa_tunggu maks_mb tenggat_apl02 ambang_bulan peringatan_lisensi masa_sertifikat tampil_hasil_sertifikat penerima_sertifikat sertifikat_tunggu_lunas hasil_di_link kapital_otomatis singkatan'.split(' '),
  'set.dokumen': 'versi_form apl02_dok apl02_edisi apl02_berlaku pola_invoice pola_kwitansi pola_sertifikat rekening rekening_daftar'.split(' '),
  'set.email': 'email_cara email_nama email_dari email_balas email_mati notif_email'.split(' '),
  'set.siswa': [], 'set.instruktur': []
};
CC.IZIN_SET = ['pengaturan.ubah'].concat(Object.keys(CC.SET_BAGIAN));
CC.PERAN = {
  'Super Admin': ['*'],
  'Admin LSP': Object.keys(CC.IZIN).filter(function (k) { return ['role.kelola', 'pengaturan.ubah', 'dummy', 'ttd.setuju'].indexOf(k) < 0 && !/^set\./.test(k); }),
  'Staf': [], 'Asesor': ['tugas.asesor'], 'Asesi': []
};

/* Pengaturan bawaan. "publik" = boleh dikirim ke halaman tanpa login. */
CC.SET = {
  nama_lsp: ['Lembaga Sertifikasi Profesi Hotel dan Pariwisata Medan', 1], nama_singkat: ['LSP HOTPARI MEDAN', 1], nama_laporan: ['LSP Hotel dan Pariwisata Medan', 1], kode_lsp: ['LSP', 1],
  slogan: ['Sertifikasi kompetensi hotel dan pariwisata', 1], no_lisensi: ['', 1], lisensi_sampai: ['', 1],
  alamat: ['Jl. Sei Batangserangan No 83, Kel. Babura, Kec. Medan Baru 20154, Kota Medan, Sumatera Utara', 1], kota: ['Medan', 1], telepon: ['0819887878 / 081818883838', 1], whatsapp: ['0819887878', 1], email: ['lsphotpari2026@gmail.com', 1],
  jam_layanan: ['Senin sampai Jumat, 08.00 - 16.00 WIB', 1], peta: ['', 1], media_sosial: ['', 1], profil_lsp: ['', 1], visi: ['', 1], misi: ['', 1],
  id_logo: ['', 1], id_ikon: ['', 1], id_kop: ['', 0], id_stempel: ['', 0], id_ttd_ketua: ['', 0], nama_ketua: ['', 0], jabatan_ketua: ['Ketua LSP', 0], masa_ketua: ['', 0],
  zona: ['WIB', 1], situs_bnsp: ['https://bnsp.go.id', 1], istilah_asesi: ['Asesi', 1], istilah_tuk: ['TUK', 1],
  masa_tunggu: [30, 0], maks_mb: [2, 1], tenggat_apl02: [3, 0], peringatan_lisensi: [90, 0], ambang_bulan: ['6,3,2,1', 0], masa_sertifikat: [3, 0],
  tampil_hasil_sertifikat: ['tidak', 0], penerima_sertifikat: ['hadir', 0], sertifikat_tunggu_lunas: ['tidak', 0], hasil_di_link: ['ya', 0],
  kapital_otomatis: ['ya', 1], singkatan: ['PT CV UD RT RW SMK SMA SMP SD MA S1 S2 S3 D1 D2 D3 D4 LSP TUK BNSP BLK LKP KTP KK NIK NPWP UPT DKI DI II III IV VI VII VIII IX XI XII TNI POLRI RI', 1],
  sesi_menit: [60, 0], batas_gagal: [5, 0], kunci_menit: [15, 0],
  tema: ['lavender', 1], corak: ['polos', 1], animasi: ['ya', 1], huruf_ukuran: ['normal', 1], login_judul: ['Kelola sertifikasi dalam satu aplikasi', 1], login_teks: ['Pendaftaran asesi, APL, uji kompetensi, sampai sertifikat, tersimpan rapi.', 1],
  apl02_dok: ['FR-APL-02', 0], apl02_edisi: ['01/01', 0], apl02_berlaku: ['2026', 0], versi_form: ['2023', 0], id_cover: ['', 0],
  rekening: ['', 0], rekening_daftar: ['', 0], pola_invoice: ['{nomor}/INV/{kode_lsp}/{bulan_romawi}/{tahun}', 0], pola_sertifikat: ['{nomor}/SPU/{kode_lsp}/{bulan_romawi}/{tahun}', 0], pola_kwitansi: ['{nomor}/KW/{kode_lsp}/{bulan_romawi}/{tahun}', 0],
  notif_email: ['tidak', 0], notif_wa: ['tidak', 0], google_client_id: ['', 1], url_aplikasi: ['', 0], dash_kartu: ['', 0],
  hero_1: ['Uji kompetensi resmi.', 1], hero_2: ['Bekal kerja yang diakui.', 1], hero_teks: ['Daftar uji kompetensi, lengkapi berkas, dan pantau hasilnya dari HP. Semua proses sertifikasi berjalan lewat link pribadi Anda.', 1], id_hero: ['', 1],
  landing_urutan: ['klien,keunggulan,alur,skema,jadwal,asesor,struktur,galeri,ajakan,kontak', 1], landing_sembunyi: ['', 1], ajakan_judul: ['Siap mengikuti uji kompetensi?', 1], ajakan_teks: ['Pilih jadwal yang sesuai, lalu isi formulir pendaftarannya dari HP.', 1], tampil_foto_asesor: ['ya', 1],
  instagram: ['', 1], facebook: ['', 1], tiktok: ['', 1], landing_gaya: ['{}', 1], corak_kuat: ['halus', 1], digit_sertifikat: [3, 0], reset_sertifikat: ['bulan', 0],
  cetak: ['{}', 0], pasang_selesai: ['', 0], nik_tampil: ['sebagian', 0],
  email_cara: ['google', 0], email_nama: ['', 0], email_dari: ['', 0], email_balas: ['', 0], email_mati: ['', 0]
};
/* Penanda tangan dan role tambahan. Hanya dibuat sekali saat pembaruan, setelah itu bebas diubah atau dihapus Super Admin. */
CC.PENANDA_AWAL = ['Admin LSP', 'Manajer Sertifikasi', 'Manajer Komite Skema', 'Manajer Manajemen Mutu'];
CC.LAPANGAN = ['jadwal.lihat', 'hadir.ubah', 'foto.ubah', 'ak01.ubah'];
/* Email otomatis yang bisa dimatikan satu per satu: [kunci, label, penerima] */
CC.EMAIL = [['daftar', 'Pendaftaran diterima, berisi link pribadi dan lokasi uji', 'Asesi'], ['apl01', 'Hasil pemeriksaan APL 01', 'Asesi'], ['ingat', 'Pengingat sehari sebelum uji', 'Asesi dan asesor'], ['surat', 'Surat terbit', 'Asesi dan asesor'], ['sertifikat', 'Sertifikat penyelesaian terbit', 'Asesi'], ['habis', 'Sertifikat akan habis', 'Asesi dan asesor'], ['tugas', 'Jadwal uji baru', 'Asesor'], ['apl02', 'APL 02 menunggu persetujuan', 'Asesor'], ['asesor', 'Keputusan pendaftaran asesor', 'Asesor'], ['kantor', 'Tanda tangan dan disposisi surat masuk', 'Pengurus LSP']];
CC.BUKTI = ['Hasil Verifikasi Portofolio', 'Hasil Reviu Produk', 'Hasil Observasi Langsung', 'Hasil Kegiatan Terstruktur', 'Hasil Tanya Jawab', 'Daftar Pertanyaan Tertulis', 'Daftar Pertanyaan Lisan', 'Daftar Pertanyaan Wawancara', 'Lainnya'];
CC.TAHAP = ['Daftar', 'Berkas lengkap', 'APL 01 disetujui', 'APL 02 disetujui', 'AK 01', 'Hadir uji', 'Hasil', 'Laporan', 'Sertifikat terbit'];
CC.PINDAH = { 'Draf': ['Menunggu NIK', 'Aktif'], 'Menunggu NIK': ['Aktif', 'Ditolak'], 'Aktif': ['Perlu perbaikan', 'Ditolak', 'Mundur', 'Selesai'], 'Perlu perbaikan': ['Aktif', 'Mundur'], 'Ditolak': ['Aktif'], 'Mundur': ['Aktif'], 'Selesai': [] };
CC.POLA = {
  cover: 'Cover_{no_absen}_{nama}_{skema}', apl01: 'APL01_{no_absen}_{nama}_{skema}', apl02: 'APL02_{no_absen}_{nama}_{skema}', ak01: 'AK01_{no_absen}_{nama}_{skema}',
  paket_asesi: 'Paket_{no_absen}_{nama}_{skema}_{tanggal_uji}', paket_jadwal: 'Paket_{skema}_{tanggal_uji}_{jumlah} asesi', laporan: 'Laporan_{skema}_{tuk}_{tanggal_uji}', hadir: 'Daftar Hadir_{skema}_{tanggal_uji}',
  export: '{skema}_{tanggal_uji}_{jumlah} asesi', surat: '{jenis}_{nomor_surat}_{nama}', invoice: 'Invoice_{nomor_surat}_{nama}', sertifikat: 'Sertifikat_{nama}_{skema}', unggahan: '{skema}_{nama}_{jenis}_{tanggal}_{bulan_romawi}_{tahun}_{tuk}'
};
CC.MASTER_AWAL = {
  pendidikan: ['SD', 'SMP', 'SMA', 'SMK', 'D1', 'D2', 'D3', 'D4', 'S1', 'S2', 'S3'],
  pekerjaan: ['Pelajar/Mahasiswa', 'Karyawan Swasta', 'Wiraswasta', 'PNS', 'Pegawai BUMN', 'Buruh', 'Freelancer', 'Ibu Rumah Tangga', 'Belum Bekerja', 'Lainnya'],
  tujuan: ['Sertifikasi', 'PKT', 'RPL', 'Lainnya'], hasil: ['Kompeten', 'Belum Kompeten', 'Tidak Hadir'], tindak_lanjut: ['Asesmen ulang', 'Pelatihan ulang'], metode_bayar: ['Transfer', 'Tunai', 'QRIS'], jenis_instansi: ['Perusahaan', 'Sekolah', 'Dinas', 'TUK', 'Lainnya']
};
CC.SURAT_AWAL = [
  ['Surat Perintah Tugas', 'SPT', 'Surat Perintah Tugas', 'ya', 'Penugasan Asesor Uji Kompetensi', 'Yang bertanda tangan di bawah ini, {jabatan_ketua} {nama_lsp}, menugaskan:\n\nNama : {penerima}\nNo. Registrasi : {no_reg}\n\nUntuk melaksanakan tugas {fungsi} skema {skema} pada:\n\nHari/Tanggal : {hari_tanggal}\nWaktu : {jam}\nTempat : {tuk}\nAlamat : {alamat_tuk}\n\nDemikian surat tugas ini dibuat untuk dilaksanakan dengan penuh tanggung jawab.'],
  ['Surat Permohonan', 'SPm', 'Surat Permohonan', 'tidak', 'Permohonan Tempat Uji Kompetensi', 'Dengan hormat,\n\nSehubungan dengan rencana pelaksanaan uji kompetensi skema {skema} pada {hari_tanggal}, kami memohon kesediaan {penerima} untuk menjadi tempat pelaksanaan uji.\n\nAtas perhatian dan kerja samanya kami ucapkan terima kasih.'],
  ['Surat Keterangan', 'SKet', 'Surat Keterangan', 'tidak', 'Keterangan Mengikuti Uji Kompetensi', 'Yang bertanda tangan di bawah ini menerangkan bahwa:\n\nNama : {penerima}\n\nTelah mengikuti uji kompetensi skema {skema} pada {hari_tanggal} di {tuk}.\n\nDemikian surat keterangan ini dibuat untuk dipergunakan sebagaimana mestinya.'],
  ['Surat Penawaran', 'SPn', 'Surat Penawaran', 'tidak', 'Penawaran Uji Kompetensi', 'Dengan hormat,\n\nBersama surat ini kami menawarkan pelaksanaan uji kompetensi dengan rincian sebagai berikut:\n\n{tabel_rincian}\n\nPenawaran ini berlaku 30 hari sejak tanggal surat. Atas perhatiannya kami ucapkan terima kasih.'],
  ['Surat Pemanggilan', 'SPgl', 'Surat Pemanggilan', 'tidak', 'Pemanggilan Peserta Uji Kompetensi', 'Dengan hormat,\n\nKami mengundang Saudara/i {penerima} untuk mengikuti uji kompetensi skema {skema} pada:\n\nHari/Tanggal : {hari_tanggal}\nWaktu : {jam}\nTempat : {tuk}\nAlamat : {alamat_tuk}\nAsesor : {asesor}\n\nMohon hadir 30 menit sebelum uji dimulai dengan membawa KTP asli dan berkas persyaratan asli.']
];
