# User Stories dan Acceptance Criteria

| Atribut | Nilai |
|---|---|
| Status | Draft untuk review Product Owner dan Finance |
| Versi | 0.13.38 |
| Tanggal | 31 Desember 2026 |
| Sumber | `Kebutuhan-Sistem-Accounting_DOC-02.md` (FRD induk), `Kebutuhan-Modul-Operasional_DOC-18.md` (DOC-18, FR-MD/SL/PU/ST/IN), `Katalog-Master-Data_DOC-19.md` (DOC-19), `Model-Data-Operasional_DOC-20.md` (DOC-20) |

## Konvensi

- User story menggunakan pola: **Sebagai [aktor], saya ingin [kemampuan], agar [manfaat].**
- Setiap cerita menaut ke FR di `Kebutuhan-Sistem-Accounting_DOC-02.md`. Cerita modul operasional (§I) memakai ID **US-<seri>-nnn** yang sama nomornya dengan FR DOC-18 (US-MD-001 ↔ FR-MD-001, dst.) dan AC **AC-<seri>-nnn<huruf>**; AC diturunkan dari kriteria DOC-18 tetapi ditulis sebagai AC tersendiri.
- Acceptance criteria adalah kondisi minimum yang harus dapat diuji. Validasi akses harus berlaku melalui UI dan API.
- Prioritas mengikuti sumber: P0 = baseline wajib; P1 = penting/fase berikutnya.
- Perilaku As-Is belum dikonfirmasi; cerita berikut mendeskripsikan To-Be.

## A. Tenant, Company, dan akses

### US-001 — Membatasi operasi pada tenant aktif (FR-001, P0)
**Sebagai** pengguna tenant, **saya ingin** semua operasi dibatasi pada tenant aktif, **agar** data tenant lain tidak dapat diakses.

- **AC-001a:** Given pengguna tenant A dan voucher milik tenant B, when pengguna meminta voucher melalui UI/API, then sistem menolak tanpa mengembalikan isi voucher.
- **AC-001b:** Given operasi pencarian, ekspor, atau background job tenant A, when data diproses, then hasil hanya berisi data tenant A.

### US-002 — Memilih Company dalam tenant (FR-002, P0)
**Sebagai** accountant, **saya ingin** mencatat transaksi pada Company yang valid dalam tenant saya, **agar** pembukuan tidak tercampur antarentitas.

- **AC-002a:** Given Company berada pada tenant aktif, when voucher disimpan, then voucher terkait tepat satu Company tersebut.
- **AC-002b:** Given Company berada di tenant lain, when dipilih pada voucher, then validasi gagal dan tidak ada transaksi tersimpan.

### US-003 — Membatasi akses berdasarkan role dan Company (FR-003, P0)
**Sebagai** administrator, **saya ingin** menetapkan role dan Company scope, **agar** pengguna hanya mengakses fungsi dan entitas yang ditugaskan.

- **AC-003a:** Given pengguna hanya memiliki Company A, when meminta data Company B melalui UI/API, then akses ditolak.
- **AC-003b:** Given pengguna tidak memiliki izin posting, when menjalankan posting, then sistem menolak dan tidak membuat GL entry.
- **AC-003c:** Given admin memilih role DBO (`BU_APPROVER`), when memilih scope, then yang tersedia hanya BU dan project; when permintaan dikirim langsung ke server dengan scope PT, then ditolak ACC-VAL-048 (DOC-25 K77).
- **AC-003d:** Given pengganti DBO diberi role itu untuk Project C1 sampai 10 Januari, when biaya non-PO Project C1 menunggu langkah DBO, then ia dapat menyetujuinya; when tanggalnya sudah lewat, then tugas itu tidak lagi tampil.
- **AC-003e:** Given DBO memegang Project C1, when membuka Voucher Pengeluaran Project C1 yang menunggu otorisasi, then datanya terbaca tanpa tombol Authorize; when ia mencoba memposting voucher, then ditolak ACC-VAL-014.
- **AC-003f:** Given pengganti DBO Project C1 mengajukan diskon Rp 20.000.000 di Project C1, when diajukan, then statusnya menunggu persetujuan, tidak disetujui otomatis, dan tombol Approve tidak tampil baginya; when DBO tetap menyetujui, then diskonnya berlaku (DOC-25 K87).
- **AC-003g:** Given admin memberi role DBO sebagai pengganti, when tanggal berakhirnya kosong, then ditolak ACC-VAL-050.
- **AC-003h:** Given pengganti DBO juga Supervisor di project itu, when penugasannya disimpan, then sistem memperingatkan dan tetap dapat menyimpan.

### US-004 — Mengaudit perubahan hak akses (FR-004, P0)
**Sebagai** auditor, **saya ingin** meninjau perubahan hak akses, **agar** perubahan kewenangan dapat ditelusuri.

- **AC-004a:** Given role/scope/status pengguna berubah, when perubahan disimpan, then audit mencatat actor, waktu, nilai sebelum/sesudah, dan scope.
- **AC-004b:** Given pengguna tidak berwenang mengakses audit, when meminta event audit, then akses ditolak.

### US-005 — Mengendalikan akses dukungan platform (FR-005, P1)
**Sebagai** platform administrator, **saya ingin** memulai akses dukungan secara terotorisasi, **agar** troubleshooting dapat dilakukan tanpa akses tersembunyi.

- **AC-005a:** Given akses dukungan tidak disetujui atau alasan kosong, when operator mencoba memulai sesi, then sistem menolak.
- **AC-005b:** Given sesi dukungan disetujui, when data dibaca/diubah, then identitas, alasan, waktu, scope, dan tindakan tercatat.

## B. Konfigurasi akuntansi

### US-006 — Mengatur fiscal year dan periode (FR-006, P0)
**Sebagai** finance administrator, **saya ingin** mengatur fiscal year, periode, dan mata uang Company, **agar** transaksi mengikuti kalender pembukuan yang benar.

- **AC-006a:** Given tanggal transaksi dalam fiscal year aktif dan periode terbuka, when voucher divalidasi, then validasi tanggal berhasil.
- **AC-006b:** Given tanggal tidak termasuk fiscal year yang dikonfigurasi, when voucher diajukan, then sistem menolak dengan tanggal/periode yang perlu diperbaiki.

### US-007 — Memisahkan akun grup dan akun posting (FR-007, P0)
**Sebagai** accountant, **saya ingin** sistem membedakan akun grup dan akun posting, **agar** transaksi dibukukan ke akun yang sah.

- **AC-007a:** Given akun aktif bertipe posting, when dipakai pada baris voucher, then validasi akun berhasil.
- **AC-007b:** Given akun grup dipakai pada baris voucher, when submit/post dilakukan, then sistem menolak dan menunjukkan akun/baris.

### US-008 — Menjaga keunikan dan status master akun (FR-008, P0)
**Sebagai** finance administrator, **saya ingin** mengelola akun dengan kode, scope, dan status yang tervalidasi, **agar** COA konsisten.

- **AC-008a:** Given kode akun aktif duplikat dalam Company yang sama, when akun dibuat, then sistem menolak duplikasi.
- **AC-008b:** Given akun nonaktif, when dipakai pada transaksi baru, then sistem menolak tetapi tetap menampilkan referensi historis.

### US-009 — Mengelola hierarki Cost Center (FR-009, P0)
**Sebagai** finance administrator, **saya ingin** membuat hierarki Cost Center dan menonaktifkannya tanpa menghapus histori, **agar** analisis biaya tetap terjaga.

- **AC-009a:** Given parent Cost Center valid, when child dibuat, then sistem menyimpan relasi dan mencegah siklus hierarki.
- **AC-009b:** Given Cost Center nonaktif, when transaksi baru menggunakannya, then validasi gagal; transaksi historis tetap menampilkan nilai tersebut.

### US-010 — Mengonfigurasi Accounting Dimension (FR-010, P0)
**Sebagai** finance administrator, **saya ingin** menambahkan dimensi dan sumber nilainya melalui konfigurasi, **agar** kebutuhan analisis baru tidak selalu membutuhkan perubahan kode khusus.

- **AC-010a:** Given dimensi dan sumber nilai valid dikonfigurasi, when pengguna membuat voucher, then field dimensi dan pilihan nilai tersedia.
- **AC-010b:** Given nilai dimensi berasal dari Company/tenant lain atau tidak valid, when disimpan, then sistem menolak referensi tersebut.

### US-011 — Menetapkan dimensi wajib atau opsional (FR-011, P0)
**Sebagai** finance administrator, **saya ingin** menetapkan kewajiban dimensi menurut aturan yang didukung, **agar** klasifikasi transaksi lengkap.

- **AC-011a:** Given dimensi wajib tidak terisi pada baris yang terkena aturan, when voucher disubmit, then submit ditolak dan nama dimensi/baris ditunjukkan.
- **AC-011b:** Given dimensi opsional tidak diisi, when validasi lainnya lolos, then sistem tidak menolak hanya karena dimensi tersebut kosong.

### US-012 — Memvalidasi kombinasi dimensi dan Cost Center (FR-012, P1)
**Sebagai** finance administrator, **saya ingin** menetapkan kombinasi analitis yang diperbolehkan, **agar** transaksi yang tidak konsisten tidak diposting.

- **AC-012a:** Given kombinasi akun, Company, Cost Center, dan dimensi diizinkan, when voucher divalidasi, then kombinasi diterima.
- **AC-012b:** Given kombinasi tidak diizinkan, when voucher divalidasi, then sistem menolak sebelum posting dan memberi alasan.

### US-013 — Mengelola perubahan konfigurasi yang efektif (FR-013, P1)
**Sebagai** finance administrator, **saya ingin** menetapkan tanggal efektif atau aturan migrasi saat konfigurasi berubah, **agar** transaksi historis tidak berubah diam-diam.

- **AC-013a:** Given aturan baru memiliki tanggal efektif, when transaksi sebelum tanggal tersebut dibuka, then nilai historis tetap seperti semula.
- **AC-013b:** Given migrasi historis diminta, when proses belum disetujui/berotorisasi, then sistem tidak mengubah data historis.

### US-037 — Menetapkan parameter presisi dan pembulatan pada initial setup (FR-037, P0)
**Sebagai** finance administrator, **saya ingin** menetapkan presisi nominal, metode pembulatan, toleransi, dan akun round-off saat initial setup, **agar** seluruh Company dan modul menghitung serta membulatkan nominal secara konsisten.

- **AC-037a:** Given initial setup belum berstatus selesai atau Company belum memiliki akun dan Cost Center round-off, when voucher pertama diposting, then posting ditolak dengan pesan yang menunjukkan pengaturan yang belum lengkap.
- **AC-037b:** Given presisi 2 dan metode `HALF_UP`, when baris bernilai 10,005 disimpan, then nilai tersimpan adalah 10,01; dengan `HALF_EVEN`, nilai tersimpan adalah 10,00.
- **AC-037c:** Given selisih debit/kredit voucher integrasi berada dalam batas round-off otomatis, when voucher diposting, then sistem menambahkan satu baris round-off ke akun round-off Company; given selisih melebihi batas atau voucher berasal dari input manual, then voucher ditolak.
- **AC-037d:** Given parameter telah terkunci karena sudah ada posting, when administrator menurunkan presisi atau mengubah metode pembulatan, then perubahan ditolak; when administrator berwenang menaikkan presisi dengan alasan, then perubahan berlaku untuk transaksi baru saja dan tercatat di audit trail.

### US-038 — Menambah Accounting Dimension tanpa rilis aplikasi (FR-038, P0)
**Sebagai** finance administrator, **saya ingin** mendefinisikan dimensi baru yang merujuk ke master yang sudah ada, **agar** dimensi langsung dapat diisi pada transaksi dan dipakai sebagai filter laporan tanpa menunggu pengembangan.

- **AC-038a:** Given dimensi baru dengan label, `fieldname` valid, dan master referensi (mis. Cabang), when disimpan, then kolom dimensi tersedia pada baris voucher, GL, dan impor saldo awal, serta status provisioning menjadi berhasil.
- **AC-038b:** Given `fieldname` sudah dipakai, termasuk nama kolom inti yang dicadangkan, atau tidak sesuai format, when dimensi disimpan, then sistem menolak tanpa perubahan skema.
- **AC-038c:** Given provisioning kolom gagal di tengah proses, when proses berakhir, then tidak ada kolom yang tertambah sebagian dan status kegagalan beserta alasannya tercatat.
- **AC-038d:** Given dimensi sudah dipakai pada transaksi, when administrator mencoba menghapusnya, then sistem hanya mengizinkan penonaktifan; nilai historis tetap tampil dan dapat difilter.
- **AC-038e:** Given pengguna memfilter laporan dengan dimensi tersebut, when mengetik kode/nama nilai, then sistem menampilkan pilihan dari master referensi sesuai scope Company dan hanya menghitung baris GL dengan key nilai yang dipilih.

## C. Voucher, approval, dan posting

### US-014 — Membuat draft voucher (FR-014, P0)
**Sebagai** accountant atau modul operasional ERP, **saya ingin** membuat voucher dengan header dan baris akuntansi, **agar** transaksi dapat divalidasi dan diproses.

- **AC-014a:** Given field minimum dan baris transaksi lengkap, when draft disimpan, then sistem memberikan ID unik dan status Draft.
- **AC-014b:** Given data wajib tidak lengkap, when draft disimpan, then sistem menunjukkan field yang belum valid dan tidak memberi status sukses palsu.

### US-015 — Memastikan jurnal seimbang (FR-015, P0)
**Sebagai** accountant, **saya ingin** sistem memeriksa keseimbangan debit/kredit, **agar** hanya jurnal seimbang yang diproses.

- **AC-015a:** Given total debit sama dengan total kredit menurut presisi kebijakan, when voucher disubmit, then validasi balance berhasil.
- **AC-015b:** Given total debit berbeda dari kredit melebihi toleransi yang disetujui, when voucher disubmit/post, then sistem menolak dan menunjukkan selisih.

### US-016 — Memvalidasi voucher sebelum posting (FR-016, P0)
**Sebagai** accountant, **saya ingin** seluruh referensi dan hak akses diperiksa sebelum posting, **agar** GL tidak berisi data invalid.

- **AC-016a:** Given akun, Company, periode, currency, master, dimensi, Cost Center, dan akses valid, when voucher diproses, then validasi berhasil.
- **AC-016b:** Given salah satu validasi gagal, when submit/post dilakukan, then tidak ada GL entry dan kesalahan per baris ditampilkan.

### US-017 — Melihat status dan riwayat voucher (FR-017, P0)
**Sebagai** pengguna finance, **saya ingin** melihat status voucher dan riwayat perubahannya, **agar** saya mengetahui posisi transaksi.

- **AC-017a:** Given voucher bergerak antarstatus, when pengguna membuka riwayat, then sistem menampilkan status sebelumnya/baru, actor, waktu, dan alasan.
- **AC-017b:** Given voucher ditolak atau dibatalkan, when status berubah, then alasan wajib ditampilkan bila diwajibkan kebijakan.

### US-018 — Menerapkan pemisahan tugas (FR-018, P0)
**Sebagai** finance controller, **saya ingin** memisahkan pembuat, approver, poster, dan period closer sesuai aturan, **agar** kontrol internal dijalankan.

- **AC-018a:** Given self-approval dinonaktifkan, when pembuat menyetujui voucher sendiri, then sistem menolak.
- **AC-018b:** Given role tidak memiliki hak posting atau close, when menjalankan aksi tersebut, then sistem menolak pada UI dan API.

### US-019 — Mencegah posting ganda (FR-019, P0)
**Sebagai** modul operasional ERP, **saya ingin** mengirim ulang permintaan dengan idempotency key yang sama, **agar** gangguan jaringan tidak menggandakan pembukuan.

- **AC-019a:** Given permintaan source/idempotency key yang sama sudah berhasil, when dikirim ulang, then sistem mengembalikan hasil posting yang sama tanpa GL entry tambahan.
- **AC-019b:** Given dua permintaan identik datang bersamaan, when diproses, then hanya satu posting efektif tercatat.

### US-020 — Menelusuri GL ke voucher dan sumber (FR-020, P0)
**Sebagai** auditor, **saya ingin** setiap GL entry tertaut pada voucher, baris, pelaku/proses, dan source document, **agar** saldo dapat diaudit.

- **AC-020a:** Given GL entry posted, when detail dibuka oleh pengguna berwenang, then voucher, baris, source reference, actor/service, dan waktu tersedia.
- **AC-020b:** Given pengguna tidak memiliki scope pada source document, when membuka referensi, then detail sumber tidak dibocorkan.

### US-021 — Mengoreksi transaksi yang sudah diposting (FR-021, P0)
**Sebagai** accountant, **saya ingin** mengoreksi voucher posted melalui reversal/koreksi, **agar** kesalahan diperbaiki tanpa menghapus jejak.

- **AC-021a:** Given voucher berstatus Posted, when pengguna mencoba edit/delete langsung, then sistem menolak.
- **AC-021b:** Given reversal disetujui dan diposting, when ditinjau, then reversal mengacu pada voucher asal dan dampak ledger terlihat.

### US-022 — Mengatur routing approval (FR-022, P0)
**Sebagai** finance administrator, **saya ingin** mengatur approver berdasarkan aturan transaksi yang disepakati, **agar** review mengikuti risiko dan kewenangan.

- **AC-022a:** Given voucher memenuhi satu aturan approval, when disubmit, then approver/urutan sesuai konfigurasi ditetapkan.
- **AC-022b:** Given beberapa aturan bertabrakan, when workflow dievaluasi, then sistem menerapkan prioritas aturan yang terdokumentasi atau menolak konfigurasi ambigu.

### US-023 — Menyimpan bukti dan justifikasi (FR-023, P1)
**Sebagai** accountant, **saya ingin** melampirkan bukti dan komentar pada voucher, **agar** reviewer memiliki konteks transaksi.

- **AC-023a:** Given file memenuhi batas tipe/ukuran dan akses, when dilampirkan, then lampiran tertaut ke voucher dan tercatat.
- **AC-023b:** Given pengguna di luar tenant/scope, when mengakses URL lampiran secara langsung, then sistem menolak akses.

### US-039 — Menomori voucher dengan series per Company dan tipe voucher (FR-039, P0)
**Sebagai** finance administrator, **saya ingin** mengatur series penomoran per Company dan tipe voucher dengan pola dan periode reset, **agar** nomor voucher berurutan, unik, dan tanpa celah untuk kebutuhan audit.

- **AC-039a:** Given series `JV/{FY}/{#####}` dengan reset per fiscal year, when voucher pertama fiscal year 2026 diposting, then nomornya `JV/2026/00001`; voucher pertama fiscal year berikutnya kembali ke `00001`.
- **AC-039b:** Given voucher masih draft, when ditampilkan, then voucher memakai referensi draft sementara dan belum memiliki nomor final; draft yang dibatalkan tidak menghabiskan nomor.
- **AC-039c:** Given dua voucher diposting bersamaan pada series dan periode reset yang sama, when posting selesai, then keduanya mendapat nomor unik berurutan tanpa duplikasi.
- **AC-039d:** Given posting gagal setelah nomor diambil, when transaksi dibatalkan, then nomor tersebut tidak terpakai dan voucher berikutnya mengisi urutan tanpa celah.
- **AC-039e:** Given pola series diubah, when voucher berikutnya diposting, then hanya nomor baru yang memakai pola baru; nomor lama tidak berubah dan perubahan tercatat di audit trail.

## D. Periode dan saldo awal

### US-024 — Memblokir posting ke periode yang tidak valid (FR-024, P0)
**Sebagai** controller, **saya ingin** tanggal posting diperiksa terhadap fiscal year dan status periode, **agar** transaksi masuk ke periode yang sah.

- **AC-024a:** Given periode terbuka dan tanggal valid, when voucher diposting, then tanggal posting diterima.
- **AC-024b:** Given periode tertutup, when voucher bertanggal pada periode tersebut diajukan, then sistem menolak sampai prosedur reopen yang berwenang dilakukan.

### US-025 — Menutup atau membuka kembali periode secara terkontrol (FR-025, P0)
**Sebagai** period closer, **saya ingin** menjalankan close/reopen dengan checklist dan alasan, **agar** proses tutup buku terkendali.

- **AC-025a:** Given pengguna berwenang dan checklist terpenuhi, when periode ditutup, then status periode berubah dan posting baru diblokir.
- **AC-025b:** Given pengguna tidak berwenang atau alasan reopen kosong, when aksi dilakukan, then sistem menolak dan status tidak berubah.

### US-026 — Mengimpor saldo awal dengan kontrol (FR-026, P1)
**Sebagai** finance administrator, **saya ingin** melakukan preview dan rekonsiliasi saldo awal sebelum posting, **agar** pembukaan buku akurat.

- **AC-026a:** Given file impor berisi akun/dimensi valid dan seimbang, when preview dilakukan, then sistem menampilkan ringkasan total dan baris yang akan diproses.
- **AC-026b:** Given ada baris invalid atau batch tidak seimbang, when preview dilakukan, then error per baris ditampilkan dan tidak ada saldo yang diposting.

### US-027 — Melindungi histori dari perubahan konfigurasi periode (FR-027, P1)
**Sebagai** auditor, **saya ingin** perubahan kalender/saldo awal meninggalkan jejak eksplisit, **agar** laporan historis tetap dapat dijelaskan.

- **AC-027a:** Given kalender atau saldo awal berubah, when laporan historis dibuat, then perubahan dapat ditelusuri ke event/voucher yang sah.
- **AC-027b:** Given perubahan dilakukan tanpa proses terotorisasi, when disimpan, then sistem menolak perubahan.

### US-066 — Menutup tahun buku (FR-066, P1)
**Sebagai** Controller, **saya ingin** laba rugi setahun dipindahkan ke laba ditahan oleh sistem, **agar** tahun baru dimulai dari nol tanpa jurnal manual (DOC-25 K78).

- **AC-066a:** Given seluruh periode 2027 CLOSED, project A berpendapatan Rp 500 juta dan berbeban Rp 300 juta, serta project B berpendapatan Rp 100 juta dan berbeban Rp 150 juta, when Controller menutup tahun 2027, then laba ditahan project A bertambah Rp 200 juta, project B berkurang Rp 50 juta, dan jurnalnya seimbang per project.
- **AC-066b:** Given tahun 2027 sudah ditutup, when Laba Rugi 2027 dijalankan, then angkanya sama dengan sebelum ditutup.
- **AC-066c:** Given satu periode 2027 masih OPEN, when Controller memilih Tutup Tahun, then ditolak (ACC-VAL-049).
- **AC-066d:** Given Desember 2027 CLOSED dan tahun 2027 masih OPEN, when jurnal biasa bertanggal 31 Desember 2027 diposting, then ditolak (ACC-VAL-003), sedangkan jurnal penutup diterima.
- **AC-066e:** Given tahun 2027 sudah ditutup, when Controller membuka Desember dengan alasan, Accounting memposting koreksi beban Rp 10 juta, lalu periode dan tahunnya ditutup lagi, then terbentuk jurnal penutup tambahan sebesar Rp 10 juta dan jurnal penutup pertama tidak berubah.
- **AC-066f:** Given Accountant tanpa `period.close`, when membuka bagian Tutup Tahun, then tombolnya tidak tersedia dan panggilan langsung ditolak (ACC-VAL-014).

## E. Laporan dan penelusuran

### US-028 — Melihat GL dan Trial Balance (FR-028, P0)
**Sebagai** accountant, **saya ingin** melihat GL dan Trial Balance dengan filter akuntansi, **agar** saldo dapat ditinjau per akun dan dimensi.

- **AC-028a:** Given filter Company/periode/account/dimensi valid, when laporan dijalankan, then hasil hanya memuat baris dalam scope dan filter tersebut.
- **AC-028b:** Given Trial Balance mencakup akun dan periode yang sama, when total debit/kredit dibandingkan, then hasil seimbang sesuai aturan.

### US-029 — Menyusun P&L dan Balance Sheet (FR-029, P0)
**Sebagai** finance manager, **saya ingin** melihat P&L dan Balance Sheet berdasarkan pemetaan laporan, **agar** kinerja dan posisi keuangan dapat dinilai.

- **AC-029a:** Given pemetaan COA valid, when laporan dijalankan, then saldo akun dikelompokkan ke baris laporan yang telah disetujui.
- **AC-029b:** Given nilai baris laporan dipilih, when ditelusuri, then sumber saldo dapat direkonsiliasi ke GL entries.
- **AC-029c:** Given tahun buku 2027 belum ditutup dan laba 2027 sebesar Rp 150 juta, when Neraca per 31 Januari 2028 dijalankan, then baris "Laba tahun lalu yang belum ditutup" berisi Rp 150 juta dan Neraca seimbang (DOC-25 K78).

### US-067 — Melihat laporan arus kas (FR-067, P0)
**Sebagai** Accounting atau Finance Controller, **saya ingin** melihat uang yang benar-benar masuk dan keluar menurut kegiatannya, **agar** posisi kas tiap PT dan project dapat dijelaskan (DOC-25 K79).

- **AC-067a:** Given saldo awal April Rp 1.000 juta; uang pembeli unit Rp 800 juta, pengembalian Rp 50 juta, pembayaran vendor dan kontraktor Rp 450 juta, biaya operasional Rp 120 juta, setoran pajak Rp 30 juta, beli aset tetap Rp 60 juta, dan dana dari PT lain Rp 100 juta, when Arus Kas April dijalankan, then Operasi Rp 150 juta, Investasi −Rp 60 juta, Pendanaan Rp 100 juta, dan saldo akhir Rp 1.190 juta, sama dengan Neraca.
- **AC-067b:** Given tagihan kontraktor Rp 100 juta dipotong PPh Rp 3 juta dan ditransfer Rp 97 juta pada April, lalu PPh-nya disetor pada Mei, when Arus Kas dijalankan, then April menampilkan pembayaran vendor Rp 97 juta dan Mei menampilkan pajak Rp 3 juta.
- **AC-067c:** Given kas kecil diisi Rp 5 juta dari rekening PT yang sama, when Arus Kas PT dijalankan, then pemindahan itu tidak tampil dan saldo akhirnya tetap benar.
- **AC-067d:** Given rekening project A membayar tagihan project B sebesar Rp 40 juta di PT yang sama, when Arus Kas dijalankan, then di tingkat PT hanya tampil pembayaran vendor Rp 40 juta; di project A tampil pemindahan antar-project −Rp 40 juta; dan di project B tampil pemindahan Rp 40 juta serta pembayaran vendor −Rp 40 juta.
- **AC-067e:** Given satu faktur berisi laptop aset tetap Rp 60 juta dan semen Rp 40 juta dibayar lunas, when Arus Kas dijalankan, then Rp 60 juta tampil di Investasi dan Rp 40 juta di Operasi.
- **AC-067f:** Given penerimaan Rp 10 juta dari pembeli dibatalkan di bulan yang sama, when Arus Kas dijalankan, then baris "Diterima dari pembeli dan pelanggan" berkurang Rp 10 juta dan baris "Dikembalikan" tidak berubah.
- **AC-067g:** Given satu akun lawan belum punya baris arus kas, when Arus Kas dijalankan, then uangnya masuk baris "Belum dikelompokkan", muncul ACC-WARN-004, dan laporan tetap tampil.
- **AC-067h:** Given saldo bank awal Rp 1.000 juta dimuat per 31 Maret 2027, when Arus Kas Maret dan April dijalankan, then nilai itu tampil sebagai saldo awal dan tidak dihitung sebagai uang masuk.
- **AC-067i:** Given PT A meminjamkan Rp 100 juta ke PT B, when Arus Kas kedua PT dijalankan, then di PT A tampil −Rp 100 juta di Investasi, dan di PT B tampil Rp 100 juta di Pendanaan (DOC-25 K84).

### US-030 — Drill-down laporan ke sumber (FR-030, P0)
**Sebagai** auditor/finance user, **saya ingin** drill-down dari laporan ke voucher dan source document, **agar** setiap angka dapat dibuktikan.

- **AC-030a:** Given nilai agregat dipilih, when drill-down dilakukan, then filter Company/periode dan akses tetap dipertahankan pada setiap tingkat.
- **AC-030b:** Given tidak ada akses terhadap dokumen sumber, when drill-down melewati batas izin, then detail sensitif disembunyikan atau akses ditolak.

### US-031 — Menganalisis kinerja per dimensi (FR-031, P1)
**Sebagai** finance manager, **saya ingin** mengelompokkan/memfilter laporan berdasarkan Cost Center dan Accounting Dimensions, **agar** kinerja dapat dibandingkan.

- **AC-031a:** Given nilai dimensi dipilih, when laporan dijalankan, then hanya transaksi yang cocok disertakan.
- **AC-031b:** Given seluruh nilai dimensi dipilih, when total dibandingkan ke laporan tanpa filter, then total sama sesuai definisi laporan.

### US-032 — Mengekspor laporan dengan scope yang sama (FR-032, P0)
**Sebagai** finance user, **saya ingin** mengekspor laporan sesuai filter dan hak akses, **agar** hasil dapat dibagikan secara terkendali.

- **AC-032a:** Given laporan dengan filter tertentu diekspor, when file dibuka, then filter, tanggal, angka, dan total sesuai hasil laporan.
- **AC-032b:** Given pengguna tidak berwenang terhadap suatu Company, when export dibuat, then data Company tersebut tidak ada pada file.
- **AC-032c:** Given laporan umur piutang PT A1 per 30 April (RPT-OPS-09) tampil di layar, when diekspor ke XLSX, then file terbentuk dan totalnya sama dengan layar.

## F. Integrasi ERP

### US-033 — Mengirim transaksi sumber melalui kontrak tervalidasi (FR-033, P0)
**Sebagai** pemilik modul ERP, **saya ingin** mengirim dokumen sumber dengan tenant, Company, source reference, schema version, dan idempotency key, **agar** transaksi diproses secara terkontrol.

- **AC-033a:** Given identitas dan skema valid, when pesan diterima, then sistem memberi correlation ID dan status penerimaan.
- **AC-033b:** Given tenant/source/Company tidak valid, when pesan diproses, then sistem menolak/karantina pesan tanpa GL entry.

### US-034 — Memeriksa status transaksi accounting (FR-034, P0)
**Sebagai** pemilik modul operasional ERP, **saya ingin** menerima status dan error yang dapat ditindaklanjuti, **agar** proses bisnis sumber mengetahui hasil accounting.

- **AC-034a:** Given pesan diproses, when status diperiksa, then status yang tersedia membedakan accepted, validation failed, pending approval, posted, rejected, atau technical failure.
- **AC-034b:** Given terjadi kegagalan, when respons dikirim, then tersedia correlation ID dan kode error aman; tidak ada klaim sukses jika belum posted.

### US-035 — Retry integrasi dengan aman (FR-035, P1)
**Sebagai** pemilik modul operasional ERP, **saya ingin** mencoba ulang pesan gagal dengan source identity yang sama, **agar** gangguan sementara dapat dipulihkan tanpa duplikasi.

- **AC-035a:** Given kegagalan sementara dan retry diizinkan, when pesan dikirim ulang, then sistem memproses atau mengembalikan status existing tanpa duplikasi.
- **AC-035b:** Given pesan gagal permanen karena validasi bisnis, when retry identik diulang, then sistem mengembalikan error yang sama sampai input diperbaiki.

### US-036 — Merekonsiliasi transaksi sumber dan GL (FR-036, P1)
**Sebagai** operator integrasi/finance, **saya ingin** mencocokkan setiap source reference dengan hasil accounting, **agar** transaksi hilang atau tertunda dapat ditemukan.

- **AC-036a:** Given batch sumber telah diproses, when rekonsiliasi dijalankan, then tiap item memiliki status posted, pending, rejected, atau failed beserta reference.
- **AC-036b:** Given item tidak mempunyai hasil accounting, when pengecualian dilaporkan, then item ditampilkan dengan correlation ID dan langkah tindak lanjut.

## G. Struktur organisasi berjenjang, rekening bank, dan rekonsiliasi

### US-040 — Mengelola struktur Organisasi, BU, dan Project (FR-040, P0)
**Sebagai** administrator grup, **saya ingin** mengelola hierarki Organisasi → Bisnis Unit → Project (→ sub-project) dengan tanggal efektif, **agar** laporan mengikuti struktur manajemen yang berlaku. Pengelompokan setara Sub BU dicatat di nama project, mis. "Sub BU 2.1 - Project C1" (D-ORG-16).

- **AC-040a:** Given project baru "Sub BU 2.1 - Project C1", when dibuat di bawah BU 2, then project tampil di struktur dan dapat dipakai untuk penugasan PT.
- **AC-040b:** Given project dipindah ke BU lain per tanggal tertentu, when laporan periode sebelum tanggal itu dijalankan, then laporan memakai struktur lama.

### US-041 — Menugaskan PT ke project (FR-041, P0)
**Sebagai** administrator grup, **saya ingin** memilih PT mana saja yang terlibat di sebuah project, termasuk PT yang sudah ikut project lain di BU berbeda, **agar** transaksi PT dapat ditandai ke project yang benar.

- **AC-041a:** Given PT C1b ditugaskan ke Project C1 dan Project E2, when jurnal PT C1b dibuat, then hanya kedua project itu yang dapat dipilih.
- **AC-041b:** Given penugasan berakhir, when PT memposting ke project itu setelah tanggal akhir, then sistem menolak (ACC-VAL-033).

### US-042 — Menandai setiap baris jurnal dengan project (FR-042, P0)
**Sebagai** accountant, **saya ingin** setiap baris jurnal wajib bertanda project dan voucher seimbang per project, **agar** Neraca dan Laba Rugi per project selalu dapat disusun.

- **AC-042a:** Given baris akun Neraca tanpa project, when voucher disubmit, then ditolak (ACC-VAL-010).
- **AC-042b:** Given voucher dua project yang tidak seimbang per project, when disubmit, then ditolak (ACC-VAL-034) dengan petunjuk memakai akun Rekening antar-project.

### US-043 — Melihat laporan per tingkat organisasi (FR-043, P0)
**Sebagai** Treasury / Finance Grup, **saya ingin** melihat Neraca, Laba Rugi, Arus Kas, Neraca Saldo, dan Buku Besar per Organisasi, BU, Project (termasuk sub-project), PT, dan porsi PT di satu project, **agar** kinerja setiap tingkat dapat dianalisis.

- **AC-043a:** Given laporan sebuah BU, when dibandingkan dengan jumlah laporan project di bawahnya, then totalnya sama.
- **AC-043b:** Given laporan node mana pun, when Neraca dijalankan, then Neraca seimbang dan setiap angka dapat di-drill sampai jurnal.
- **AC-043c:** Given laporan Project ke atas, when ditampilkan atau diekspor, then diberi label "Laporan manajemen, belum dieliminasi antar-PT".

### US-044 — Membatasi akses laporan ke tingkat sendiri dan di bawahnya (FR-044, P0)
**Sebagai** Kepala Bisnis Unit, **saya ingin** hanya melihat BU saya dan seluruh turunannya, **agar** data tingkat lain tetap terlindungi.

- **AC-044a:** Given pengguna scope BU 2, when meminta laporan BU 3 atau Organisasi lewat UI, API, atau ekspor, then akses ditolak.
- **AC-044b:** Given PT di BU 2 juga ikut project di BU 3, when Kepala BU 2 membuka PT tersebut, then porsi project BU 3 tidak dihitung dan mutasi rekening korannya disamarkan.

### US-045 — Mengelola rekening bank PT dan project pemakainya (FR-045, P0)
**Sebagai** Finance Admin, **saya ingin** mendaftarkan rekening bank setiap PT beserta project yang boleh memakainya, **agar** setiap mutasi bank tercatat ke project yang sah.

- **AC-045a:** Given baris jurnal akun bank tanpa rekening, when disubmit, then ditolak (ACC-VAL-035).
- **AC-045b:** Given project tidak terdaftar di rekening, when dipakai pada baris bank, then ditolak (ACC-VAL-035).

### US-046 — Mengimpor dan mencocokkan rekening koran (FR-046, P0)
**Sebagai** Treasury Grup, **saya ingin** mengimpor rekening koran dan mencocokkannya ke jurnal bank, **agar** setiap mutasi bank memiliki pasangan di buku.

- **AC-046a:** Given rekening koran CSV diimpor, when pencocokan otomatis dijalankan, then baris dengan nominal, tanggal, dan referensi yang cocok berstatus MATCHED.
- **AC-046b:** Given baris rekening koran belum punya jurnal, when Treasury Grup membuat jurnal darinya, then project wajib dipilih dan posting mengikuti mode CFG-P01.
- **AC-046c:** Given CFG-P02 = Tidak, when pembuat draft mencoba memposting jurnal yang sama, then ditolak (ACC-VAL-013, SOD-08).
- **AC-046d:** Given saldo terakhir Rp 512.985.000 dan file berisi satu baris lama Rp 1.500.000 serta dua baris baru (keluar Rp 5.500.000, masuk Rp 8.800.000), when diimpor, then satu baris dilewati, dua dimuat, dan saldo menjadi Rp 516.285.000.
- **AC-046e:** Given file yang sudah dimuat disimpan ulang dengan nama lain, when diimpor ke rekening yang sama, then ditolak (ACC-VAL-045).
- **AC-046f:** Given satu baris bertanggal dan bernominal sama dengan baris lama tetapi keterangannya beda, when diimpor, then sistem meminta pilihan Sama atau Transaksi lain sebelum dapat disimpan.
- **AC-046g:** Given dua setoran Rp 500.000 yang kembar di hari yang sama dalam satu file, when diimpor, then keduanya masuk.
- **AC-046h:** Given data terakhir 2 Mei dan file baru mulai 10 Mei dengan saldo awal yang berbeda, when diimpor, then muncul ACC-WARN-003, file dapat dimuat, dan tanda tangan rekonsiliasi ditolak sampai celahnya terisi.
- **AC-046i:** Given file dimuat ke rekening yang salah dan belum ada barisnya yang dicocokkan, when dibatalkan dengan alasan, then semua barisnya tidak dihitung lagi dan file dapat dimuat ke rekening yang benar.
- **AC-046j:** Given satu transfer masuk Rp 10.000.000 dan dua Payment Entry Rp 5.000.000 untuk unit A dan unit B, when Treasury Grup memilih ketiganya lalu mencocokkan, then semuanya berstatus MATCHED dalam satu kelompok.
- **AC-046k:** Given satu transfer Rp 10.000.000 dan jurnal berjumlah Rp 9.900.000, when dicocokkan, then ditolak dan selisih Rp 100.000 ditampilkan (ACC-VAL-047).
- **AC-046l:** Given satu jurnal sudah berada di kelompok yang aktif, when dipilih lagi untuk mutasi lain, then ditolak sampai kelompok pertama dibatalkan (ACC-VAL-047).
- **AC-046m (bersyarat, DOC-25 K92):** Given 300 baris file bulanan yang keterangannya beda, tetapi tanggal dan nominalnya cocok satu lawan satu dengan baris lama, when **Anggap sama semua** dipilih, then ke-300 baris dilewati dan tercatat di audit trail; given dua baris lama bertemu tiga baris file yang tanggal dan nominalnya sama, then ketiganya tetap dijawab satu per satu. Dibuat hanya bila contoh file bank membuktikan perlu.

### US-047 — Menandatangani rekonsiliasi bank (FR-047, P0)
**Sebagai** Treasury Grup, **saya ingin** menandatangani rekonsiliasi per rekening per periode, **agar** saldo buku dan rekening koran terbukti cocok.

- **AC-047a:** Given masih ada baris UNMATCHED atau tanpa project, when tanda tangan diminta, then ditolak (ACC-VAL-038).
- **AC-047b:** Given CFG-P03 = Tidak, when penyiap rekonsiliasi mencoba menandatangani, then ditolak (ACC-VAL-013, SOD-09).
- **AC-047c:** Given rekonsiliasi ditandatangani, when laporan dibuka, then saldo buku + item rekonsiliasi = saldo rekening koran, dengan rincian per project.

### US-048 — Menandai transaksi antar-PT (FR-048, P1)
**Sebagai** accountant, **saya ingin** mengisi PT lawan pada transaksi antar-perusahaan, **agar** eliminasi di fase berikutnya tidak perlu memperbaiki data lama.

- **AC-048a:** Given CFG-P06 = Ya dan baris ke akun antar-perusahaan tanpa PT lawan, when disubmit, then ditolak (ACC-VAL-036).
- **AC-048b:** Given PT lawan sama dengan PT pencatat, when disubmit, then ditolak (ACC-VAL-036).

### US-049 — Menginisiasi PT baru dari template grup (FR-049, P0)
**Sebagai** administrator grup, **saya ingin** menyiapkan PT baru dari template grup saat project dimulai, **agar** PT siap bertransaksi tanpa mengulang setup awal.

- **AC-049a:** Given template grup tersedia, when PT baru diinisiasi, then COA grup, kebijakan, tipe voucher, series, aturan approval, dan checklist tersalin.
- **AC-049b:** Given PT baru selesai diinisiasi, when rekening bank didaftarkan dan PT ditugaskan ke project, then PT dapat langsung memposting jurnal project tersebut.

### US-050 — Memindahkan dana antar-project dalam satu rekening (FR-050, P0)
**Sebagai** Treasury Grup, **saya ingin** memindahkan saldo dari satu project ke project lain di rekening yang sama, **agar** dana dapat dipakai tanpa transfer bank.

- **AC-050a:** Given pemindahan dari project A ke B diposting, when saldo rekening per project dilihat, then saldo A berkurang dan B bertambah sebesar nominal yang sama.
- **AC-050b:** Given pemindahan tersebut, when Neraca PT dijalankan, then akun Rekening antar-project bernilai nol di tingkat PT dan baris tidak muncul sebagai item rekonsiliasi.

### US-051 — Mendapat peringatan saat saldo project menipis (FR-051, P1)
**Sebagai** Treasury Grup, **saya ingin** diperingatkan saat saldo satu project di rekening bersama mendekati negatif, **agar** project tidak diam-diam memakai dana project lain.

- **AC-051a:** Given saldo project turun di bawah CFG-P04, when posting dilakukan, then muncul ACC-WARN-001 dan peringatan tampil di Ringkasan dan daftar rekening.
- **AC-051b:** Given saldo menjadi negatif dan CFG-P05 = Tidak, when posting, then posting berhasil dengan ACC-WARN-002.
- **AC-051c:** Given saldo menjadi negatif dan CFG-P05 = Ya, when posting, then ditolak (ACC-VAL-037).

### US-052 — Mengatur parameter grup (FR-052, P0)
**Sebagai** administrator grup, **saya ingin** mengatur parameter CFG-P01–P07 di tingkat Organisasi, **agar** pemisahan tugas dan peringatan sesuai praktik organisasi, baik dikerjakan orang yang sama maupun berbeda.

- **AC-052a:** Given parameter diubah, when transaksi berikutnya diproses, then nilai baru berlaku.
- **AC-052b:** Given parameter diubah, when audit trail dibuka, then nilai sebelum dan sesudah, pelaku, dan waktu tercatat.
- **AC-052c:** Given pengguna di luar scope Organisasi, when mencoba mengubah parameter, then ditolak (ACC-VAL-014).
- **AC-052d:** Given Finance Administrator mengajukan CFG-P02 = Ya dengan alasan, when Finance Controller belum menyetujui, then pembuat jurnal rekening koran tetap tidak dapat memposting jurnalnya (ACC-VAL-013), dan pengaju tidak dapat menyetujui pengajuannya sendiri (SOD-16, DOC-25 K93).
- **AC-052e:** Given batas selisih pelunasan (CFG-B13) satu PT diajukan dari kosong menjadi nilai tertentu, when belum disetujui, then setiap penghapusan selisih di PT itu tetap memerlukan persetujuan (DOC-25 K93).

### US-053 — Memantau grup lewat Dashboard Konsol Grup (FR-053, P0)
**Sebagai** pemangku kebijakan Accounting (Treasury / Finance Grup, Kepala BU, Finance Project (termasuk pengawas beberapa project), Finance PT), **saya ingin** satu dashboard berisi pohon organisasi, KPI, laporan keuangan per tingkat, rekonsiliasi bank, dan Buku Besar sesuai scope saya, **agar** kondisi keuangan setiap tingkat dapat dipantau dan ditelusuri sampai rekening koran.

- **AC-053a:** Given pengguna scope BU 2, when membuka SCR-35, then pohon dimulai dari BU 2, node di atasnya tampil terkunci, dan total setiap kolom anak sama dengan total node.
- **AC-053b:** Given pengguna selain Treasury Grup, when membuka tab rekonsiliasi, then tombol impor, cocokkan, buat jurnal, ajukan, dan tanda tangan tidak tersedia, dan pemanggilan langsung lewat API ditolak (ACC-VAL-014).
- **AC-053c:** Given node Project, BU, atau Organisasi dipilih, when laporan ditampilkan atau diekspor, then tampil label "Laporan manajemen, belum dieliminasi antar-PT".
- **AC-053d:** Given PT yang ikut beberapa project dan toggle PT multi-project aktif, when node PT dipilih, then laporan menampilkan PT utuh dengan kolom per project dalam scope pengguna; porsi di luar scope tidak dihitung.
- **AC-053e:** Given mutasi rekening bersama milik project di luar scope, when ditampilkan, then mutasi disamarkan.

### US-054 — Membaca KPI dan periode dengan benar (FR-054, P0)
**Sebagai** Treasury / Finance Grup, **saya ingin** KPI dan laporan mengikuti aturan periode yang benar beserta pembanding, **agar** angka dashboard dapat dipercaya untuk keputusan.

- **AC-054a:** Given periode YTD Januari–November, when Neraca dijalankan, then nilainya sama dengan Neraca per 30 November (saldo per tanggal), bukan penjumlahan Neraca bulanan.
- **AC-054b:** Given periode November, when KPI Pendapatan ditampilkan, then KPI menampilkan nilai November dan selisih terhadap Oktober (periode sebelumnya dengan panjang sama).
- **AC-054c:** Given dashboard dibuka, when header dilihat, then tampil waktu data ("Data per ...") dan jumlah PT dalam node yang sudah tutup buku untuk periode itu.
- **AC-054d:** Given Neraca node mana pun, when dihitung, then indikator "Seimbang" berasal dari data jurnal; tidak ada akun penyeimbang yang dihitung dari selisih aset dan kewajiban.

### US-055 — Mencocokkan rekening koran secara otomatis dan aman (FR-055, P1)
**Sebagai** Treasury Grup, **saya ingin** pencocokan otomatis hanya untuk pasangan yang benar-benar cocok, **agar** rekonsiliasi tidak menyembunyikan selisih.

- **AC-055a:** Given mutasi dan jurnal bank dengan nominal sama, rekening sama, dan selisih tanggal ≤ 3 hari, when pencocokan otomatis dijalankan, then keduanya berstatus MATCHED.
- **AC-055b:** Given mutasi dengan nominal berbeda dari kandidat jurnal, when pencocokan otomatis dijalankan, then mutasi tetap UNMATCHED dan selisihnya ditampilkan sebagai usulan untuk ditindaklanjuti.
- **AC-055c:** Given satu jurnal dibayar dengan beberapa mutasi (atau sebaliknya) dengan total sama, when Treasury Grup mengonfirmasi usulan 1:N atau N:1, then semua baris terkait berstatus MATCHED.
- **AC-055d:** Given pengguna selain Treasury Grup, when menjalankan pencocokan, then ditolak (ACC-VAL-014).

### US-056 — Mencatat transaksi antar-PT sebagai pasangan otomatis (FR-056, P0)
**Sebagai** accountant grup, **saya ingin** transaksi yang melibatkan dua PT otomatis tercatat di buku kedua PT, **agar** buku setiap PT tetap seimbang dan sah untuk pajak.

- **AC-056a:** Given transfer kas Rp 40 jt dari PT A1 (Project A1) ke PT B1a (Project B1), when voucher di PT A1 diposting, then terbentuk dua voucher bertaut: PT A1 Dr Piutang antar-PT (PT B1a) / Cr Bank PT A1, dan PT B1a Dr Bank PT B1a / Cr Utang antar-PT (PT A1), masing-masing Rp 40 jt.
- **AC-056b:** Given satu voucher memuat akun bank atau rekening milik PT lain, when disubmit, then ditolak (ACC-VAL-039) dan pengguna diarahkan memakai baris antar-PT.
- **AC-056c:** Given baris ke akun antar-PT tanpa PT lawan, when disubmit, then ditolak (ACC-VAL-036).
- **AC-056d:** Given salah satu voucher pasangan direversal, when reversal diposting, then voucher pasangannya ikut direversal dan tautan tetap tercatat.
- **AC-056e (D-ORG-18):** Given voucher PT A1 sudah disetujui sesuai aturan approval PT A1, when diposting, then voucher pasangan PT B1a langsung berstatus Posted tanpa approval di PT B1a, tampil di Buku Besar dan daftar voucher PT B1a dengan tautan ke voucher asal, dan pengguna PT B1a tidak dapat membatalkannya sendiri tanpa membatalkan pasangannya.

### US-057 — Menjelajah COA tunggal grup per Project dan PT (FR-057, P1)
**Sebagai** controller, **saya ingin** melihat COA grup dalam tampilan tree atau tabel dan memecah saldo satu akun per Project × PT, **agar** saya bisa menelusuri asal saldo tanpa membuka laporan satu per satu.

- **AC-057a:** Given filter node dan periode yang sama, when saldo akun di penjelajah dibandingkan dengan Neraca atau Laba Rugi, then nilainya sama.
- **AC-057b:** Given akun grup dipilih, when slicer ditampilkan, then rinciannya adalah jumlah akun posting di bawahnya per Project × PT.
- **AC-057c:** Given pengguna dengan scope Project "Sub BU 3.1 - Project E1" dan "Sub BU 3.2 - Project E2", when membuka penjelajah, then hanya saldo kedua project itu (termasuk sub-project-nya) yang terhitung.
- **AC-057d (D-ORG-17):** Given filter PT C1a dan project "Sub BU 2.1 - Project C1", when saldo akun 1150 ditampilkan, then nilainya = jumlah GL PT C1a bertanda project C1; given filter BU 2 tanpa PT, then nilainya = jumlah semua PT dan project di bawah BU 2; given kombinasi PT + BU, then hanya porsi PT tersebut di project BU itu yang terhitung.
- **AC-057e (D-ORG-17):** Given voucher dibuat di PT C1a, when disimpan, then nilai dimensi PT terisi otomatis dari header (Company) dan tidak dapat diubah pengguna; laporan standar (Neraca, Laba Rugi, Neraca Saldo, Buku Besar) menerima filter PT, project, dan BU yang sama.

### US-058 — Memakai template jurnal (FR-058, P1)
**Sebagai** accountant grup, **saya ingin** memakai template jurnal untuk transaksi berulang seperti alokasi biaya bersama, **agar** pencatatan cepat dan konsisten.

- **AC-058a:** Given template alokasi Project E2 60/40 dan nominal Rp 50 jt dibayar dari Bank PT C3a, when diterapkan dan diposting, then PT C3a mencatat Dr Beban Rp 30 jt + Dr Piutang antar-PT (PT C3b) Rp 20 jt / Cr Bank Rp 50 jt, dan PT C3b mencatat Dr Beban Rp 20 jt / Cr Utang antar-PT (PT C3a) Rp 20 jt.
- **AC-058b:** Given template diterapkan, when voucher belum seimbang total atau per project, then panel validasi menampilkan ACC-VAL-006 atau ACC-VAL-034 sebelum posting.
- **AC-058c:** Given template diubah, when audit trail dibuka, then perubahan tercatat dan voucher lama tidak berubah.

### US-059 — Memposting alur AR/AP dengan dimensi yang diwariskan (FR-059, P0)
**Sebagai** staf penagihan atau pembelian, **saya ingin** faktur dan pembayaran otomatis menjadi jurnal lengkap dengan PT dan project dari dokumen, **agar** tim Accounting tidak perlu mengisi ulang dimensi.

- **AC-059a:** Given Sales Invoice PT A1 untuk Project A1 dengan DPP Rp 25 jt dan PPN sesuai parameter, when diposting, then Dr Piutang usaha (DPP + PPN) / Cr Pendapatan (DPP) + Cr Utang pajak PPN keluaran, semua baris bertanda PT A1 dan Project A1.
- **AC-059b:** Given Payment Entry pelunasan faktur tersebut, when diposting, then Dr Bank PT A1 / Cr Piutang usaha dan saldo piutang faktur menjadi nol.
- **AC-059c:** Given Payment Entry diposting, when tab rekonsiliasi dibuka, then baris bank berstatus "dalam perjalanan" sampai Treasury Grup mencocokkan mutasi rekening koran (tidak otomatis "Reconciled").
- **AC-059d:** Given Purchase Invoice PT C3a untuk Project E2, when diposting, then Dr Beban pokok (DPP) + Dr PPN masukan / Cr Utang usaha.
- **AC-059e:** Given project dokumen tidak ditugaskan ke PT dokumen, when diposting, then ditolak (ACC-VAL-033).
- **AC-059f (D-OPS-06/07):** Given Purchase Receipt PT A1 barang stok Rp 3 jt untuk "Project A1 (GYM)", when disubmit modul Purchase/Stok, then D 1150 / K 2150; when Purchase Invoice (milik Accounting) atas PR itu diverifikasi dan diposting, then D 2150 Rp 3 jt + D PPN masukan / K Utang usaha dan saldo 2150 untuk PR tersebut menjadi nol.

## H. Kriteria lintas-story

- **AC-X01 — Tenant boundary:** semua test case di atas harus diuji positif/negatif pada tenant scope; tidak cukup hanya menyembunyikan data di UI. Dengan model database per tenant (BR-016), pengujian mencakup minimal dua database tenant, request/job tanpa konteks tenant atau dengan tenant tidak aktif (harus ditolak), kredensial tenant A yang mencoba masuk ke database tenant B (harus gagal), dan penggunaan ulang koneksi pool antar-tenant.
- **AC-X02 — Audit:** perubahan konfigurasi dan tindakan finansial kritis mencatat actor/service, waktu, objek, hasil, alasan bila diwajibkan, dan correlation ID.
- **AC-X03 — Atomicity:** validasi atau posting gagal tidak boleh meninggalkan GL entry/saldo parsial.
- **AC-X04 — Historical integrity:** perubahan master tidak menghapus atau mengubah referensi historis tanpa proses migrasi terotorisasi.
- **AC-X05 — Observability:** error integrasi/posting dapat dicari melalui correlation ID tanpa membocorkan secret atau data tenant lain.
- **AC-X06 — Scope organisasi:** semua laporan, drill-down, ekspor, dan tampilan rekening koran diuji dengan minimal tiga scope (Organisasi, BU, Project) dan satu PT yang ikut project lintas BU. Data di luar scope tidak boleh terhitung maupun terlihat (NFR-017).
- **AC-X07 — Dokumen operasional (§I):** setiap dokumen bernilai diuji bahwa buku stok, STOCK_BALANCE, status dokumen, voucher GL, dan audit di-commit dalam satu transaksi (BR-OPS-011, NFR-OPS-02); submit ulang dengan `idempotency_key` sama tidak menggandakan SLE atau voucher (NFR-OPS-03); voucher dari DN, PR, SI, PI, Stock Entry, dan Stock Reconciliation diposting otomatis tanpa approval voucher FD-09, sedangkan Payment Entry tetap mengikuti approval tipe voucher (BR-OPS-012); setiap baris GL membawa PT dan project dari header (D-OPS-08).

## I. Modul operasional (Sales, Purchase, Gudang/Stok, Inventory)

Sumber FR dan kriteria rinci: DOC-18 §6. Contoh memakai PT C1a di "Sub BU 2.1 - Project C1" dengan gudang `C1A-UTAMA`, serta PT A1 di "Project A1 (GYM)". Kunci saldo dan valuasi stok = item + gudang + project (BR-OPS-004, Ditetapkan 7 Des 2026). Prioritas mengikuti DOC-18.

### I.1 Ringkasan cerita

| Seri | P0 | P1 | P2 (tanpa AC, hanya dicatat) |
|---|---|---|---|
| MD | US-MD-001–007, 010–014 | US-MD-008–009 | — |
| SL (setelah go-live kecuali 009 dan 011, DOC-25 K35) | US-SL-002–004, 007–009, 011–013 | US-SL-001, 005, 006, 010, 014 | US-SL-015 Penjualan antar-PT dengan margin (FR-SL-015; menunggu bila opsi jual-beli dipilih, default OQ-OPS-04 = harga pokok) |
| PU (US-PU-022–029 setelah go-live, DOC-25 K66) | US-PU-001–006, 008–014, 016–028, 031–034 | US-PU-007, 015, 029, 030 | — |
| ST | US-ST-001–006, 009, 011, 016 | US-ST-007, 010, 012–014 | US-ST-008 Transfer dua langkah via gudang transit (FR-ST-008); US-ST-015 Nomor seri (FR-ST-015) |
| IN | US-IN-001, 003–006, 008, 009, 012 | US-IN-002, 007, 010, 011 | — |
| PROP (penjualan unit properti, DOC-25 K54) | US-PROP-01–10 | — | — |
| WF (alur persetujuan semua dokumen, DOC-25 K73) | US-WF-01–06 | — | — |

Jumlah: 104 cerita dengan AC (84 P0, 20 P1) + 3 cerita P2 tanpa AC.

### I.2 Master data dan impor (US-MD)

#### US-MD-001 — Mengelola master dengan hak akses dan audit (FR-MD-001, P0)
**Sebagai** pengelola master barang, **saya ingin** mengelola master sesuai katalog DOC-19 dengan hak akses per role, **agar** perubahan master terkendali dan dapat ditelusuri.

- **AC-MD-001a:** Given `ITEM_MANAGER` mengubah nama Item `MNM-0001`, when disimpan, then AUDIT_EVENT mencatat pelaku, waktu, nama lama, dan nama baru.
- **AC-MD-001b:** Given `SALES_USER` tanpa hak master barang, when mencoba mengubah Item lewat UI atau API, then ditolak (ACC-VAL-014).

#### US-MD-002 — Menonaktifkan master yang sudah dipakai (FR-MD-002, P0)
**Sebagai** pengelola master, **saya ingin** master yang sudah dipakai hanya dapat dinonaktifkan dan field kuncinya terkunci, **agar** riwayat transaksi dan laporan tetap utuh (D-OPS-10).

- **AC-MD-002a:** Given Item `MNM-0001` sudah punya STOCK_LEDGER_ENTRY, when `stock_uom` diubah, then ditolak (OPS-VAL-003).
- **AC-MD-002b:** Given Item yang sama, when dihapus, then ditolak (OPS-VAL-002); when dinonaktifkan, then Item tidak dapat dipilih di dokumen baru tetapi tetap tampil di dokumen lama.

#### US-MD-003 — Mendapat default akun dan gudang otomatis (FR-MD-003, P0)
**Sebagai** staf transaksi, **saya ingin** akun, gudang, syarat bayar, dan price list terisi otomatis secara bertingkat, **agar** saya tidak memilih akun secara manual.

- **AC-MD-003a:** Given `MNM-0001` tanpa Item Default untuk PT C1a dan Item Group "Minuman" berakun pendapatan 4130 untuk PT C1a, when Sales Invoice PT C1a dibuat, then akun pendapatan baris = 4130.
- **AC-MD-003b:** Given pelanggan tanpa Payment Terms tetapi Customer Group-nya punya, when SO dibuat, then syarat bayar diambil dari Customer Group.

#### US-MD-004 — Membatasi master ke PT tertentu (FR-MD-004, P0)
**Sebagai** pengelola master, **saya ingin** membatasi Item, pihak, atau Price List ke PT tertentu, **agar** master khusus satu PT tidak dipakai PT lain.

- **AC-MD-004a:** Given Customer `CUST-00045` hanya diizinkan untuk PT A1, when SO PT C1a memilihnya, then ditolak (OPS-VAL-014).
- **AC-MD-004b:** Given master tanpa pembatasan PT, when dipakai PT mana pun dalam tenant, then diterima.

#### US-MD-005 — Mengimpor master dengan mode uji (FR-MD-005, P0)
**Sebagai** data migration lead, **saya ingin** mengimpor master lewat template CSV dengan mode uji, **agar** kesalahan ditemukan sebelum data tersimpan.

- **AC-MD-005a:** Given berkas 500 Item dengan 3 baris UOM tidak dikenal, when mode uji dijalankan, then laporan menampilkan 3 error dengan nomor baris dan tidak ada data tersimpan.
- **AC-MD-005b:** Given berkas valid, when impor dijalankan, then semua baris tersimpan dalam satu transaksi dan AUDIT_EVENT mencatat berkas, pelaku, dan jumlah baris; bila satu baris gagal saat simpan, then tidak ada baris yang tersimpan.
- **AC-MD-005c:** Given file 500 Item sudah disimpan, when file yang sama disimpan ulang dengan nama lain lalu diimpor lagi, then mode uji tetap dapat dijalankan tetapi Simpan ditolak (OPS-VAL-068).

#### US-MD-006 — Memuat saldo awal stok (FR-MD-006, P0)
**Sebagai** Stock Manager, **saya ingin** memuat saldo awal stok per gudang sebagai Stock Reconciliation Opening, **agar** buku stok dan GL persediaan dimulai dari angka yang sama.

- **AC-MD-006a:** Given 120 baris saldo gudang `C1A-UTAMA` bernilai total Rp 45.000.000, when disetujui, then STOCK_BALANCE dan GL 1150 PT C1a project C1 masing-masing Rp 45.000.000 dengan jurnal D 1150 / K 3900 Saldo awal sementara.
- **AC-MD-006b:** Given impor saldo awal GL (FD-13) berisi akun 1150, when divalidasi, then baris itu ditolak (BR-OPS-028).

#### US-MD-007 — Memigrasi master dan saldo dari GFC (FR-MD-007, P0)
**Sebagai** data migration lead, **saya ingin** memetakan `products`, `supplier`, dan saldo persediaan GFC ke master grup, **agar** unit GFC dapat beralih tanpa input ulang.

> Saldo persediaan GFC dipindah setelah ringkasan kasir harian gym siap, tidak otomatis saat go-live (DOC-25 K43).

- **AC-MD-007a:** Given produk GFC berjenis "pinjaman", when dimigrasi, then menjadi Item STOCK dengan saldo di gudang barang pinjaman PT A1 (mis. `A1-PINJAMAN`).
- **AC-MD-007b:** Given dua pemasok GFC dengan NPWP sama, when pemetaan dijalankan, then laporan duplikasi menandai keduanya untuk diputuskan sebelum impor.

#### US-MD-008 — Mendapat harga sesuai aturan harga (FR-MD-008, P1)
**Sebagai** staf penjualan, **saya ingin** harga terisi otomatis dari Pricing Rule, Item Price, dan price list sesuai urutan prioritas, **agar** harga konsisten.

- **AC-MD-008a:** Given Item Price `JUAL-UMUM` Rp 5.000/BTL dan Pricing Rule diskon 10% untuk Customer Group "Member", when SO pelanggan Member 1 DUS (24 BTL), then harga 24 × Rp 4.500 = Rp 108.000.
- **AC-MD-008b:** Given Item Price dengan tanggal berlaku sudah lewat, when dokumen dibuat, then harga itu tidak dipakai dan sistem jatuh ke tingkat berikutnya.

#### US-MD-009 — Membuat pihak baru sebagai draft (FR-MD-009, P1)
**Sebagai** staf penjualan atau pembelian, **saya ingin** membuat Customer/Supplier baru sebagai draft, **agar** transaksi tidak tertahan sambil menunggu pengelola master.

- **AC-MD-009a:** Given `SALES_USER` membuat pelanggan baru, when belum disetujui `SALES_MASTER_MANAGER`, then pelanggan tidak dapat dipakai di SO yang di-submit.
- **AC-MD-009b:** Given pelanggan draft disetujui, when SO di-submit, then pelanggan diterima dan persetujuan tercatat.

#### US-MD-010 — Memuat biaya awal unit yang sedang dibangun (FR-MD-010, P0)
**Sebagai** staf Accounting, **saya ingin** memuat biaya yang sudah masuk ke setiap unit saat cut-over, **agar** biaya unit yang setengah jadi tidak mulai dari nol.

- **AC-MD-010a:** Given unit A1 dengan bahan Rp 60.000.000 dan pekerjaan kontraktor Rp 40.000.000, when daftar disetujui, then biaya unit A1 terbaca Rp 100.000.000 dan tidak ada voucher baru.
- **AC-MD-010b:** Given total daftar berbeda dari saldo awal 146x project, when diajukan tanpa alasan, then sistem meminta alasan; when alasan terisi, then daftar dapat disetujui.
- **AC-MD-010c:** Given SPK Rp 100.000.000, pekerjaan selesai Rp 60.000.000, sudah ditagih Rp 40.000.000 (dipotong uang muka Rp 8.000.000 dan retensi Rp 2.000.000), uang muka Rp 20.000.000, dan semua tagihan lunas, when saldo awal dimuat, then 2156 = Rp 20.000.000, 2165 = Rp 2.000.000, 1161 = Rp 12.000.000, dan utang bersihnya Rp 10.000.000, sama dengan pekerjaan selesai dikurangi yang sudah dibayar (DOC-25 K81).
- **AC-MD-010d:** Given saldo 2156 itu, when tagihan berikutnya dengan nilai pekerjaan Rp 30.000.000 dicatat, then 2156 menjadi nol dan 1463 bertambah Rp 10.000.000, sehingga biaya kontraktor unit itu Rp 70.000.000.
- **AC-MD-010e:** Given satu project dipakai PT A dan PT B, when keduanya mengajukan biaya awal Kawasan, then keduanya diterima; when PT A mengajukan Kawasan lagi, then ditolak.

#### US-MD-011 — Memuat saldo awal per faktur (FR-MD-011, P0)
**Sebagai** staf Finance, **saya ingin** memuat utang dan piutang lama per faktur, **agar** setiap faktur dapat dibayar dan umurnya terbaca sejak hari pertama.

- **AC-MD-011a:** Given faktur vendor Rp 200.000.000 yang sudah dibayar Rp 50.000.000, when saldo awal disetujui, then faktur bersisa Rp 150.000.000 dapat dipilih saat membuat pembayaran, dan stok serta PPN tidak berubah.
- **AC-MD-011b:** Given bank Rp 600.000.000 dan modal Rp 500.000.000 sudah dimuat per akun, when utang Rp 500.000.000 dan piutang Rp 400.000.000 dimuat per faktur, then saldo 3900 nol.
- **AC-MD-011c:** Given file saldo awal GL memuat akun 2110, when diajukan, then ditolak OPS-VAL-057.
- **AC-MD-011d:** Given baris bertanda "tanpa rincian" tanpa nomor faktur, when diajukan, then diterima dan ditandai di laporan umur.
- **AC-MD-011e:** Given faktur vendor Rp 40.000.000 dengan empat angsuran Rp 10.000.000 dan angsuran pertama sudah lunas, when angsuran 2, 3, dan 4 (jatuh tempo 28 Februari, 31 Maret, dan 30 April 2027) dimuat sebagai tiga baris dalam satu file, then terbentuk satu faktur bersisa Rp 30.000.000, dan laporan umur per 15 April 2027 menampilkan Rp 10.000.000 belum jatuh tempo, Rp 10.000.000 lewat 1–30 hari, dan Rp 10.000.000 lewat 31–60 hari.
- **AC-MD-011f:** Given angsuran 2 dan 3 dari satu faktur sudah dimuat, when angsuran 4 dimuat lewat file lain, then ditolak OPS-VAL-065; when impor pertama dibatalkan dan ketiga angsuran dimuat ulang, then diterima.
- **AC-MD-011g:** Given dua baris dengan nomor faktur yang sama tetapi nomor angsurannya kosong atau sama, when diajukan, then ditolak OPS-VAL-069.
- **AC-MD-011h:** Given faktur dari AC-MD-011e, when dibayar Rp 15.000.000 tanpa memilih angsuran, then angsuran 2 lunas dan angsuran 3 bersisa Rp 5.000.000.
- **AC-MD-011i:** Given pelanggan A berutang Rp 100.000.000 dan pelanggan B lebih bayar Rp 5.000.000, when kelebihan B ditulis sebagai piutang minus, then baris itu ditolak; when Rp 5.000.000 dimuat di akun 2123 lewat file total per akun, then piutang tetap Rp 100.000.000 dan 3900 bernilai nol setelah seluruh saldo awal dimuat.

#### US-MD-012 — Saldo awal tidak dimuat dua kali (FR-MD-012, P0)
**Sebagai** Controller, **saya ingin** saldo awal yang sama ditolak bila dimuat lagi, **agar** saldo pembuka tidak menjadi dua kali lipat.

- **AC-MD-012a:** Given saldo awal bank Rp 500.000.000 sudah diposting, when file yang sama disimpan ulang dengan nama lain lalu diajukan, then ditolak OPS-VAL-065 dan saldo bank tetap Rp 500.000.000.
- **AC-MD-012b:** Given bank di suatu project sudah berisi Rp 500.000.000, when file berbeda menambah Rp 20.000.000 ke akun dan project itu, then sistem menampilkan 500.000.000, 20.000.000, dan 520.000.000 serta meminta alasan; when alasan terisi, then impor dapat diajukan.
- **AC-MD-012c:** Given faktur INV-018 dari satu vendor sudah dimuat untuk satu project, when faktur itu ada di file kedua, then barisnya ditolak; when faktur yang sama dimuat untuk project lain sebagai pecahannya, then diterima.
- **AC-MD-012d:** Given impor yang salah sudah diposting dan belum ada pembayarannya, when Controller menyetujui pembatalannya, then semua jurnalnya dibalik, statusnya Dibatalkan, dan file yang sama dapat dimuat lagi.
- **AC-MD-012e:** Given satu faktur dari impor itu sudah dibayar, when pembatalan diajukan, then ditolak OPS-VAL-067 dengan nomor pembayarannya.

#### US-MD-013 — Pengaturan operasional diubah dengan aman (FR-MD-013, P0)
**Sebagai** Finance Controller, **saya ingin** perubahan pengaturan yang melonggarkan pemeriksaan disetujui orang kedua, **agar** satu orang tidak dapat melewati aturan pembelian.

- **AC-MD-013a:** Given batas wajib PO grup Rp 500.000 dan PT A1 Rp 1.000.000, when PT B1 membuka pengaturannya, then nilainya Rp 500.000 dengan keterangan ikut grup.
- **AC-MD-013b:** Given Finance Administrator mengajukan batas grup menjadi Rp 2.000.000 dengan alasan, when belum disetujui, then batas yang dipakai tetap Rp 500.000; when Finance Controller menyetujui, then dokumen yang diajukan sesudahnya memakai Rp 2.000.000.
- **AC-MD-013c:** Given pengguna mengajukan perubahan itu, when pengguna yang sama mencoba menyetujuinya, then ditolak ACC-VAL-013.
- **AC-MD-013d:** Given jasa Rp 2.000.000 sudah diterima saat akrual menyala, when akrual dimatikan lalu fakturnya dibuat, then faktur mendebit 2150 dan beban tetap Rp 2.000.000, bukan Rp 4.000.000.
- **AC-MD-013e:** Given toleransi lebih terima diisi huruf, atau perubahan yang dijaga tanpa alasan, when diajukan, then ditolak OPS-VAL-074.
- **AC-MD-013f:** Given DBO memegang project A saja, when ia mengubah masa keep project A dari 3 menjadi 5 hari, then nilainya berlaku untuk project A dan project lain tetap 3 hari; when ia mencoba mengubah project B atau nilai grup, then ditolak ACC-VAL-014 (DOC-25 K76).
- **AC-MD-013g:** Given DBO membuka pengaturan properti, when ia melihat PPN uang pembeli (P-16), then nilainya terbaca dengan keterangan "Diubah oleh Finance" tanpa tombol ubah, dan pengaturan pembelian tidak tampil.
- **AC-MD-013h:** Given Sales tidak punya hak lihat pengaturan, when membuka menu Penjualan, then pintasannya tidak tampil; when ia membuka alamat layarnya langsung, then ditolak ACC-VAL-014.

#### US-MD-014 — Tarif pajak diganti tanpa mengubah dokumen lama (FR-MD-014, P0)
**Sebagai** Finance Controller, **saya ingin** tarif pajak punya tanggal berlaku dan disetujui orang kedua, **agar** faktur lama tetap memakai tarif lama saat aturan berganti.

- **AC-MD-014a:** Given tarif PPN 12% dengan pengali 11/12, when Sales Invoice Rp 120.000.000 dibuat, then dasar pajak Rp 110.000.000 dan PPN Rp 13.200.000.
- **AC-MD-014b:** Given tarif baru berlaku 1 Juli 2027 sudah disetujui, when faktur vendor bertanggal pajak 28 Juni dicatat 3 Juli, then tarif lama yang dipakai; when tanggal pajaknya 1 Juli, then tarif baru yang dipakai.
- **AC-MD-014c:** Given Finance Administrator mengajukan tarif, when ia mencoba menyetujuinya sendiri, then ditolak ACC-VAL-013; when belum disetujui, then tarif lama tetap dipakai.
- **AC-MD-014d:** Given tarif yang masa berlakunya bertumpuk dengan tarif lain, when diajukan, then ditolak OPS-VAL-075.

### I.3 Sales (US-SL)

> **Setelah go-live (26 Des 2026, [DOC-25](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) K35).** US-SL-001–008, 010, dan 012–015 dikerjakan setelah go-live. Yang tetap ikut go-live: US-SL-009 (faktur, tanpa jalur DN) dan US-SL-011 (penerimaan). Penjualan unit properti memakai FR-PROP. Ringkasannya di [Pasca Go-Live 07](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/Pasca%20Go-Live/07-Sales-Umum-dan-Toko.md).

#### US-SL-001 — Membuat Quotation (FR-SL-001, P1)
**Sebagai** staf penjualan, **saya ingin** membuat Quotation bermasa berlaku dan mengonversinya ke SO, **agar** penawaran tercatat dan dapat dilacak.

- **AC-SL-001a:** Given Quotation berlaku s.d. 15 Des 2026, when dibuka 16 Des, then status Expired dan konversi ke SO membutuhkan perpanjangan masa berlaku.
- **AC-SL-001b:** Given Quotation Open, when dikonversi ke SO, then status Ordered dan SO merujuk Quotation.

#### US-SL-002 — Membuat Sales Order (FR-SL-002, P0)
**Sebagai** staf penjualan, **saya ingin** membuat SO dengan header PT, project, gudang, dan price list, **agar** harga, pajak, dan jadwal bayar terisi otomatis.

- **AC-SL-002a:** Given PT C1a, project "Sub BU 2.1 - Project C1", gudang `C1A-UTAMA`, when SO 100 BTL `MNM-0001` dibuat, then harga Rp 5.000, PPN dari CFG-P07, total dan PAYMENT_SCHEDULE sesuai Payment Terms pelanggan.
- **AC-SL-002b:** Given SO di-submit, then status To Deliver and Bill; nomornya sudah diambil dari seri SO PT C1a saat SO pertama kali disimpan (`ON_SAVE`, CFG-SL05).

#### US-SL-003 — Validasi header dokumen penjualan (FR-SL-003, P0)
**Sebagai** Finance Controller, **saya ingin** project, gudang, dan pihak divalidasi terhadap PT dokumen, **agar** stok dan GL tidak tercatat ke PT atau project yang salah.

- **AC-SL-003a:** Given SO PT C1a memilih gudang `C1B-UTAMA` milik PT C1b, when disimpan, then ditolak (OPS-VAL-007).
- **AC-SL-003b:** Given SO PT C1a memilih project "Sub BU 3.2 - Project E2" yang tidak ditugaskan ke PT C1a, when disimpan, then ditolak (OPS-VAL-015).

#### US-SL-004 — Menyetujui harga di bawah price list (FR-SL-004, P0)
**Sebagai** Supervisor Lokasi (Sales Manager), **saya ingin** harga di bawah price list atau diskon di atas batas butuh persetujuan saya, **agar** margin terkendali.

- **AC-SL-004a:** Given diskon sampai batas CFG-SL08 dan rate Rp 4.200 < Rp 5.000, when `SALES_USER` submit, then SO berstatus Menunggu Persetujuan Harga; when `SALES_MANAGER` lain menyetujui, then SO Submitted dan keputusannya tercatat di modul workflow.
- **AC-SL-004b:** Given pembuat SO juga memegang `price.override`, when menyetujui SO-nya sendiri, then ditolak (ACC-VAL-013, OPS-SOD-06).
- **AC-SL-004c:** Given diskon di atas batas CFG-SL08, when Supervisor Lokasi menyetujui, then SO menunggu DBO (`BU_APPROVER` pada project itu) dan baru Submitted setelah DBO menyetujui.
- **AC-SL-004d:** Given CFG-SL08 kosong, when Supervisor Lokasi menyetujui, then SO Submitted dan DBO menerima pemberitahuan.
- **AC-SL-004e:** Given SO dibuat Supervisor Lokasi, atau lokasinya belum punya Supervisor, when harga di bawah price list, then langsung menunggu DBO.

#### US-SL-005 — Mengecek batas kredit pelanggan (FR-SL-005, P1)
**Sebagai** Finance, **saya ingin** batas kredit per PT dicek saat SO, **agar** piutang tidak melampaui batas.

- **AC-SL-005a:** Given batas Rp 10.000.000 di PT C1a, eksposur Rp 9.500.000, dan CFG-SL03 = Blokir, when SO Rp 1.000.000 di-submit, then ditolak (OPS-VAL-022) kecuali disetujui pemegang `credit_limit.override` selain pembuat (OPS-SOD-07).
- **AC-SL-005b:** Given CFG-SL03 = Peringatan, when kondisi sama, then SO tetap Submitted dengan peringatan tercatat.

#### US-SL-006 — Mencatat uang muka pelanggan (FR-SL-006, P1)
**Sebagai** accountant, **saya ingin** uang muka pelanggan terhadap SO dicatat ke 2123 lalu dialokasikan ke SI, **agar** outstanding faktur benar.

- **AC-SL-006a:** Given Payment Entry DP Rp 2.000.000 terhadap SO, when diposting, then D Bank / K 2123.
- **AC-SL-006b:** Given SI Rp 5.550.000 dari SO itu, when DP dialokasikan, then outstanding SI Rp 3.550.000 dan GL D 2123 / K 1120 Rp 2.000.000.
- **AC-SL-006c:** Given PT berstatus PKP dan tarif PPN 11%, when pelanggan membayar uang muka Rp 2.220.000 termasuk PPN, then D Bank Rp 2.220.000 / K 2123 Rp 2.000.000 / K 2130 Rp 220.000; when dialokasikan ke SI, then D 2123 Rp 2.000.000 dan D 2130 Rp 220.000 / K 1120 Rp 2.220.000 sehingga PPN tidak tercatat dua kali (DOC-25 K22).

> **Penjualan unit properti (DOC-25 K30).** Uang muka pembeli unit tidak memakai US-SL-006. Kebutuhannya FR-PROP di [Property Modul 01](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/Property%20Modul/01-Rancangan-Modul-Properti.md), dan ceritanya di §I.7 (US-PROP-01–10).

#### US-SL-007 — Mengirim barang dengan Delivery Note (FR-SL-007, P0)
**Sebagai** staf gudang, **saya ingin** membuat DN dari SO, boleh parsial, **agar** stok berkurang dan HPP langsung tercatat.

- **AC-SL-007a:** Given SO 100 BTL dan rate valuasi Rp 3.200, when DN 60 BTL di-submit, then stok `C1A-UTAMA` project C1 berkurang 60, GL D 5120 / K 1150 Rp 192.000 bertanda project C1, dan SO 60% terkirim.
- **AC-SL-007b:** Given dua SO pelanggan yang sama, when satu DN dibuat dari keduanya, then setiap baris DN merujuk baris SO asalnya.

#### US-SL-008 — Mencegah kirim berlebih dan stok kurang (FR-SL-008, P0)
**Sebagai** Stock Manager, **saya ingin** qty DN dibatasi sisa SO dan saldo stok, **agar** pengiriman sesuai pesanan dan stok tidak negatif.

- **AC-SL-008a:** Given sisa SO 40 BTL dan CFG-SL06 = 0%, when DN 45 BTL di-submit, then ditolak (OPS-VAL-018).
- **AC-SL-008b:** Given saldo 30 BTL dan CFG-ST02 = Tidak, when DN 40 BTL di-submit, then ditolak (OPS-VAL-017).

#### US-SL-009 — Menagih dengan Sales Invoice (FR-SL-009, P0)
**Sebagai** accountant, **saya ingin** membuat Sales Invoice dari DN atau SO, **agar** pendapatan dan piutang tercatat sesuai barang yang dikirim.

- **AC-SL-009a:** Given DN 60 BTL, when SI dibuat dari DN dan diposting, then qty 60 dan GL D 1120 / K 4130 / K 2130 bertanda project C1, tanpa approval voucher (BR-OPS-012).
- **AC-SL-009b:** Given SI barang stok tanpa DN dan CFG-SL02 = Ya, when di-submit, then ditolak (OPS-VAL-025); given SI jasa dari SO, then diterima tanpa DN.
- **AC-SL-009c:** Given pelanggan membayar penuh sebelum barang dikirim, when penerimaan diposting, then dicatat sebagai uang muka (K 2123), bukan piutang atau pendapatan; when SI barang stok dibuat sebelum DN, then ditolak (OPS-VAL-025) walaupun sudah dibayar; when DN lalu SI terbit, then HPP terbentuk saat DN (D 5120 / K 1150), pendapatan diakui di SI, dan uang muka dialokasikan (17 Des 2026, DOC-25 K22, menggantikan aturan 11 Des 2026). Bagian pencatatan uang muka diuji bersama FR-SL-006 (P1, DOC-25 K24).

#### US-SL-010 — Penjualan kounter dengan update stok (FR-SL-010, P1)
**Sebagai** kasir unit gym, **saya ingin** SI langsung memotong stok tanpa DN, **agar** penjualan kounter cepat.

- **AC-SL-010a:** Given CFG-SL07 = Ya di PT A1, when SI kounter 2 BTL di gudang `A1-UTAMA` di-submit, then stok berkurang 2 dan satu voucher memuat pendapatan dan HPP.
- **AC-SL-010b:** Given CFG-SL07 = Tidak, when SI dengan update stok di-submit, then ditolak.

#### US-SL-011 — Menerima pembayaran pelanggan (FR-SL-011, P0)
**Sebagai** staf Finance, **saya ingin** Payment Entry penerimaan dialokasikan ke satu atau beberapa SI, **agar** status piutang akurat.

- **AC-SL-011a:** Given dua SI Rp 3.000.000 dan Rp 2.000.000, when PE Rp 4.000.000 dialokasikan berurutan, then SI pertama Paid dan kedua Partly Paid sisa Rp 1.000.000.
- **AC-SL-011b:** Given rekening penerima milik PT lain atau tidak terdaftar untuk project, when PE disubmit, then ditolak (ACC-VAL-035); PE mengikuti approval tipe voucher (BR-OPS-012) dan alokasi melebihi outstanding ditolak (OPS-VAL-038).

#### US-SL-012 — Memproses retur penjualan (FR-SL-012, P0)
**Sebagai** Supervisor Lokasi (Sales Manager), **saya ingin** retur merujuk DN dan SI asal, **agar** stok, HPP, dan piutang dibalik pada nilai asal.

- **AC-SL-012a:** Given DN asal 60 BTL @ Rp 3.200, when retur 5 BTL ke `C1A-RUSAK`, then D 1150 / K 5120 Rp 16.000 dan status DN asal "Return Issued".
- **AC-SL-012b:** Given retur 70 BTL atas DN 60 BTL, when di-submit, then ditolak (OPS-VAL-034); given SI asal ada, then credit note D 4130, D 2130 / K 1120 merujuk SI asal.

#### US-SL-013 — Menutup atau membatalkan SO (FR-SL-013, P0)
**Sebagai** Supervisor Lokasi (Sales Manager), **saya ingin** menutup sisa SO atau membatalkan SO tanpa turunan, **agar** laporan outstanding bersih.

- **AC-SL-013a:** Given SO punya DN Submitted, when Cancel, then ditolak (OPS-VAL-026).
- **AC-SL-013b:** Given SO yang sama, when Close dengan alasan, then status Closed dan sisa qty tidak muncul di laporan SO outstanding.

#### US-SL-014 — Memilih batch FEFO (FR-SL-014, P1)
**Sebagai** staf gudang, **saya ingin** sistem menyarankan batch dengan kedaluwarsa terdekat, **agar** barang tidak kedaluwarsa di gudang.

- **AC-SL-014a:** Given batch B-01 kedaluwarsa 31 Des dan B-02 31 Jan, when DN dibuat 10 Des, then sistem menyarankan B-01.
- **AC-SL-014b:** Given batch kedaluwarsa dan CFG-ST06 = Blokir, when dipilih di DN, then ditolak (OPS-VAL-030).

### I.4 Purchase (US-PU)

#### US-PU-001 — Mengajukan Material Request (FR-PU-001, P0)
**Sebagai** pemohon (Admin Ops/Supervisor), **saya ingin** mengajukan MR dengan PT, project, gudang tujuan, dan alasan, **agar** kebutuhan barang tercatat sebelum dibeli.

- **AC-PU-001a:** Given Supervisor PT A1 mengajukan MR 10 botol pembersih untuk "Project A1 (GYM)", when disimpan, then status Draft dan nomor diambil dari seri MR PT A1 (`ON_SAVE`, QD-OPS-11) dengan pola CFG-PU05.
- **AC-PU-001b:** Given MR tanpa project atau gudang tujuan, when disimpan, then ditolak (OPS-VAL-015/OPS-VAL-028).

#### US-PU-002 — Menyetujui Material Request (FR-PU-002, P0)
**Sebagai** penyetuju pengadaan, **saya ingin** menyetujui setiap MR yang diajukan orang lain, berapa pun nilainya, **agar** pengadaan terkendali (15 Des 2026, DOC-26 M-01).

- **AC-PU-002a:** Given MR Rp 2.000.000 diajukan Manajer X (bukan DBO) yang juga memegang `material_request.approve`, when X menyetujui, then ditolak (ACC-VAL-013, OPS-SOD-01).
- **AC-PU-002c:** Given MR Rp 2.000.000 diajukan DBO yang memegang role penyetuju DBO pada project itu (OQ-FIN-34, 11 Des 2026), when MR di-submit, then langkah persetujuan DBO otomatis disetujui dan riwayat approval menandainya sebagai persetujuan otomatis; MR tetap menunggu langkah berikutnya sebelum siap dipesan. *(Hanya berlaku bila alur MR memuat langkah DBO. Sejak 15 Des 2026 alur MR hanya berisi langkah PM, sehingga MR dari DBO tetap menunggu PM.)*
- **AC-PU-002b:** Given PM project (`PROJECT_MANAGER`, pemegang `material_request.approve`) selain pengaju, when menyetujui MR berapa pun nilainya (FR-PU-002, 15 Des 2026), then status Pending (siap dipesan) dan keputusannya tercatat di modul workflow.

#### US-PU-003 — Membandingkan penawaran pemasok (FR-PU-003, P0)
**Sebagai** staf purchasing, **saya ingin** meminta penawaran beberapa pemasok dari satu MR dan membandingkannya, **agar** harga terbaik dipilih.

- **AC-PU-003a:** Given 3 Supplier Quotation untuk MR yang sama, when pembanding dibuka, then harga dan lead time per item per pemasok tampil.
- **AC-PU-003b:** Given pemenang dipilih, when dikonversi, then PO terbentuk merujuk SQ dan MR.

#### US-PU-004 — Membuat Purchase Order (FR-PU-004, P0)
**Sebagai** staf purchasing, **saya ingin** membuat PO dengan Payment Terms CBD/COD/TOP, **agar** kewajiban bayar terjadwal.

- **AC-PU-004a:** Given PO PT A1 ke `SUP-00007` dengan Payment Terms TOP 30 hari, when di-submit, then PAYMENT_SCHEDULE jatuh tempo 30 hari setelah faktur; given Payment Terms ber-DP pada PO material, then ditolak (OPS-VAL-041, CFG-PU12).
- **AC-PU-004b:** Given PO dibuat dari MR, then PT, project, dan gudang diwarisi dari MR dan qty MR yang dipesan diperbarui.

#### US-PU-005 — Mewajibkan PO dan MR di atas batas (FR-PU-005, P0)
**Sebagai** Finance Controller, **saya ingin** pembelian di atas CFG-PU02 wajib PO dan MR, **agar** tidak ada pembelian besar tanpa permintaan.

- **AC-PU-005a:** Given PO Rp 3.000.000 tanpa MR dan CFG-PU01 = Ya, when submit, then ditolak (OPS-VAL-024).
- **AC-PU-005b:** Given PI barang/material (STOCK atau FIXED_ASSET) Rp 800.000 tanpa PO (CFG-PU02 = Rp 500.000), when submit, then ditolak (OPS-VAL-023). Barang yang sudah dibayar staf mengikuti AC-PU-012b. Pengeluaran jenis biaya mengikuti AC-PU-012b dan US-PU-031.

#### US-PU-006 — Menyetujui Purchase Order (FR-PU-006, P0)
**Sebagai** SPV Procurement atau Kepala Procurement, **saya ingin** menyetujui PO yang dibuat Staf Purchasing secara bertingkat (SPV; Kepala Procurement bila ≥ CFG-PU10; tanpa tingkat Dirut sejak 15 Des 2026), **agar** komitmen pembelian terkendali.

- **AC-PU-006a:** Given PO Rp 4.000.000 (di bawah CFG-PU10 = Rp 5.000.000), when SPV menyetujui, then PO Submitted (To Receive and Bill) tanpa persetujuan Kepala Procurement.
- **AC-PU-006c:** Given PO Rp 8.000.000, atau tepat Rp 5.000.000, when SPV menyetujui, then status tetap Menunggu Persetujuan sampai Kepala Procurement (pengguna lain) menyetujui.
- **AC-PU-006d:** Given PO Rp 60.000.000, when Kepala Procurement menyetujui, then PO Submitted tanpa persetujuan Dirut (15 Des 2026, DOC-26 M-05; CFG-PU07 hanya berlaku untuk SPK).
- **AC-PU-006b:** Given pemasok `on_hold` untuk PO, when PO di-submit, then ditolak (OPS-VAL-035); given pembuat PO menyetujui sendiri, then ditolak (ACC-VAL-013, OPS-SOD-02).

#### US-PU-007 — Membayar uang muka kontraktor (FR-PU-007, P1)
**Sebagai** accountant, **saya ingin** uang muka SPK ke kontraktor dicatat ke 1161 dan dialokasikan saat PI termin, **agar** utang bersih benar. (PO material tidak memakai DP; kode 1161 masih usulan sampai workshop COA.)

- **AC-PU-007a:** Given PE DP Rp 900.000 terhadap SPK, when diposting setelah approval tipe voucher, then D 1161 / K 1112.nn.
- **AC-PU-007b:** Given PI termin Rp 3.330.000 dari SPK itu, when DP dialokasikan, then GL D 2110 / K 1161 Rp 900.000.

#### US-PU-008 — Menerima barang bertahap (FR-PU-008, P0)
**Sebagai** staf gudang, **saya ingin** mencatat Purchase Receipt bertahap dengan foto bukti, **agar** stok dan kewajiban diterima-belum-ditagih tercatat.

- **AC-PU-008a:** Given PO 100 PCS, when PR pertama 60 PCS dengan foto di-submit, then stok bertambah 60, GL D 1150 / K 2150 tanpa approval voucher, dan PO To Receive and Bill (60%).
- **AC-PU-008b:** Given PR tanpa foto, when di-submit, then ditolak (OPS-VAL-036); given qty melebihi sisa PO + CFG-PU04, then ditolak (OPS-VAL-019).

#### US-PU-009 — Menerima barang aset tetap (FR-PU-009, P0)
**Sebagai** accountant, **saya ingin** barang FIXED_ASSET di atas ambang CFG-ST04 langsung diakui sebagai aset, **agar** aset tidak tercatat sebagai beban.

- **AC-PU-009a:** Given treadmill Rp 25.000.000 per unit, when diterima PT A1, then D 1210 / K 2155 Aset diterima belum ditagih, project A1.
- **AC-PU-009b:** Given kursi Rp 350.000 di bawah ambang, when diterima, then D beban Item Default (mis. 5210) / K 2150.

#### US-PU-010 — Memverifikasi faktur pemasok (FR-PU-010, P0)
**Sebagai** accountant pemeriksa, **saya ingin** PI dicocokkan tiga arah dengan PO dan PR lalu diverifikasi oleh selain penginput, **agar** utang hanya diakui atas barang yang benar diterima.

- **AC-PU-010a:** Given PR 60 PCS @ Rp 50.000 dan CFG-PU06 = 0%, when PI 60 PCS @ Rp 52.000, then ditolak (OPS-VAL-020); when sesuai, then GL D 2150 Rp 3.000.000, D 1140 / K 2110.
- **AC-PU-010c:** Given PO bertermin CBD, when PI terbit dari PO sebelum PR, then diterima (qty PI ≤ sisa PO), PE melunasi utang (D 2110 / K bank), dan saat PR menyusul 2150 menjadi nol; given PO bertermin COD atau TOP yang barangnya belum datang, when PI dibuat tanpa PR, then ditolak (OPS-VAL-025) (DOC-26 M-06).
- **AC-PU-010b:** Given penginput PI mencoba memverifikasinya, then ditolak (ACC-VAL-013, OPS-SOD-03); given foto faktur tidak ada, then ditolak (OPS-VAL-036).
- **AC-PU-010d:** Given pekerjaan Rp 40.000.000 dengan potongan uang muka Rp 4.000.000 dan retensi Rp 2.000.000, when tagihan kontraktor disubmit, then D 1463 Rp 40.000.000 / K 1161 Rp 4.000.000, K 2165 Rp 2.000.000, K 2110 Rp 34.000.000 (DOC-25 K84).
- **AC-PU-010e:** Given faktur `INV-01` sudah dicatat, when `inv 01` dari pemasok dan PT yang sama disimpan, then ditolak (OPS-VAL-079); when `INV01` disimpan, then muncul peringatan.

#### US-PU-011 — Menagih jasa dan barang non-stok (FR-PU-011, P0)
**Sebagai** accountant, **saya ingin** PI jasa dibuat dari PO tanpa PR bila CFG-PU08 = Tidak, **agar** beban jasa tercatat tanpa dokumen penerimaan semu.

- **AC-PU-011a:** Given jasa servis AC dengan PO dan CFG-PU08 = Tidak, when PI dibuat, then GL D 5210 / D 1140 / K 2110 dengan project dari PO.
- **AC-PU-011b:** Given CFG-PU08 = Ya, when PI non-stok dari PO dibuat tanpa PR, then ditolak (OPS-VAL-025); given faktur termin SPK dengan Opname Progres yang disetujui, then diterima tanpa PR (FR-PU-011).

#### US-PU-012 — Mencatat belanja langsung (FR-PU-012, P0)
**Sebagai** staf unit, **saya ingin** mencatat belanja kecil dengan kas kecil atau uang pribadi beserta foto nota, **agar** pengeluaran kecil tetap terkendali tanpa PO.

- **AC-PU-012a:** Given staf PT A1 membeli sabun Rp 300.000 dengan uang pribadi, when disetujui pemegang `direct_purchase.approve` selain pembelanja, then stok `A1-UTAMA` bertambah, GL D 1150 / K 2160 Utang penggantian karyawan, dan muncul tagihan penggantian.
- **AC-PU-012b:** Given sumber dana kas kecil, when disetujui, then K 1111 Kas kecil; given barang stok Rp 600.000 (> CFG-PU02) yang dibayar kas kecil atau uang pribadi, then muncul peringatan dan alasan wajib (OPS-VAL-080), dan dokumen dapat diajukan setelah alasan terisi (DOC-25 K85); given jenis biaya Rp 600.000 (> estimasi CFG-PU13), then tidak ditolak tetapi muncul peringatan dan alasan wajib (OPS-VAL-045); given pembelanja menyetujui sendiri, then ditolak (ACC-VAL-013, OPS-SOD-04).
- **AC-PU-012c:** Given barang stok Rp 600.000 dengan sumber dana transfer (vendor belum dibayar), when diajukan, then ditolak (OPS-VAL-023) dan pesannya mengarahkan ke Purchase Request.
- **AC-PU-012d:** Given dua nota Rp 300.000 dari orang, toko, dan tanggal yang sama dengan batas Rp 500.000, when keduanya diajukan, then keduanya diterima dan muncul bertanda di RPT-OPS-26 (Usulan).

#### US-PU-013 — Membayar pemasok bertahap (FR-PU-013, P0)
**Sebagai** staf Finance, **saya ingin** membayar PI bertahap sesuai jadwal, **agar** status utang selalu akurat.

- **AC-PU-013a:** Given PI Rp 3.330.000, when dibayar Rp 2.000.000, then status Partly Paid; when PE kedua Rp 1.330.000, then Paid.
- **AC-PU-013b:** Given pemasok `on_hold` jenis pembayaran, when PE disubmit, then ditolak (OPS-VAL-035); PE tidak mengubah status rekonsiliasi bank (BR-OPS-029).
- **AC-PU-013c:** Given pengeluaran tanpa PI terverifikasi (uang muka, refund; penggantian karyawan lewat Voucher Pengeluaran sejak DOC-25 K96), when belum diverifikasi Accounting, then tidak dapat disetujui atau diposting; given verifikator = pembuat PE, then ditolak (ACC-VAL-013, SOD-10) (12 Des 2026).
- **AC-PU-013d:** Given batas Rp 50.000.000 dan pengembalian uang pelanggan Rp 50.000.000 yang sudah diverifikasi Accounting, when Finance menyetujui, then dokumen menunggu Finance Controller dan belum dapat diposting; given Rp 49.999.999, then langsung Approved; given penyetuju pertama juga memegang role `CONTROLLER`, then orang itu tidak dapat memberi persetujuan kedua (DOC-25 K67, menunggu Finance).
- **AC-PU-013e:** Given satu pembatalan dengan pengembalian Rp 60.000.000 yang dibayar dua kali Rp 30.000.000, when Payment Entry pertama disetujui Finance, then tetap menunggu Finance Controller (**Usulan**, DOC-25 K67).

#### US-PU-014 — Memproses retur pembelian (FR-PU-014, P0)
**Sebagai** staf purchasing, **saya ingin** retur merujuk PR dan PI asal, **agar** stok dan utang dibalik pada nilai penerimaan asal.

- **AC-PU-014a:** Given PR asal 60 PCS @ Rp 50.000, when retur 5 PCS sebelum PI, then D 2150 / K 1150 Rp 250.000 dan sisa yang dapat ditagih 55 PCS.
- **AC-PU-014b:** Given PI asal sudah ada, when debit note dibuat, then D 2110 / K 2150 / K 1140 merujuk PI asal; given qty retur melebihi qty diterima, then ditolak (OPS-VAL-034).

#### US-PU-015 — Menutup PO dan MR (FR-PU-015, P1)
**Sebagai** Purchase Manager, **saya ingin** menutup sisa PO atau MR dengan alasan, **agar** laporan outstanding hanya berisi yang masih akan diproses.

- **AC-PU-015a:** Given PO 100 PCS, diterima 60, when Close dengan alasan, then status Closed dan 40 PCS tidak muncul di laporan PO outstanding.
- **AC-PU-015b:** Given Close tanpa alasan, when disimpan, then ditolak.

> User story US-PU-016–US-PU-030 ditulis 16 Des 2026 sebagai **Usulan** dari FR di DOC-18 (meeting Procurement 15 Des 2026, DOC-26). Peran dan nilai mengikuti FR; butir **Perlu konfirmasi** di FR tetap berlaku.

#### US-PU-016 — Melacak status pesanan dari cabang (FR-PU-016, P0)
**Sebagai** staf cabang/proyek, **saya ingin** melihat status pesanan dari PR disetujui sampai material tiba di lokasi, **agar** tidak perlu menanyakan progres ke Procurement.

- **AC-PU-016a:** Given PO Submitted dan dikirim ke vendor, when staf procurement mengubah status (`purchase_order.dispatch_status`), then tracking cabang menampilkan Di Vendor, lalu Delivery saat vendor mengonfirmasi kirim.
- **AC-PU-016b:** Given PO 100 PCS dan Purchase Receipt 60 PCS, then status On-Site sebagian 60%; status bayar tidak tampil di tracking cabang.

#### US-PU-017 — Mengunggah foto Material On-Site ber-watermark (FR-PU-017, P0)
**Sebagai** QC/Admin Logistik, **saya ingin** foto penerimaan material otomatis memuat tanggal-jam, lokasi, dan nama pengunggah, **agar** bukti barang tiba dapat dipercaya.

- **AC-PU-017a:** Given foto diambil dari kamera aplikasi, when diunggah, then watermark tanggal-jam, koordinat, dan nama pengunggah tersimpan bersama foto.
- **AC-PU-017b:** Given foto tanpa watermark/metadata, when Purchase Receipt di-submit, then ditolak (OPS-VAL-036). Metode watermark **Usulan**.

#### US-PU-018 — Membeli dari pemasok perorangan (FR-PU-018, P0)
**Sebagai** staf procurement, **saya ingin** mendaftarkan pemasok perorangan (material alam, jatah warga) dengan nama dan KTP, **agar** pembelian dari warga tetap tercatat tanpa NPWP badan.

- **AC-PU-018a:** Given pemasok warga berjenis Perorangan dengan KTP, when PO pasir dibuat, then PO dapat di-submit tanpa NPWP badan.
- **AC-PU-018b:** Given pembelian ke pemasok perorangan, when diterima, then bukti nota atau kuitansi wajib dilampirkan. Kontrol tambahan **Hold** (OQ-PRC-05).

#### US-PU-019 — Melihat harga satuan per kota (HSP) (FR-PU-019, P0)
**Sebagai** tim teknis penyusun RAB, **saya ingin** melihat harga beli terakhir, minimum, dan maksimum per item per kota, **agar** RAB memakai harga pasar yang nyata.

- **AC-PU-019a:** Given PO pasir Jatinangor 10 Des @ Rp 250.000 dan 14 Des @ Rp 270.000 disetujui, when laporan HSP dibuka per 15 Des, then harga terakhir Rp 270.000, minimum Rp 250.000, maksimum Rp 270.000, dengan riwayat bertanggal.
- **AC-PU-019b:** Given PO masih Draft, then harganya tidak memperbarui master price per kota.

#### US-PU-020 — Menomori PR dan PO per cabang (FR-PU-020, P0)
**Sebagai** staf procurement, **saya ingin** nomor PO diturunkan dari nomor PR, **agar** PO mudah dilacak ke permintaan asalnya.

- **AC-PU-020a:** Given PR `001/7/PR/GKJ/2026` menjadi 2 PO, then nomor PO `001/7/PO/GKJ/2026-1` dan `-2`.
- **AC-PU-020b:** Given nomor sudah dipakai, when pengguna mencoba mengubah nomor manual, then ditolak (seri per PT, DOC-25 B3).
- **AC-PU-020c:** Given PO dibuat tanpa Purchase Request di cabang GKJ, when disimpan, then nomornya `L001/7/PO/GKJ/2026` dari urutan sendiri dan tidak bertabrakan dengan `001/7/PO/GKJ/2026-1` (**Usulan**, DOC-25 K90).
- **AC-PU-020d:** Given cabang ABC sudah memakai `002/6/PR/ABC/2027` pada bulan Juni, when Purchase Request berikutnya diajukan pada bulan Juli, then nomornya `003/7/PR/ABC/2027`. Given tahun buku 2028 dimulai, then urutannya kembali ke `001` (DOC-25 K98).

#### US-PU-021 — Mengajukan Voucher Pengeluaran per tagihan (FR-PU-021, P0)
**Sebagai** staf procurement, **saya ingin** mengajukan satu Voucher Pengeluaran per tagihan dengan alokasi per PT dan per unit, **agar** Finance dapat memverifikasi dan mengotorisasi pembayaran dengan lampiran lengkap.

- **AC-PU-021a:** Given tagihan PT A dengan biaya Rp 10.000.000 dan bagian PT B Rp 4.000.000, when voucher disimpan, then hanya bagian PT B yang tersimpan dan layar menampilkan "sisa ditanggung PT A Rp 6.000.000"; given bagian PT B Rp 11.000.000, then ditolak (OPS-VAL-042, DOC-25 K94); when diotorisasi, then jurnal per PT dan pasangan antar-PT 1130/2140 terbentuk otomatis (BR-OPS-031).
- **AC-PU-021b:** Given alokasi unit kosong, then voucher tetap dapat diotorisasi; given voucher SPK tanpa Opname Progres, then ditolak (OPS-VAL-042).
- **AC-PU-021c:** Given pembuat, yang mengetahui, verifikator, dan pengotorisasi orang yang sama, when aksi dijalankan, then ditolak (OPS-SOD-09).
- **AC-PU-021d:** Given pekerjaan Rp 100.000.000 dipotong uang muka dan retensi Rp 25.000.000, sehingga tagihan dan vouchernya Rp 75.000.000, when bagian PT B diisi Rp 40.000.000, then diterima, PT A menanggung Rp 60.000.000, dan potongannya tidak ikut dipindah (DOC-25 K94).
- **AC-PU-021e:** Given biaya yang dipindah melebihi sisa RAB project tujuan, when voucher diajukan, then muncul peringatan dan alasannya tersimpan atas nama voucher itu; when diotorisasi, then sisa RAB project asal bertambah sebesar bagian yang dipindah (BR-OPS-036, DOC-25 K94).
- **AC-PU-021f:** Given dua voucher toko yang sama, satu untuk Griya 1 dan satu untuk Griya 2, when dipilih bersama untuk dibayar, then ditolak (OPS-VAL-093); given PT, project, penerima, dan rekeningnya sama, then terbentuk satu Payment Entry dengan dua baris (DOC-25 K96).
- **AC-PU-021g:** Given voucher sudah dibayar dan NTPN belum ada, when Accounting membuka tab Bukti belum lengkap, then voucher itu tampil; when Finance mengunggah NTPN, then voucher hilang dari tab itu tanpa membuka kuncinya (DOC-25 K96).
- **AC-PU-021h:** Given voucher disetujui Finance Controller yang sedang cuti, when pembuat mengajukan batal, then pemegang hak Finance Controller lainnya dapat memutuskan; given pengaju batal memutuskan sendiri, then ditolak (ACC-VAL-013, DOC-25 K96).
- **AC-PU-021i:** Given tagihan Rp 60.000.000 dipecah menjadi dua voucher Rp 30.000.000, when Finance mengotorisasi yang pertama, then voucher itu tetap menunggu Finance Controller (DOC-25 K67).
- **AC-PU-021j:** Given tagihan tanpa voucher yang sudah diotorisasi, when Payment Entry-nya dibuat, then ditolak (OPS-VAL-050); given Finance X mengotorisasi voucher, when X membuat Payment Entry-nya, then ditolak (OPS-SOD-11).
- **AC-PU-021k:** Given pengguna memegang `voucher.view` di PT A saja, when membuka daftar voucher, then voucher PT B tidak tampil (DOC-25 K96).

#### US-PU-022 — Mengajukan PR SPK (FR-PU-022, P0)
**Sebagai** staf cabang/proyek, **saya ingin** mengajukan PR jenis SPK dengan RAB, BOQ, dan gambar kerja, **agar** pekerjaan jasa dapat diproses Procurement.

- **AC-PU-022a:** Given PR SPK tanpa DED, when diajukan, then ditolak (OPS-VAL-039).
- **AC-PU-022b:** Given PR SPK lengkap, when diajukan, then menunggu persetujuan PM; SPH opsional bila cabang merekomendasikan vendor.

#### US-PU-023 — Memverifikasi vendor jasa (FR-PU-023, P0)
**Sebagai** staf procurement, **saya ingin** mencatat hasil verifikasi vendor jasa beserta dokumen dan kunjungan kantor, **agar** SPK hanya diberikan ke vendor yang lolos.

- **AC-PU-023a:** Given verifikasi berisi NIB, NPWP, akta, KTP direktur, foto kunjungan, tanggal, dan petugas, when hasil Lolos disimpan, then vendor dapat dipilih di SPK.
- **AC-PU-023b:** Given vendor belum Lolos, when SPK dibuat, then ditolak (OPS-VAL-043).

#### US-PU-024 — Membuat SPK dari template (FR-PU-024, P0)
**Sebagai** staf procurement, **saya ingin** membuat SPK dari template dengan pasal mutlak terkunci, **agar** kontrak jasa seragam dan disetujui sesuai nilai.

- **AC-PU-024a:** Given SPK Rp 49.999.999, when Kepala Procurement dan Bu Meta menyetujui, then status Menunggu Tanda Tangan; given SPK Rp 50.000.000, then menunggu persetujuan Pak Gun (≥ CFG-PU07).
- **AC-PU-024b:** Given pengguna tanpa `spk.clause_override`, when mengubah pasal fleksibel, then ditolak; pembuat SPK tidak dapat menyetujui SPK yang sama (OPS-SOD-10).

#### US-PU-025 — Mengaktifkan SPK setelah tanda tangan (FR-PU-025, P0)
**Sebagai** staf procurement, **saya ingin** mengunggah scan SPK bertanda tangan lengkap sebelum SPK aktif, **agar** termin hanya dibayar untuk kontrak yang sah.

- **AC-PU-025a:** Given SPK disetujui tanpa scan, when diaktifkan, then ditolak (OPS-VAL-036).
- **AC-PU-025b:** Given scan diunggah, when diaktifkan, then status Aktif dan dokumen fisik tetap dicatat sebagai arsip.

#### US-PU-026 — Menagih termin SPK berdasarkan progres (FR-PU-026, P0)
**Sebagai** staf procurement, **saya ingin** tagihan termin dibatasi oleh progres opname, **agar** pembayaran tidak mendahului pekerjaan.

- **AC-PU-026a:** Given SPK Rp 100.000.000, progres kumulatif 30%, dan termin terbayar Rp 20.000.000, when tagihan Rp 15.000.000 diajukan, then ditolak (OPS-VAL-044; maksimal Rp 10.000.000).
- **AC-PU-026b:** Given Opname Progres ditandatangani staf procurement pembuat tagihan, then ditolak (OPS-SOD-10); penanda tangan QC dan PM.

#### US-PU-027 — Mencatat addendum SPK (FR-PU-027, P0)
**Sebagai** staf procurement, **saya ingin** mencatat pekerjaan tambah/kurang sebagai addendum, **agar** nilai SPK dan batas termin selalu terbaru.

- **AC-PU-027a:** Given SPK Rp 45.000.000 ditambah Rp 10.000.000, then addendum memerlukan persetujuan Pak Gun (nilai baru Rp 55.000.000 ≥ CFG-PU07).
- **AC-PU-027b:** Given addendum aktif, when termin diajukan, then batas OPS-VAL-044 memakai nilai setelah addendum.

#### US-PU-028 — Menutup SPK dengan BAST (FR-PU-028, P0)
**Sebagai** staf procurement, **saya ingin** menutup SPK dengan BAST bertanda tangan, **agar** SPK selesai tidak dapat ditagih lagi.

- **AC-PU-028a:** Given progres 100% dan scan BAST diunggah, then SPK Completed.
- **AC-PU-028b:** Given SPK Completed, when tagihan melebihi nilai SPK diajukan, then ditolak.

#### US-PU-029 — Melihat laporan SPK (FR-PU-029, P1)
**Sebagai** Kepala Procurement/Finance, **saya ingin** melihat nilai, addendum, progres, termin dibayar, dan sisa per SPK, **agar** komitmen jasa per project terpantau.

- **AC-PU-029a:** Given 3 SPK di project X, when laporan dibuka, then sisa nilai per SPK tampil.
- **AC-PU-029b:** Given filter vendor, then laporan hanya menampilkan SPK vendor tersebut.

#### US-PU-030 — Mendapat peringatan melebihi RAB (FR-PU-030, P1)
**Sebagai** Finance/Accounting (pemilik kontrol), **saya ingin** PR, PO, dan SPK yang melebihi sisa RAB diberi peringatan dan alasan, **agar** overbudget terlihat sejak dokumen diajukan.

- **AC-PU-030a:** Given sisa RAB kategori Rp 5.000.000 dan PO Rp 7.000.000, when PO diajukan, then muncul peringatan melebihi RAB dan alasan wajib diisi; setelah terisi, PO dapat diajukan (DOC-25 TA-12, K34).
- **AC-PU-030b:** Level kontrol: project per kategori pekerjaan, cluster/blok opsional; angka RAB dari tim proyek, diketik Finance (K72). Diputuskan 17 Des 2026 (DOC-25 K21); penyimpanannya di US-PU-032.
- **AC-PU-030c:** Given PO melebihi sisa RAB, when diajukan tanpa alasan, then sistem meminta alasan dan PO belum terkirim; penyetuju melihat angka kelebihan dan alasannya (DOC-25 K34).
- **AC-PU-030d:** Given alasan yang dipilih "Lainnya", when catatannya kosong, then PO belum terkirim sampai catatan diisi (DOC-25 K72).

#### US-PU-032 — Menyimpan RAB per kategori pekerjaan (FR-PU-032, P0 usulan)
**Sebagai** Finance, **saya ingin** memuat RAB proyek per kategori pekerjaan, **agar** setiap belanja proyek dapat dibandingkan dengan anggarannya.

- **AC-PU-032a** (P1, bersama FR-PU-030)**:** Given RAB Struktur beton Rp 500.000.000, pemakaian sebelum go-live Rp 120.000.000, SPK Rp 150.000.000, dan PO Rp 130.000.000, when sisa RAB dibuka, then terbaca Rp 100.000.000.
- **AC-PU-032b** (P1, bersama FR-PU-030)**:** Given SPK itu sudah dihitung penuh, when tagihan termin Rp 60.000.000 dengan nomor SPK yang sama disetujui, then sisa RAB tidak berubah.
- **AC-PU-032c:** Given project properti, when Purchase Request diajukan tanpa kategori pekerjaan, then ditolak OPS-VAL-054.
- **AC-PU-032d:** Given jumlah kategori Rp 1.450.000.000 dan total file asli Rp 1.500.000.000, when RAB diajukan, then muncul peringatan OPS-VAL-072 dengan selisih Rp 50.000.000 dan RAB tetap terkirim ke DBO (DOC-25 K72).
- **AC-PU-032e:** Given dua PT bekerja di project yang sama, when RAB masing-masing disetujui, then keduanya aktif, dan belanja PT pertama tidak mengurangi RAB PT kedua.
- **AC-PU-032f:** Given SPK Rp 150.000.000, when disimpan tanpa lampiran SPK, atau nilainya diubah tanpa alasan, then ditolak OPS-VAL-073. Setelah alasan diisi, nilai lama dan baru tampil di riwayat.
- **AC-PU-032g:** Given pengguna hanya memegang role penjualan, when membuka alamat layar anggaran langsung, then ditolak ACC-VAL-014.

#### US-PU-033 — Memotong PPh saat membayar kontraktor (FR-PU-033, P0 usulan)
**Sebagai** Finance, **saya ingin** potongan PPh tercatat di pembayaran kontraktor, **agar** tagihan langsung lunas dan jumlah yang harus disetor diketahui.

- **AC-PU-033a:** Given SPK Rp 100.000.000, DP Rp 20.000.000, dan kontraktor ber-SBU kecil, when DP dibayar, then PPh Rp 350.000 dan transfer Rp 19.650.000.
- **AC-PU-033b:** Given termin Rp 40.000.000 dengan potongan DP Rp 8.000.000 dan retensi Rp 2.000.000, when dibayar, then dasar Rp 30.000.000, PPh Rp 525.000, transfer Rp 29.475.000, dan sisa utang usaha tagihan itu nol.
- **AC-PU-033c:** Given sertifikat kontraktor sudah kedaluwarsa pada tanggal bayar, when pembayaran dibuat, then muncul peringatan dan tarif terisi 4%; when tarif diubah tanpa alasan, then ditolak OPS-VAL-056.
- **AC-PU-033d:** Given pembayaran satu bulan, when Daftar PPh dipotong dibuka, then totalnya sama dengan mutasi kredit akun utang PPh PT itu pada bulan yang sama.
- **AC-PU-033e:** Given pembayaran sebelum PPN Rp 123.456.789 dengan tarif 2,65%, when dibayar, then PPh Rp 3.271.605, yaitu 3.271.604,91 dibulatkan ke rupiah terdekat (DOC-25 K91).
- **AC-PU-033f:** Given pembayaran jasa pengawas, when Finance memilih jenis jasa konsultansi konstruksi, then tarif terisi 3,5% bila bersertifikat dan 6% bila tidak (**Usulan**, menunggu tim pajak).
- **AC-PU-033g:** Given kontraktor harus menerima bersih Rp 100.000.000 dengan tarif 4%, when nilai SPK dan tagihannya dicatat Rp 104.166.667 lalu dibayar penuh, then PPh Rp 4.166.667, transfer Rp 100.000.000, dan OPS-VAL-070 tidak muncul (DOC-25 K92; **Perlu konfirmasi** tim pajak).

#### US-PU-034 — Mencatat PPN pembelian dengan benar (FR-PU-034, P0)
**Sebagai** Accountant, **saya ingin** PPN pembelian masuk ke akun yang benar menurut status PKP, **agar** aset pajak dan biaya barang tidak keliru.

- **AC-PU-034a:** Given PT sudah PKP, bahan Rp 120.000.000, dan PPN Rp 13.200.000 dengan faktur pajak, when faktur diverifikasi, then D 2150 Rp 120.000.000, D 1140 Rp 13.200.000 / K 2110 Rp 133.200.000.
- **AC-PU-034b:** Given PT belum PKP dan pembelian yang sama, when barang diterima lalu ditagih, then persediaan Rp 133.200.000, 2150 nol, dan 1140 nol.
- **AC-PU-034c:** Given vendor belum PKP, when faktur dibuat, then PPN terisi nol; when PPN diisi, then muncul peringatan OPS-VAL-076 dan faktur tetap dapat disimpan.
- **AC-PU-034d:** Given PT sudah PKP tetapi nomor faktur pajak kosong, when faktur disimpan, then muncul peringatan; when dilanjutkan, then PPN menjadi biaya.
- **AC-PU-034e:** Given PPN di faktur vendor berbeda dari hitungan sistem, when Accountant memakai angka vendor, then muncul peringatan dan angka vendor yang dijurnal.

#### US-PU-031 — Mengajukan pengeluaran non-PO (FR-PU-031, P0)
**Sebagai** staf/Admin Finance, **saya ingin** mengajukan reimburse, petty cash, dan pembayaran recurring/kontrak (mis. sewa) dalam satu kategori dengan memilih Jenis Biaya, **agar** pengeluaran di luar PO tercatat ke COA yang tepat tanpa diblokir nominal.

- **AC-PU-031a:** Given jenis biaya "Sewa" (berbasis kontrak) Rp 15.000.000 dibayar transfer, when diajukan dengan nomor kontrak dan periode Jan 2027, then tidak ditolak, muncul peringatan karena melebihi estimasi CFG-PU13 (OPS-VAL-045) dengan alasan wajib, dan setelah disetujui GL D beban sewa / K 2110 (menunggu Accounting); when Payment Entry dari vouchernya diposting, then bank 1112.nn baru berkurang (DOC-25 K96).
- **AC-PU-031b:** Given jenis biaya berbasis kontrak tanpa nomor kontrak atau periode, atau kontrak + periode yang sama sudah dibayar, when diajukan, then ditolak (OPS-VAL-046).
- **AC-PU-031c:** Given reimburse jenis biaya "Transport" Rp 200.000 dari uang pribadi, when disetujui, then GL D beban transport / K 2160 dan dilunasi lewat Voucher Pengeluaran.
- **AC-PU-031d (diubah 16 Des 2026):** Given jenis biaya diajukan staf, when SPV menyetujui, then status menunggu DBO sesuai BU/project dokumen; when DBO menyetujui, then Approved; given DBO sendiri yang mengajukan, then langkah DBO disetujui otomatis (DOC-24 WFT-05, D-ORG-19, DOC-25 K4).
- **AC-PU-031e:** Given nilai SPK Rp 100.000.000 sudah dicatat dan tagihan sebelumnya Rp 70.000.000, when tagihan Rp 35.000.000 dengan nomor SPK yang sama diajukan, then muncul peringatan lebih Rp 5.000.000 dan tagihan hanya dapat diajukan setelah alasan diisi (OPS-VAL-070, DOC-25 K66).
- **AC-PU-031f:** Given nomor SPK yang nilainya belum dicatat, when tagihan kontraktor diajukan, then muncul peringatan yang sama; given tagihan sebelumnya dibatalkan, then nilainya tidak ikut dihitung.
- **AC-PU-031g:** Given Finance X mencatat atau terakhir mengubah nilai SPK, when X mengajukan tagihan dengan nomor SPK itu, then muncul OPS-VAL-088, tagihan tetap dapat diajukan, dan tandanya terlihat oleh Kepala Procurement di voucher (DOC-25 K90).
- **AC-PU-031h:** Given setoran pajak dengan kode billing terlampir, when voucher diajukan, then diterima tanpa NTPN; given sudah dibayar dan NTPN belum diunggah, then muncul peringatan OPS-VAL-092 (DOC-25 K94).
- **AC-PU-031i:** Given jenis biaya berbasis kontrak yang tidak meminta periode dan nomor kontraknya sudah pernah ditagih, when tagihan kedua diajukan, then ditolak (OPS-VAL-046, DOC-25 K94).
- **AC-PU-031j:** Given Finance Administrator mematikan syarat "diketahui Procurement" untuk jenis Kontraktor, when belum disetujui Finance Controller, then voucher kontraktor tetap melewati Kepala Procurement; when disetujui, then hanya berlaku untuk pengajuan berikutnya (BR-OPS-051, DOC-25 K96).
- **AC-PU-031k:** Given Finance Administrator mengganti nama atau menonaktifkan jenis biaya, when disimpan, then langsung berlaku; given mengaktifkannya kembali, then menunggu Finance Controller (DOC-25 K96).
- **AC-PU-031l:** Given upah Rp 400.000 dibayar dari kas kecil tanpa voucher, when Admin Logistik memilih Bagi ke unit di Belanja Langsung, then rinciannya tersimpan tanpa jurnal baru (DOC-25 K96).

### I.5 Gudang/Stok (US-ST)

#### US-ST-001 — Mengelola gudang per PT (FR-ST-001, P0)
**Sebagai** Stock Manager, **saya ingin** gudang berbentuk pohon milik satu PT dengan akun dan project yang diizinkan, **agar** stok selalu tercatat di lokasi dan PT yang benar.

- **AC-ST-001a:** Given gudang grup `C1A-SEMUA`, when dipilih di dokumen, then ditolak (OPS-VAL-005).
- **AC-ST-001b:** Given gudang `C1A-UTAMA` hanya mengizinkan project C1 dan C2, when dokumen project lain memakainya, then ditolak (OPS-VAL-028).

#### US-ST-002 — Mencatat buku stok append-only (FR-ST-002, P0)
**Sebagai** auditor, **saya ingin** setiap mutasi tercatat sebagai baris buku stok yang tidak dapat diubah, **agar** saldo stok dapat ditelusuri.

- **AC-ST-002a:** Given DN 60 BTL di-submit, when kartu stok dibuka, then ada satu baris −60 dengan saldo qty dan nilai setelah transaksi untuk kunci item + gudang + project.
- **AC-ST-002b:** Given DN itu dibatalkan, then ada baris pembalik +60 dan baris asal tetap ada; UPDATE/DELETE langsung ke STOCK_LEDGER_ENTRY ditolak (NFR-OPS-09).

#### US-ST-003 — Menerima barang di luar pembelian (FR-ST-003, P0)
**Sebagai** staf gudang, **saya ingin** mencatat penerimaan lain (hibah, temuan) dengan alasan, **agar** stok dan GL tetap sama.

- **AC-ST-003a:** Given barang hibah 10 PCS @ Rp 20.000, when di-submit, then D 1150 / K akun lawan Stock Entry Type (default 5230) Rp 200.000.
- **AC-ST-003b:** Given alasan kosong, when di-submit, then ditolak.

#### US-ST-004 — Mencatat pemakaian barang operasional (FR-ST-004, P0)
**Sebagai** staf unit, **saya ingin** mencatat pemakaian barang untuk operasional project, **agar** beban per project tercatat pada nilai rata-rata bergerak.

- **AC-ST-004a:** Given 5 BTL pembersih @ Rp 12.000 dipakai di "Project A1 (GYM)", when di-submit, then D 5210 / K 1150 Rp 60.000 project A1.
- **AC-ST-004b:** Given saldo kurang dari qty pemakaian, when di-submit, then ditolak (OPS-VAL-017).

#### US-ST-005 — Memindahkan barang antargudang project sama (FR-ST-005, P0)
**Sebagai** staf gudang, **saya ingin** memindahkan barang antargudang PT yang sama tanpa jurnal bila akunnya sama, **agar** GL tidak dibebani jurnal yang saling meniadakan.

- **AC-ST-005a:** Given transfer 20 BTL `C1A-UTAMA` → `C1A-KANTIN`, keduanya akun 1150 dan project C1, when di-submit, then terbentuk dua SLE dan tidak ada voucher.
- **AC-ST-005b:** Given akun persediaan kedua gudang berbeda, when di-submit, then voucher D akun tujuan / K akun asal terbentuk.

#### US-ST-006 — Memindahkan barang antar-project dalam satu PT (FR-ST-006, P0)
**Sebagai** Finance Project, **saya ingin** transfer beda project memakai akun 1190, **agar** setiap project tetap seimbang (BR-017).

- **AC-ST-006a:** Given transfer 20 BTL @ Rp 3.200 dari project C1 ke project C2 di PT C1a, when di-submit, then project C1 D 1190 / K 1150 Rp 64.000 dan project C2 D 1150 / K 1190 Rp 64.000.
- **AC-ST-006b:** Given perpindahan project dalam gudang yang sama `C1A-UTAMA`, when di-submit sebagai Stock Entry transfer project, then saldo kunci (MNM-0001, C1A-UTAMA, C1) berkurang dan (MNM-0001, C1A-UTAMA, C2) bertambah dengan jurnal 1190 yang sama.

#### US-ST-007 — Memindahkan barang antar-PT (FR-ST-007, P1)
**Sebagai** Stock Manager, **saya ingin** transfer antar-PT otomatis membentuk dokumen dan jurnal pasangan di PT tujuan, **agar** buku kedua PT seimbang tanpa input ganda.

- **AC-ST-007a:** Given 10 PCS @ Rp 50.000 dari `C1A-UTAMA` (PT C1a, project C1) ke `C1B-UTAMA` (PT C1b, project C1), when di-submit pemegang `stock_transfer.intercompany`, then PT C1a D 1130 (PT lawan C1b) / K 1150 Rp 500.000 dan PT C1b D 1150 / K 2140 (PT lawan C1a) Rp 500.000, kedua dokumen bertaut dalam satu transaksi tanpa persetujuan PT C1b (D-ORG-18, OQ-OPS-18).
- **AC-ST-007b:** Given gudang tujuan bukan milik PT tujuan atau project tidak ditugaskan ke PT tujuan, then ditolak (OPS-VAL-029); given dokumen dibatalkan, then kedua sisi dibalik bersama.

#### US-ST-009 — Melakukan opname (FR-ST-009, P0)
**Sebagai** Stock Manager, **saya ingin** opname dengan snapshot qty sistem, alasan selisih, dan persetujuan oleh selain penghitung, **agar** selisih stok tercatat dan terkendali.

- **AC-ST-009a:** Given sistem 100, hitung 97 @ Rp 3.200, alasan "Hilang", when disetujui, then D 5230 / K 1150 Rp 9.600.
- **AC-ST-009b:** Given selisih tanpa alasan, then ditolak (OPS-VAL-032); given penghitung menyetujui sendiri, then ditolak (ACC-VAL-013, OPS-SOD-05).
- **AC-ST-009c (16 Des 2026):** Given hitung diajukan petugas gudang, when kepala gudang (`stock_reconciliation.verify`) memverifikasi, then status Pending Approval dan belum ada jurnal; when Manager Accounting (`ACCOUNTING_MANAGER`) menyetujui, then jurnal terposting; given selisih > CFG-ST08, then menunggu CONTROLLER (DOC-24 WFT-07, DOC-25 K77).

#### US-ST-010 — Membekukan gudang dan hitung buta (FR-ST-010, P1)
**Sebagai** Stock Manager, **saya ingin** membekukan gudang dan menyembunyikan qty sistem dari penghitung, **agar** hasil hitung objektif.

- **AC-ST-010a:** Given gudang `A1-UTAMA` dibekukan (CFG-ST05), when DN ke gudang itu di-submit, then ditolak (OPS-VAL-032).
- **AC-ST-010b:** Given hitung buta aktif, when penghitung membuka lembar hitung, then kolom qty sistem tidak tampil.

#### US-ST-011 — Mencegah stok negatif (FR-ST-011, P0)
**Sebagai** Finance Controller, **saya ingin** stok tidak boleh negatif pada tanggal posting maupun sesudahnya, **agar** valuasi tetap benar.

- **AC-ST-011a:** Given saldo 10 pada 5 Des dan DN 8 pada 6 Des, when pemakaian 5 bertanggal 4 Des di-submit, then ditolak (OPS-VAL-017) karena saldo 6 Des menjadi −3.
- **AC-ST-011b:** Given 50 DN paralel atas saldo 10, when diproses, then tepat 10 unit keluar dan sisanya ditolak (NFR-OPS-01).

#### US-ST-012 — Melacak batch dan kedaluwarsa (FR-ST-012, P1)
**Sebagai** staf gudang, **saya ingin** barang ber-batch wajib bernomor batch, **agar** kedaluwarsa dapat dipantau.

- **AC-ST-012a:** Given barang ber-batch, when PR tanpa nomor batch di-submit, then ditolak (OPS-VAL-030).
- **AC-ST-012b:** Given batch kedaluwarsa dan CFG-ST06 = Peringatan, when dipakai, then dokumen diterima dengan peringatan.

#### US-ST-013 — Pesan ulang otomatis (FR-ST-013, P1)
**Sebagai** staf purchasing, **saya ingin** MR Draft terbentuk otomatis saat proyeksi stok di bawah titik pesan ulang, **agar** stok tidak habis.

- **AC-ST-013a:** Given titik pesan ulang 50 dan proyeksi 40, when job harian berjalan, then satu MR Draft dengan qty pesan ulang dibuat dan notifikasi dikirim.
- **AC-ST-013b:** Given MR terbuka untuk item dan gudang yang sama sudah ada, when job berjalan lagi, then tidak ada MR baru.

#### US-ST-014 — Mengelola barang pinjaman (FR-ST-014, P1)
**Sebagai** staf unit gym, **saya ingin** handuk dan kunci loker dicatat di gudang khusus, **agar** kerusakan dan kehilangan tercatat sebagai beban.

- **AC-ST-014a:** Given 5 handuk rusak di `A1-PINJAMAN`, when Stock Entry Pemakaian alasan "Rusak" di-submit, then stok berkurang 5 dan beban tercatat ke project A1.
- **AC-ST-014b:** Given saldo `A1-PINJAMAN`, when laporan saldo stok dibuka, then gudang tampil terpisah dari gudang dagang.

#### US-ST-016 — Membagi bahan bangunan ke unit (FR-ST-016, P0)
**Sebagai** admin logistik, **saya ingin** membagi bahan yang sudah dipakai ke unit yang dibangun, **agar** biaya bahan setiap unit dapat dihitung.

- **AC-ST-016a:** Given pemakaian semen 100 sak @ Rp 60.000 sudah Submitted, when saya membagi 60 ke unit A1 dan 40 ke unit A2, then biaya bahan A1 bertambah Rp 3.600.000 dan A2 Rp 2.400.000, sedangkan stok dan voucher tidak berubah.
- **AC-ST-016b:** Given pembagian itu, when saya memindahkan 10 sak dari A1 ke A2 tanpa alasan, then ditolak OPS-VAL-048; when alasan diisi, then pembagian berubah dan yang lama tetap terlihat di riwayat.
- **AC-ST-016c:** Given masih ada pemakaian yang belum dibagi, when checklist tutup buku dijalankan, then CL-13 menampilkan peringatan dan daftarnya, dan periode tetap dapat ditutup.

### I.6 Inventory (US-IN)

#### US-IN-001 — Menilai stok dengan rata-rata bergerak (FR-IN-001, P0)
**Sebagai** accountant, **saya ingin** nilai stok dihitung rata-rata bergerak per item + gudang + project, **agar** HPP dan saldo 1150 per project benar.

- **AC-IN-001a:** Given saldo 100 @ Rp 3.000, when masuk 50 @ Rp 3.600, then rate menjadi Rp 3.200 dan DN 60 bernilai Rp 192.000.
- **AC-IN-001b:** Given `MNM-0001` di `C1A-UTAMA` punya saldo project C1 @ Rp 3.200 dan project C2 @ Rp 3.500, when DN project C2, then rate yang dipakai Rp 3.500.

#### US-IN-002 — Menilai barang tertentu dengan FIFO (FR-IN-002, P1)
**Sebagai** Finance Admin, **saya ingin** memilih FIFO untuk barang tertentu sebelum transaksi pertama, **agar** barang yang harganya fluktuatif dinilai sesuai lapisan.

- **AC-IN-002a:** Given layer 100 @ 3.000 dan 50 @ 3.600, when keluar 120, then HPP = 100 × 3.000 + 20 × 3.600 = Rp 372.000.
- **AC-IN-002b:** Given barang sudah punya transaksi, when metode valuasi diubah, then ditolak (OPS-VAL-003).

#### US-IN-003 — Mengakui HPP saat barang keluar (FR-IN-003, P0)
**Sebagai** Finance Controller, **saya ingin** HPP diakui saat DN dan disimpan per baris, **agar** laba kotor dapat dihitung tanpa olahan manual.

- **AC-IN-003a:** Given DN 60 BTL rate Rp 3.200, when SI dibuat, then laporan laba kotor baris itu = pendapatan − Rp 192.000.
- **AC-IN-003b:** Given SI dibuat dari DN, when diposting, then SI tidak membentuk jurnal HPP kedua.

#### US-IN-004 — Membukukan persediaan secara perpetual (FR-IN-004, P0)
**Sebagai** accountant, **saya ingin** setiap mutasi bernilai membentuk jurnal dalam transaksi yang sama, **agar** GL persediaan selalu sama dengan buku stok.

- **AC-IN-004a:** Given periode Desember PT C1a ditutup, when DN bertanggal 5 Des di-submit, then ditolak dengan ACC-VAL-003 (OPS-VAL-037), dokumen tetap Draft, dan tidak ada SLE tersimpan.
- **AC-IN-004b:** Given DN berhasil, then voucher tertaut ke DN berstatus Posted tanpa approval voucher (BR-OPS-012) dan setiap baris bertanda PT C1a dan project C1.

#### US-IN-005 — Menentukan akun persediaan otomatis (FR-IN-005, P0)
**Sebagai** Finance Admin, **saya ingin** akun persediaan dan HPP/beban ditentukan bertingkat, **agar** transaksi tidak gagal karena akun kosong.

- **AC-IN-005a:** Given gudang `C1A-UTAMA` tanpa akun dan default PT 1150, when PR di-submit, then akun persediaan 1150.
- **AC-IN-005b:** Given tidak ada akun di semua tingkat, when di-submit, then ditolak (OPS-VAL-033).

#### US-IN-006 — Repost transaksi mundur tanggal (FR-IN-006, P0)
**Sebagai** Stock Manager, **saya ingin** valuasi dihitung ulang otomatis saat ada transaksi mundur tanggal, **agar** HPP tetap benar tanpa mengubah GL lama.

- **AC-IN-006a:** Given PR bertanggal 3 Des disisipkan setelah DN 5 Des, when repost selesai, then rate DN berubah, jurnal penyesuaian D/K 5120 dan 1150 sebesar selisih diposting dengan rujukan DN, dan status repost "Selesai".
- **AC-IN-006b:** Given repost mengenai periode tertutup, then repost dihentikan dan dilaporkan ke Controller (BR-OPS-022); given transaksi mundur lebih dari CFG-ST07 (7 hari) tanpa `stock.backdate`, then ditolak (OPS-VAL-031).

#### US-IN-007 — Menyesuaikan selisih harga faktur (FR-IN-007, P1)
**Sebagai** accountant, **saya ingin** selisih harga PI terhadap PR dalam toleransi disesuaikan ke persediaan dan HPP, **agar** nilai stok mencerminkan harga faktur.

- **AC-IN-007a:** Given PR 60 @ 50.000, PI @ 50.500, sisa stok 20, when PI diposting, then 1150 naik Rp 10.000 dan 5120 Rp 20.000.
- **AC-IN-007b:** Given selisih di luar CFG-PU06, when PI diverifikasi, then ditolak (OPS-VAL-020).

#### US-IN-008 — Merekonsiliasi persediaan dengan GL (FR-IN-008, P0)
**Sebagai** Controller, **saya ingin** membandingkan nilai buku stok dengan saldo GL per PT, akun, dan project, **agar** selisih ditemukan sebelum tutup buku.

- **AC-IN-008a:** Given semua dokumen Posted, when laporan dijalankan per 31 Des, then nilai buku stok = saldo GL 1150 per project; selisih ≠ 0 ditandai.
- **AC-IN-008b:** Given ada selisih atau repost gagal, when checklist tutup periode dibuka, then butir rekonsiliasi persediaan tampil sebagai peringatan dan periode tetap dapat ditutup (DOC-25 K11).

#### US-IN-009 — Melihat kartu dan saldo stok (FR-IN-009, P0)
**Sebagai** Stock Manager, **saya ingin** melihat kartu stok dan saldo per gudang, PT, project, dan item dengan drill-down, **agar** setiap angka dapat ditelusuri ke dokumen dan voucher.

- **AC-IN-009a:** Given filter PT C1a, project C1, `MNM-0001`, when dibuka, then tampil saldo awal, mutasi, dan saldo akhir yang sama dengan STOCK_BALANCE.
- **AC-IN-009b:** Given pengguna scope BU 3, when meminta kartu stok PT C1a project C1 (BU 2), then ditolak (NFR-017); filter per PT/project/BU mengikuti D-ORG-17.

#### US-IN-010 — Melihat laba kotor (FR-IN-010, P1)
**Sebagai** Kepala BU, **saya ingin** laba kotor per barang, pelanggan, project, dan PT, **agar** kinerja penjualan dapat dinilai.

- **AC-IN-010a:** Given SI 60 BTL @ 5.000 dan HPP Rp 192.000, then laba kotor Rp 108.000 (36%).
- **AC-IN-010b:** Given retur 5 BTL, then pendapatan dan HPP retur mengurangi laba kotor periode retur.

#### US-IN-011 — Memantau umur stok (FR-IN-011, P1)
**Sebagai** Stock Manager, **saya ingin** melihat barang lambat bergerak berdasarkan tanggal masuk, **agar** stok mati dapat ditindaklanjuti.

- **AC-IN-011a:** Given barang masuk 200 hari lalu tanpa keluar, then tampil di kelompok > 180 hari.
- **AC-IN-011b:** Given filter gudang `C1A-UTAMA`, then hanya stok gudang itu yang dikelompokkan.

#### US-IN-012 — Menjaga presisi qty dan nilai (FR-IN-012, P0)
**Sebagai** accountant, **saya ingin** qty mengikuti aturan UOM dan nilai disimpan dengan presisi tetap, **agar** tidak ada selisih pembulatan tersembunyi.

- **AC-IN-012a:** Given UOM PCS bilangan bulat, when qty 1,5 PCS, then ditolak (OPS-VAL-016).
- **AC-IN-012b:** Given nilai baris dihitung, then disimpan decimal(24,6) dan dibulatkan lewat library bersama sesuai parameter initial setup (FR-037); selisih pembulatan voucher ke akun round-off Company 5240.

### I.7 Penjualan unit properti (US-PROP)

Disetujui pengguna 28 Des 2026 (DOC-25 K54). Sumbernya FR-PROP di [Property Modul 01](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/Property%20Modul/01-Rancangan-Modul-Properti.md), dan desainnya DOC-09 FD-45–FD-47. Nomor cerita di seri ini berurutan sendiri dan **tidak** mengikuti nomor FR-PROP. Contoh memakai unit C/05 seharga Rp 285.000.000 tunai atau Rp 300.000.000 dicicil 12 bulan, belum termasuk pajak. Kasus ujinya UAT-PROP di Property Modul 01 §10.

#### US-PROP-01 — Memuat daftar unit (FR-PROP-09, P0)
**Sebagai** admin properti, **saya ingin** memuat daftar unit dan melihat statusnya di satu tempat, **agar** unit yang ditawarkan Sales selalu sama dengan catatan.

- **AC-PROP-01a:** Given file berisi 50 unit dan satu nomor unit ganda, when mode uji dijalankan, then baris yang ganda ditunjuk dan belum ada unit yang tersimpan.
- **AC-PROP-01b:** Given unit C/05 sudah dibooking, when file lama diimpor ulang, then status dan harga C/05 tidak berubah.
- **AC-PROP-01c:** Given unit C/05 sedang di-keep, when Stok Unit dibuka, then sisa masa keep dan nama Sales tampil.

#### US-PROP-02 — Menyetujui proyek sebelum unitnya dijual (FR-PROP-31, P0)
**Sebagai** DBO, **saya ingin** memeriksa dan menyetujui proyek sekali di awal, **agar** Sales hanya menjual unit yang sudah siap.

- **AC-PROP-02a:** Given proyek belum disetujui, when Sales melakukan keep, then ditolak OPS-VAL-058.
- **AC-PROP-02b:** Given Tahap 1 sedang dijual, when Tahap 2 diajukan, then unit Tahap 1 tetap dapat dibooking dan unit Tahap 2 baru tersedia setelah disetujui.
- **AC-PROP-02c:** Given harga terendah atau HPP anggaran satu tipe belum diisi, when proyek diajukan, then DBO melihat peringatan dan tetap dapat menyetujui. Tipe yang HPP anggarannya kosong belum dapat dijual (AC-PROP-02e).
- **AC-PROP-02d:** Given harga daftar satu tipe di bawah HPP anggaran, when proyek disetujui DBO, then unit tipe itu berstatus ditahan sampai harganya dinaikkan, dan tipe lain dapat dijual (**Usulan**, DOC-25 K82).
- **AC-PROP-02e:** Given proyek sudah disetujui dan HPP anggaran satu tipe belum diisi, when Sales melakukan keep atau booking unit tipe itu, then ditolak OPS-VAL-078; when Finance proyek mengisi HPP dan DBO menyetujuinya, then unit itu dapat di-keep (DOC-25 K83).
- **AC-PROP-02f:** Given titik impas satu tipe belum diisi, atau lebih kecil dari HPP anggaran, when proyek diajukan, then muncul OPS-VAL-086 dan proyek tetap dapat disetujui (DOC-25 K89).
- **AC-PROP-02g:** Given P-22 mati, when unit kavling tanpa rumah hendak di-keep, then ditolak OPS-VAL-089; when pembeli lama unit itu dimuat sebagai pembeli berjalan, then diterima (DOC-25 K91).

#### US-PROP-03 — Mengubah harga lewat pengajuan (FR-PROP-35, P0)
**Sebagai** admin properti, **saya ingin** mengajukan perubahan harga untuk beberapa unit sekaligus, **agar** harga baru berlaku setelah disetujui tanpa mengganggu pembeli yang sudah ada.

- **AC-PROP-03a:** Given proyek sudah disetujui, when harga unit diubah langsung, then ditolak OPS-VAL-061.
- **AC-PROP-03b:** Given pengajuan naik dari Rp 285.000.000 ke Rp 295.000.000 untuk dua unit dan satu di antaranya sudah dibooking, when DBO menyetujui, then unit kosong menjadi Rp 295.000.000 dan pembeli yang booking tetap Rp 285.000.000.
- **AC-PROP-03c:** Given DBO membuat pengajuan sendiri, when ia menyetujuinya, then ditolak ACC-VAL-013.
- **AC-PROP-03d:** Given HPP anggaran Rp 200.000.000, when harga unit diajukan turun menjadi Rp 195.000.000, then ditolak OPS-VAL-077 dan pengajuan tidak terkirim.
- **AC-PROP-03e:** Given titik impas Rp 221.052.632, when harga unit diajukan turun menjadi Rp 215.000.000, then DBO melihat OPS-VAL-085 dan tetap dapat menyetujui (DOC-25 K89).

#### US-PROP-04 — Melakukan keep dan booking dari HP (FR-PROP-21, P0)
**Sebagai** Sales, **saya ingin** mengunci unit untuk pembeli langsung dari lokasi, **agar** unit yang sama tidak terjual dua kali.

- **AC-PROP-04a:** Given dua Sales menekan Booking untuk unit C/05 pada saat yang sama, then satu berhasil dan yang lain ditolak OPS-VAL-058.
- **AC-PROP-04b:** Given masa keep habis dan PPJB belum diajukan, when job pelepasan berjalan, then unit kembali tersedia dan uangnya tetap di 2121.
- **AC-PROP-04c:** Given penjualan milik Sales lain, when saya membuka Penjualan Unit, then nama, telepon, dan dokumen pembelinya tidak tampil.
- **AC-PROP-04d:** Given booking habis 19 April 2027 dan P-02 = 14 hari, when Supervisor Lokasi menekan Perpanjang dengan alasan, then batasnya menjadi 3 Mei 2027, harganya tetap, dan riwayatnya mencatat batas lama, batas baru, serta alasannya (DOC-25 K90).
- **AC-PROP-04e:** Given booking itu sudah diperpanjang satu kali dan P-21 = 1, when diperpanjang lagi, then ditolak OPS-VAL-087.
- **AC-PROP-04f:** Given Supervisor Lokasi tercatat sebagai penjual unit itu, when ia memperpanjang, then ditolak ACC-VAL-013 (SOD-17); when DBO memperpanjang, then diterima.
- **AC-PROP-04g:** Given keep sudah diperpanjang satu kali, when naik ke booking, then booking memakai masa P-02 yang baru dan boleh diperpanjang satu kali (**Usulan**).

#### US-PROP-05 — Menyusun jadwal bayar (FR-PROP-03, P0)
**Sebagai** admin properti, **saya ingin** memperoleh jadwal bayar otomatis dari cara bayar yang dipilih, **agar** pembeli dan Finance memakai angka yang sama.

- **AC-PROP-05a:** Given harga cicilan 12 bulan Rp 300.000.000, booking fee Rp 5.000.000, dan DP 20%, when jadwal dibuat, then DP tersisa Rp 55.000.000 dan ada 12 angsuran Rp 20.000.000.
- **AC-PROP-05b:** Given pembeli masih booking, when cara bayar diganti ke tunai, then harga menjadi Rp 285.000.000 dan jadwalnya dihitung ulang.
- **AC-PROP-05c:** Given PPJB sudah diajukan, when cara bayar diganti langsung, then ditolak dan pengguna diarahkan ke addendum.
- **AC-PROP-05d:** Given harga tunai Rp 285.000.000, P-15 = 80%, dan daftar periksa PPJB belum lengkap, when jadwal atau uang masuk melebihi Rp 228.000.000 tanpa PPN, then muncul OPS-VAL-090 dan uangnya tetap dicatat (DOC-25 K91).
- **AC-PROP-05e:** Given P-15 = 80%, when diubah menjadi 90%, then ditolak OPS-VAL-074; when diubah menjadi 70%, then diterima.

#### US-PROP-06 — Mengajukan diskon (FR-PROP-22, P0)
**Sebagai** Sales, **saya ingin** mengajukan diskon untuk satu pembeli selama masih keep, **agar** potongan harga punya alasan dan penyetuju.

- **AC-PROP-06a:** Given diskon menunggu DBO, when saya menaikkan keep ke booking, then ditolak OPS-VAL-059.
- **AC-PROP-06b:** Given diskon diajukan DBO dengan alasan, when dikirim, then langsung disetujui atas nama DBO dan Accounting diberi tahu.
- **AC-PROP-06c:** Given harga setelah diskon di bawah harga terendah, when DBO membuka pengajuan, then peringatan dan selisihnya tampil dan DBO tetap dapat memutuskan.
- **AC-PROP-06d:** Given HPP anggaran Rp 200.000.000, when harga setelah diskon Rp 195.000.000 diajukan oleh Sales atau DBO, then ditolak OPS-VAL-077; when harganya Rp 200.000.000, then pengajuan terkirim.
- **AC-PROP-06e:** Given pembeli berjalan di unit yang HPP anggarannya belum diisi, when diskon baru diajukan, then ditolak OPS-VAL-078 (**Usulan**, DOC-25 K83).
- **AC-PROP-06f:** Given HPP anggaran Rp 200.000.000 dan titik impas Rp 221.052.632, when harga setelah diskon Rp 215.000.000 diajukan, then DBO melihat "di bawah titik impas Rp 6.052.632, penjualan ini rugi" dan tetap dapat memutuskan (DOC-25 K89).
- **AC-PROP-06g:** Given harga terendah tunai Rp 262.500.000, kenaikan cicilan Rp 15.000.000, dan harga terendah cicilannya kosong, when cicilan didiskon menjadi Rp 270.000.000, then peringatan membandingkannya dengan Rp 277.500.000.

#### US-PROP-07 — Mengajukan PPJB dan addendum (FR-PROP-22, P0)
**Sebagai** admin properti, **saya ingin** mengajukan PPJB untuk diperiksa Finance proyek lalu menandainya ditandatangani, **agar** kontrak dan pembukuannya berubah bersamaan.

- **AC-PROP-07a:** Given PPJB belum diperiksa Finance proyek, when saya menandainya ditandatangani, then ditolak OPS-VAL-059.
- **AC-PROP-07b:** Given uang masuk Rp 5.000.000 dan PPJB sudah diperiksa, when ditandai ditandatangani, then D 2121 / K 2122 Rp 5.000.000 dan unit berstatus SOLD.
- **AC-PROP-07c:** Given PPJB sudah ditandatangani, when harga perlu berubah, then perubahan berlaku setelah addendum disetujui DBO dan nilai lamanya tetap terlihat.
- **AC-PROP-07d:** Given pembeli booking diganti saudaranya dan bukti setor pajaknya belum ada, when DBO menyetujui, then pengajuan menunggu bukti pajak, nama lama tetap berlaku, dan cicilan atas nama lama tetap dapat diterima; when Finance proyek memverifikasi tanpa bukti, then ditolak OPS-VAL-081 (DOC-25 K86).
- **AC-PROP-07e:** Given alasannya koreksi ejaan nama, when DBO menyetujui, then nama baru langsung berlaku tanpa bukti pajak.
- **AC-PROP-07f:** Given uang masuk Rp 60.000.000 dan unit tujuan di project yang sama seharga Rp 330.000.000, when pindah unit disetujui DBO, then sisa tagihan Rp 270.000.000, unit lama kembali tersedia, dan tidak ada jurnal baru.
- **AC-PROP-07g:** Given unit tujuan milik PT atau project lain, when pindah unit diajukan, then ditolak OPS-VAL-082.
- **AC-PROP-07h:** Given sisa Rp 240.000.000 dalam 12 bulan, when addendum memperpanjangnya menjadi 24 bulan dengan harga tetap, then angsurannya Rp 10.000.000 tanpa peringatan; when harganya ikut dinaikkan, then DBO melihat OPS-VAL-091 (DOC-25 K91).

#### US-PROP-08 — Memeriksa bukti bayar (FR-PROP-23, P0)
**Sebagai** Finance proyek, **saya ingin** memeriksa bukti bayar lalu menerima, menolak, atau membetulkannya, **agar** hanya uang yang benar-benar masuk yang mengurangi tagihan.

- **AC-PROP-08a:** Given bukti Rp 20.000.000 belum diperiksa, then tagihan tetap dan belum ada voucher.
- **AC-PROP-08b:** Given saya mengunggah bukti itu sendiri, when saya menerimanya, then ditolak ACC-VAL-013.
- **AC-PROP-08c:** Given tagihan Rp 20.000.000 dibayar Rp 25.000.000, when bukti diterima, then angsuran berikutnya tersisa Rp 15.000.000.
- **AC-PROP-08d:** Given satu transfer Rp 10.000.000 untuk C/05 dan C/06, when bukti di tiap unit berisi Rp 5.000.000 dan nilai transfer Rp 10.000.000, then keduanya diterima tanpa peringatan bukti mirip; when bagian C/06 diisi Rp 6.000.000, then muncul OPS-VAL-064.
- **AC-PROP-08e:** Given bukti dengan nominal, tanggal, dan pengirim yang sama sudah ada, when bukti kedua diunggah, then muncul OPS-VAL-064 dan bukti tetap dapat dikirim.
- **AC-PROP-08f:** Given Rp 5.000.000 milik C/07 sudah diterima di C/05 yang PPJB-nya ditandatangani, when penerimaan dibatalkan dengan alasan, then D 2122 / K Bank Rp 5.000.000, saldo 2121 tidak berubah, dan bukti kembali ke antrean.
- **AC-PROP-08g:** Given penerimaan dibatalkan tanpa alasan, then ditolak OPS-VAL-063.
- **AC-PROP-08h:** Given PT sudah PKP, PPN dipungut 11%, dan PPJB sudah ditandatangani, when bukti Rp 61.050.000 diterima, then D Bank Rp 61.050.000 / K 2122 Rp 55.000.000 / K 2130 Rp 6.050.000 (DOC-25 K71).
- **AC-PROP-08i:** Given perlakuan PPN ditanggung pemerintah, when bukti Rp 55.000.000 diterima, then K 2122 Rp 55.000.000 tanpa baris 2130, dan penerimaannya tetap muncul di laporan PPN.
- **AC-PROP-08j:** Given peraturan PPN rumah 2027 belum terbit, when tipe unit diisi, then "ditanggung pemerintah" tidak ada di pilihan isian awal; when Finance proyek memilihnya di satu penjualan, then tersimpan setelah syaratnya diperiksa (DOC-25 K90).

#### US-PROP-09 — Membatalkan pembelian unit (FR-PROP-25, P0)
**Sebagai** admin properti, **saya ingin** mengajukan pembatalan sampai uang pembeli dikembalikan, **agar** unit dapat dijual lagi dan pengembaliannya jelas.

- **AC-PROP-09a:** Given uang masuk Rp 5.000.000 dan PPJB belum ditandatangani, when pembeli batal sendiri dan Supervisor Lokasi menyetujui, then potongan usulan Rp 1.000.000 dan yang dikembalikan Rp 4.000.000.
- **AC-PROP-09b:** Given uang masuk Rp 60.000.000 dari harga Rp 300.000.000 dan PPJB sudah ditandatangani, when pembeli lalai dan DBO menyetujui, then potongan usulan Rp 30.000.000 dan yang dikembalikan Rp 30.000.000.
- **AC-PROP-09c:** Given masih ada bukti yang belum diperiksa, when pembatalan diajukan, then ditolak sampai bukti itu diterima atau ditolak.
- **AC-PROP-09d:** Given uang Rp 5.000.000 ditransfer sebelum unit lepas tetapi buktinya baru dikirim sesudahnya, when unit masih kosong, then pembeli dapat booking lagi dan uangnya dibawa; when unit sudah diambil orang lain, then ia memilih unit lain atau uangnya dikembalikan penuh.
- **AC-PROP-09e:** Given uang masuk Rp 60.000.000 ditambah PPN Rp 6.600.000 dan potongan Rp 30.000.000, when pengembalian dibuat, then yang ditransfer Rp 33.300.000 dan 2130 berkurang Rp 3.300.000 (DOC-25 K71).
- **AC-PROP-09f:** Given PPJB sudah ditandatangani dan pembeli tidak membayar lebih dari 90 hari, when batal diajukan dengan alasan menunggak, surat peringatan terakhir, surat perusahaan, dan bukti kirim keduanya, then pengajuan masuk ke DBO tanpa surat dari pembeli (DOC-25 K88).
- **AC-PROP-09g:** Given bukti kirimnya belum dilampirkan, when diajukan, then ditolak OPS-VAL-083.
- **AC-PROP-09h:** Given tunggakan tertua baru 70 hari, when diajukan dengan lampiran lengkap, then muncul OPS-VAL-084 dan pengajuan tetap dapat dikirim.
- **AC-PROP-09i:** Given yang kembali Rp 85.000.000 dan rekening pembeli tidak dapat dihubungi, when pembatalan sudah disetujui, then Rp 85.000.000 tetap tercatat di 2122 atas nama pembeli dan tidak menjadi pendapatan.
- **AC-PROP-09j:** Given unit wisata dibatalkan, when Finance proyek membuka pembatalannya, then usulan potongan kosong, dan ia mengisi angka beserta pasal PPJB-nya sebelum pengembalian dibuat (DOC-25 K91).
- **AC-PROP-09k:** Given rumah batal sebelum PPJB dan yang harus dikembalikan Rp 30.000.000, when uangnya belum ditransfer pada hari ke-40 sejak surat batal, then SCR-72 menampilkan telat 10 hari dengan perkiraan denda Rp 300.000, dan tidak ada jurnal yang terbentuk (DOC-25 K95).
- **AC-PROP-09l:** Given rumah batal setelah PPJB, when uangnya belum ditransfer pada hari ke-40, then sistem menampilkan lewat target 10 hari tanpa perkiraan denda.

#### US-PROP-10 — Mencocokkan uang pembeli dengan buku besar (FR-PROP-30, FR-PROP-42, P0)
**Sebagai** Finance proyek, **saya ingin** memuat pembeli lama dan membandingkan uang tiap pembeli dengan buku besar, **agar** saldo awal benar dan selisih cepat ditemukan.

- **AC-PROP-10a:** Given pembeli lama dengan uang masuk Rp 60.000.000, when dimuat sebagai data awal, then tidak ada voucher baru dan jadwal bayarnya tampil seperti penjualan biasa.
- **AC-PROP-10b:** Given total uang pembeli Rp 500.000.000 dan saldo 2121 ditambah 2122 Rp 495.000.000, when laporan dibuka, then selisih Rp 5.000.000 tampil.
- **AC-PROP-10c:** Given PPN dipungut, when laporan uang pembeli dibuka, then yang dibandingkan dengan 2121 dan 2122 adalah nilai tanpa PPN, dan PPN-nya ada di laporan PPN uang pembeli.
- **AC-PROP-10d:** Given angsuran Rp 20.000.000 dibayar Rp 15.000.000, when lewat jatuh tempo, then sisa Rp 5.000.000 tampil di umur tagihan.
- **AC-PROP-10e:** Given pembeli lama sudah membayar DP Rp 60.000.000 dan satu angsuran Rp 20.000.000 dari harga Rp 300.000.000, when dimuat, then kedua baris itu tampil lunas, sisanya Rp 220.000.000, dan tidak ada tanda menunggak.
- **AC-PROP-10f:** Given pembeli lama masih booking dengan uang Rp 5.000.000 di saldo awal 2121, when PPJB-nya ditandatangani 10 April, then sistem menjurnal D 2121 / K 2122 Rp 5.000.000.
- **AC-PROP-10g:** Given jumlah angsuran Rp 290.000.000 sedangkan harganya Rp 300.000.000, when berkas diajukan, then ditolak OPS-VAL-094; hal yang sama terjadi bila yang dibayar melebihi tagihannya, satu unit punya dua pembeli, atau PPJB tanpa nomor atau tanggal.
- **AC-PROP-10h:** Given 40 unit dengan 12 ditulis TERJUAL dan 28 RENCANA, when DBO menyetujui proyek, then 28 unit menjadi tersedia dan 12 tetap ditahan sampai pembelinya dimuat.
- **AC-PROP-10i:** Given total uang pembeli berbeda dari saldo 2121 atau 2122, when berkas diajukan tanpa alasan, then OPS-VAL-095 meminta alasan; when alasan diisi, then berkas dapat diajukan.
- **AC-PROP-10j:** Given berkas pembeli yang sudah disetujui, when isi yang sama diunggah lagi, then ditolak OPS-VAL-065 (DOC-25 K97).

Uang tunai yang dibayar di lokasi diterima admin yang ditunjuk, diberi kuitansi, dan disetor ke rekening proyek paling lama 1 hari kerja, lalu bukti setornya diunggah (BR-PROP-38; diputuskan tim proyek 31 Des 2026, DOC-25 K98, terbuka untuk koreksi Properti).

### I.8 Alur persetujuan (US-WF)

Berlaku untuk semua dokumen, termasuk voucher. Sumber: DOC-24 §8 dan DOC-09 FD-49 (DOC-25 K62, K73). Tombol tambah langkah dan persetujuan orang kedua diputuskan tim proyek 31 Des 2026, terbuka untuk koreksi PM (K98).

#### US-WF-01 — Mengatur alur lewat daftar langkah (FR-WF-001–006, FR-WF-019, FR-WF-027, P0)
**Sebagai** Finance Administrator, **saya ingin** mengatur penyetuju lewat satu daftar langkah, **agar** alur dapat diubah tanpa developer.

- **AC-WF-01a:** Given alur PO dua langkah, when langkah 3 ditambahkan dengan syarat nilai ≥ Rp 100.000.000 (angka contoh) dan versinya disetujui, then PO baru Rp 120.000.000 melewati tiga langkah dan PO Rp 80.000.000 tetap dua langkah.
- **AC-WF-01b:** Given langkah 1 sampai Rp 5.000.000 dan langkah 2 mulai Rp 10.000.000, when versi diajukan, then ditolak WF-VAL-012 dengan rentang yang kosong.
- **AC-WF-01c:** Given verifikasi Accounting di Voucher Pengeluaran, when langkah itu dihapus, then ditolak WF-VAL-013.
- **AC-WF-01d:** Given dua langkah dipegang orang yang sama, when versi diajukan, then peringatan WF-VAL-014 tampil dan versi tetap dapat diajukan.

#### US-WF-02 — Mengubah batas nilai (FR-WF-005, FR-WF-007, P0)
**Sebagai** Finance Administrator, **saya ingin** mengubah batas nilai di alurnya, **agar** dokumen yang sedang berjalan tidak ikut berubah.

- **AC-WF-02a:** Given PO Rp 8.000.000 sudah diajukan saat batasnya Rp 5.000.000, when batas menjadi Rp 10.000.000, then PO itu tetap memerlukan Kepala Procurement, dan PO Rp 8.000.000 berikutnya selesai di SPV.
- **AC-WF-02b:** Given batas PT GYM ditulis Rp 10.000.000 (angka contoh) di langkah yang sama, when PO Rp 8.000.000 diajukan di PT GYM dan di PT lain, then hanya PO PT lain yang naik ke Kepala Procurement.
- **AC-WF-02c:** Given pengguna membuka Pengaturan Operasional (SCR-56), then batas PO, SPK, dan selisih opname tidak dapat diubah di sana.

#### US-WF-03 — Menyetujui perubahan alur (FR-WF-028, P0)
**Sebagai** Finance Controller, **saya ingin** melihat dan menyetujui perubahan alur, **agar** kewenangan tidak diubah oleh satu orang.

- **AC-WF-03a:** Given versi baru diajukan, when Finance Controller membukanya, then yang berubah dari versi berlaku dan alasannya tampil.
- **AC-WF-03b:** Given pengaju mencoba menyetujui versinya sendiri, then ditolak ACC-VAL-013 (SOD-15).
- **AC-WF-03c:** Given versi dikembalikan dengan alasan, then statusnya kembali DRAFT dan versi lama tetap berlaku.

#### US-WF-04 — Memutuskan dokumen (FR-WF-008–013, FR-WF-015, FR-WF-017, P0)
**Sebagai** penyetuju, **saya ingin** semua dokumen yang menunggu saya ada di satu kotak, **agar** tidak ada yang terlewat.

- **AC-WF-04a:** Given MR, PO, dan voucher menunggu pengguna yang sama, when ia membuka Approval Inbox, then ketiganya tampil beserta umur antreannya.
- **AC-WF-04b:** Given dua penyetuju menekan Approve bersamaan, then satu berhasil dan yang lain menerima WF-VAL-008.
- **AC-WF-04c:** Given pengguna sudah menyetujui PO di langkah 1, when membuka PO itu di langkah 2, then tombol Approve tidak tampil.

#### US-WF-05 — Menangani langkah tanpa pemegang (FR-WF-029, P0)
**Sebagai** Finance Administrator, **saya ingin** diberi tahu saat suatu langkah tidak punya pemegang, **agar** dokumen tidak tersangkut atau lolos tanpa pemeriksaan.

- **AC-WF-05a:** Given lokasi tanpa Supervisor, when staf mengajukan non-PO jenis biaya, then dokumen langsung menunggu DBO dan riwayat mencatat langkah 1 dilewati.
- **AC-WF-05b:** Given tidak ada pemegang verifikasi Accounting, when Voucher Pengeluaran diajukan, then voucher menunggu di langkah itu dan Finance Administrator diberi tahu.

#### US-WF-06 — Menelusuri keputusan (FR-WF-014, FR-WF-018, P0)
**Sebagai** auditor, **saya ingin** melihat siapa memutuskan apa dan batas mana yang dipakai, **agar** persetujuan dapat diperiksa ulang.

- **AC-WF-06a:** Given PO Rp 8.000.000 disetujui dua orang, when riwayatnya dibuka, then tampil dua keputusan dengan nama, jabatan, waktu, nilai dokumen, dan batas yang dipakai.
- **AC-WF-06b:** Given batas pernah diubah, when riwayat alur dibuka, then tampil versi, pengaju, penyetuju, waktu, dan alasannya.

## J. Bahasa antarmuka dan lokalisasi

Sumber: SRS §6.9 (FR-060–FR-065), FSD FD-42. Nama resmi layar memakai bahasa Inggris (FSD §4.0); label Indonesia hanya terjemahan.

### US-060 — Memilih bahasa antarmuka (FR-060, P0)
**Sebagai** pengguna, **saya ingin** memilih bahasa Inggris atau Indonesia, **agar** saya bekerja dalam bahasa yang paling saya pahami.

- **AC-060a:** Given pengguna baru tanpa pilihan bahasa dan default tenant `id-ID` (CFG-A07), when login pertama, then antarmuka tampil dalam bahasa Indonesia.
- **AC-060b:** Given pengguna memilih `en-US` di menu profil, when pilihan disimpan, then menu, judul layar, label field, dan tombol berubah ke bahasa Inggris tanpa logout dan tanpa perubahan data.
- **AC-060c:** Given pengguna memilih locale yang tidak aktif, when disimpan, then ditolak ACC-VAL-041.

### US-061 — Membaca pesan dan audit dengan kode yang sama (FR-061, P0)
**Sebagai** auditor atau tim dukungan, **saya ingin** pesan dan jejak audit selalu memuat kode yang sama di semua bahasa, **agar** masalah bisa ditelusuri tanpa bergantung bahasa pengguna.

- **AC-061a:** Given pengguna `id-ID` ditolak ACC-VAL-014, when pesan tampil, then format "ACC-VAL-014 — {teks Indonesia}".
- **AC-061b:** Given kejadian tersebut, when auditor `en-US` membuka Audit Trail (SCR-25), then pesan tampil "ACC-VAL-014 — {teks Inggris}" dari kode dan parameter yang tersimpan.
- **AC-061c:** Given notifikasi email approval, when penerima memakai `en-US`, then subjek dan isi email berbahasa Inggris.

### US-062 — Laporan dan ekspor dalam bahasa saya (FR-062, P0)
**Sebagai** pengguna Finance, **saya ingin** laporan dan ekspor memakai bahasa saya, **agar** mudah dibaca tanpa mengubah angka.

- **AC-062a:** Given Trial Balance PT A1 Desember diekspor oleh pengguna `id-ID` dan `en-US`, when dibandingkan, then semua kode akun, saldo, dan total identik; hanya judul dan nama kolom berbeda.
- **AC-062b:** Given job ekspor terjadwal dibuat pengguna `en-US`, when job berjalan, then berkas memakai bahasa Inggris.

### US-063 — Rilis dengan terjemahan lengkap (FR-063, P0)
**Sebagai** Product Owner, **saya ingin** rilis ditahan bila terjemahan P0 belum lengkap, **agar** pengguna tidak melihat campuran bahasa.

- **AC-063a:** Given kunci baru tanpa terjemahan `id-ID`, when pipeline rilis berjalan, then rilis gagal dengan daftar kunci yang hilang.
- **AC-063b:** Given kunci hilang lolos ke produksi, when layar dibuka pengguna `id-ID`, then teks `en-US` tampil dan log *missing translation* tercatat.
- **AC-063c:** Given template impor diunduh pengguna `id-ID`, when dibuka, then nama kolom tetap bahasa Inggris dan baris keterangan berbahasa Indonesia.

### US-064 — Nama master dalam dua bahasa (FR-064, P1)
**Sebagai** Finance Administrator, **saya ingin** memberi nama terjemahan pada akun dan barang, **agar** laporan berbahasa Inggris memakai nama yang sesuai.

- **AC-064a:** Given akun 4130 "Pendapatan penjualan barang" diberi terjemahan en "Sales revenue – goods", when pengguna `en-US` membuka General Ledger, then nama terjemahan tampil dengan kode 4130.
- **AC-064b:** Given terjemahan dihapus, when laporan dibuka, then nama asli tampil.
- **AC-064c:** Given pengguna mencari "Sales revenue", when memilih akun di voucher, then akun 4130 ditemukan.

### US-065 — Dokumen cetak dalam bahasa pihak (FR-065, P1)
**Sebagai** staf penjualan, **saya ingin** dokumen ke pelanggan tercetak dalam bahasa pelanggan, **agar** pelanggan asing menerima dokumen yang dapat dibaca.

- **AC-065a:** Given Customer `CUST-00045` ber-`print_locale = en-US`, when Sales Invoice dicetak pengguna `id-ID`, then dokumen cetak berbahasa Inggris.
- **AC-065b:** Given Customer tanpa `print_locale`, when dokumen dicetak, then bahasa mengikuti CFG-A09.

## Riwayat perubahan

| Versi | Tanggal | Perubahan |
|---|---|---|
| 0.1 | 28 November 2026 | US-001–US-036 dan kriteria lintas-story AC-X01–AC-X05. |
| 0.2 | 28 November 2026 | US-037–US-039 (presisi dan pembulatan, dimensi tanpa rilis, penomoran voucher). AC-X01 diperluas untuk schema per tenant. |
| 0.3 | 1 Desember 2026 | Bagian G baru: US-040–US-052 untuk struktur organisasi berjenjang, rekening bank, dan rekonsiliasi. AC-X06 scope organisasi. Metadata dokumen ditambahkan. |
| 0.4 | 2 Desember 2026 | US-053–US-055 untuk Dashboard Konsol Grup, KPI dan periode, serta pencocokan rekening koran berbasis aturan (D-ORG-11). |
| 0.5 | 3 Desember 2026 | Penyelarasan mockup ISYKARIMAN GROUP (D-ORG-12–15): US-056 jurnal antar-PT berpasangan, US-057 penjelajah COA, US-058 template jurnal, US-059 alur AR/AP. Istilah BDO diganti Sub BU. |
| 0.6 | 5 Desember 2026 | Menerapkan D-ORG-16 (tingkat Sub BU dihapus; Organisasi → BU → Project → sub-project; pengelompokan dicatat di nama project). US-040, US-043, US-053 dan AC-040a, AC-040b, AC-043a, AC-053c, AC-057c ditulis ulang memakai BU/project; aktor Controller Sub BU diganti Finance Project dengan beberapa scope project. |
| 0.7 | 7 Desember 2026 | Penerapan usulan 7 Des 2026: bagian I baru untuk modul operasional — 63 user story ber-AC (US-MD-001–009, US-SL-001–014, US-PU-001–015, US-ST-001–007/009–014, US-IN-001–012; 44 P0, 19 P1) dengan AC-<seri>-nnn<huruf> yang diturunkan dari DOC-18, serta 3 story P2 di tabel ringkas (US-SL-015, US-ST-008, US-ST-015). AC-X07 lintas-story dokumen operasional. AC-056e (D-ORG-18), AC-057d–e (D-ORG-17), AC-059f (D-OPS-06/07, PR → 2150). |
| 0.8 | 8 Desember 2026 | Bagian J: US-060–US-065 dan AC multi-bahasa (FR-060–FR-065). |
| 0.8.1 | 10 Desember 2026 | Nomor versi dihapus dari rujukan ke dokumen lain (baris Sumber); versi terkini dibaca di DOC-14 §1 sesuai aturan rujukan DOC-21 §4. Isi tidak berubah. |
| 0.9 | 11 Desember 2026 | AC-PU-002c baru (pengajuan DBO otomatis disetujui) dan AC-PU-002a dipersempit; US-PU-006 dan AC-PU-006a, 006c, 006d untuk persetujuan PO tiga tingkat (DOC-14 §3.31). |
| 0.10 | 11 Desember 2026 | AC-SL-009c dan AC-PU-010c baru: urutan bayar dan barang fleksibel tanpa DP; dengan DP urutan tetap (DOC-14 §3.32). |
| 0.10.1 | 11 Desember 2026 | AC-PU-006d memakai nilai Rp 50.000.000 (DOC-14 §3.33). |
| 0.10.2 | 12 Desember 2026 | Pelaku user story Payment Entry: staf Finance. |
| 0.10.3 | 12 Desember 2026 | AC-PU-013c: verifikasi pengeluaran. |
| 0.10.4 | 16 Desember 2026 | US-PU-031 baru (AC-PU-031a–c, pengeluaran non-PO); AC-PU-012b: batas belanja langsung hanya barang/material; jenis biaya non-PO mendapat peringatan (DOC-25 §5 B6). |
| 0.10.5 | 16 Desember 2026 | AC-ST-009c (verifikasi dan persetujuan opname), AC-PU-031d (penyetuju jenis biaya), catatan user story FR-PU-016 sampai 030 (audit 16 Des 2026). |
| 0.11 | 16 Desember 2026 | US-PU-016–US-PU-030 (tracking cabang, foto watermark, pemasok perorangan, HSP, penomoran, Voucher Pengeluaran, PR SPK, verifikasi vendor, SPK, termin, addendum, BAST, laporan SPK, peringatan RAB) ditulis sebagai Usulan dari DOC-18 (DOC-25 §8). |
| 0.11.1 | 16 Desember 2026 | AC-PU-031d: penyetuju jenis biaya SPV lalu DBO (jawaban 16 Des 2026, DOC-25 K1–K4) |
| 0.11.2 | 17 Desember 2026 | Story parameter grup: rentang CFG-P01–P07 (sesuai DOC-10). |
| 0.12 | 17 Desember 2026 | AC pembelian mengikuti keputusan 15–16 Des 2026 (AC-PU-001a, 002b–c, 004a, 005b, 006a/c/d, 007a–b, 010c; US-PU-003 P0); AC-SL-002b nomor saat simpan; AC-038a; AC-043c teks label (DOC-14 §3.68). |
| 0.12.1 | 17 Desember 2026 | CFO Grup diganti Treasury / Finance Grup (US-043, 053, 054); AC-PU-010c hanya CBD; AC-PU-011b faktur termin SPK (DOC-14 §3.69). |
| 0.12.2 | 17 Desember 2026 | AC-PU-030b (level RAB, usulan); AC-IN-008b (selisih persediaan hanya peringatan) (DOC-14 §3.70). |
| 0.12.3 | 17 Desember 2026 | AC-SL-009c diganti (bayar dulu = uang muka, faktur setelah surat jalan); AC-SL-006c baru (PPN uang muka); AC-PU-030b diputuskan (DOC-14 §3.71). |
| 0.12.4 | 17 Desember 2026 | AC-SL-009c: bagian uang muka ikut FR-SL-006 (P1) (DOC-14 §3.72). |
| 0.12.5 | 19 Desember 2026 | Isolasi tenant: satu database per tenant + `erp_master` (DOC-25 K28; DOC-14 §3.79). |
| 0.12.6 | 25 Desember 2026 | US-SL-006: rujukan ke kriteria penerimaan penjualan unit (DOC-25 K30; DOC-14 §3.82). |
| 0.12.7 | 26 Desember 2026 | US-SL-004: AC-SL-004c–e, batas diskon dan langkah DBO. US-PU-030: alasan wajib, AC-PU-030c (DOC-25 K32, K34; DOC-14 §3.84). |
| 0.12.8 | 26 Desember 2026 | §I.1, §I.3: US-SL kecuali 009 dan 011 dikerjakan setelah go-live (DOC-25 K35; DOC-14 §3.85). |
| 0.12.9 | 28 Desember 2026 | US-MD-007: waktu pindah saldo persediaan GFC (DOC-25 K43; DOC-14 §3.93). |
| 0.12.10 | 28 Desember 2026 | US-ST-016 pembagian bahan bangunan ke unit (DOC-25 K44; DOC-14 §3.94). |
| 0.12.11 | 28 Desember 2026 | US-MD-010 biaya awal unit yang sedang dibangun (DOC-25 K46; DOC-14 §3.96). |
| 0.12.12 | 28 Desember 2026 | US-PU-032 menyimpan RAB; AC-PU-030a, b (DOC-25 K47; DOC-14 §3.97). |
| 0.12.13 | 28 Desember 2026 | US-PU-033 potongan PPh kontraktor (DOC-25 K48; DOC-14 §3.98). |
| 0.12.14 | 28 Desember 2026 | US-MD-011 saldo awal per faktur (DOC-25 K49; DOC-14 §3.99). |
| 0.13 | 28 Desember 2026 | §I.7 baru: US-PROP-01–10 penjualan unit properti dengan 35 kriteria; jumlah cerita di §I.1 dihitung ulang (DOC-25 K54; DOC-14 §3.104). |
| 0.13.1 | 28 Desember 2026 | US-PROP-06: harga di bawah HPP anggaran diputuskan Direktur Utama (DOC-25 K55; DOC-14 §3.105). |
| 0.13.2 | 29 Desember 2026 | US-PROP-02, 03, 06: HPP anggaran saat go-live, empat kriteria baru (AC-PROP-02d, 03d, 06d, 06e) (DOC-25 K56; DOC-14 §3.106). |
| 0.13.3 | 29 Desember 2026 | US-MD-012: saldo awal tidak dimuat dua kali, lima kriteria (DOC-25 K57; DOC-14 §3.108). |
| 0.13.4 | 29 Desember 2026 | US-046: enam kriteria rekening koran tumpang tindih (DOC-25 K58; DOC-14 §3.109). |
| 0.13.5 | 29 Desember 2026 | US-046: tiga kriteria pencocokan beberapa baris; US-032 menjadi P0 dan AC-032c; AC-MD-005c (DOC-25 K59–K61; DOC-14 §3.111). |
| 0.13.6 | 29 Desember 2026 | US-MD-011: AC-MD-011e–h untuk faktur yang dicicil (DOC-25 K63; DOC-14 §3.116). |
| 0.13.7 | 29 Desember 2026 | US-MD-011: AC-MD-011i untuk kelebihan bayar pelanggan (DOC-25 K64; DOC-14 §3.117). |
| 0.13.8 | 29 Desember 2026 | §I.1: US-PU-022–029 setelah go-live; US-PU-031: AC-PU-031e–f (DOC-25 K66; DOC-14 §3.122). |
| 0.13.9 | 29 Desember 2026 | US-PU-013: AC-PU-013d–e, persetujuan kedua mulai Rp 50.000.000 (DOC-25 K67; DOC-14 §3.123). |
| 0.13.10 | 29 Desember 2026 | US-PROP-08, 09, 10: AC-PROP-08h–i, AC-PROP-09e, AC-PROP-10c, PPN uang pembeli (DOC-25 K71; DOC-14 §3.127). |
| 0.13.11 | 29 Desember 2026 | US-PU-030: AC-PU-030d; US-PU-032: AC-PU-032d–g, layar anggaran RAB. AC-PU-032a dan b menyusul bersama FR-PU-030 (DOC-25 K72; DOC-14 §3.128). |
| 0.13.12 | 29 Desember 2026 | §I.8 baru: US-WF-01–US-WF-06; US-022 menjadi P0; AC-PROP-10c yang bernomor ganda dipisah menjadi AC-PROP-10d (DOC-25 K73; DOC-14 §3.129). |
| 0.13.13 | 30 Desember 2026 | US-MD-013 baru; ringkasan seri MD memuat US-MD-012 yang terlewat (DOC-25 K74; DOC-14 §3.130). |
| 0.13.14 | 30 Desember 2026 | US-MD-014 dan US-PU-034 baru (DOC-25 K75; DOC-14 §3.131). |
| 0.13.15 | 30 Desember 2026 | US-MD-013: AC-MD-013f–h, akses pengaturan per pengelola (DOC-25 K76; DOC-14 §3.132). |
| 0.13.16 | 30 Desember 2026 | US-003: AC-003c–e, role DBO; AC-SL-004c, AC-ST-009c (DOC-25 K77; DOC-14 §3.133). |
| 0.13.17 | 30 Desember 2026 | US-066 baru (P1): tutup tahun, enam kriteria; US-029: AC-029c (DOC-25 K78; DOC-14 §3.134). |
| 0.13.18 | 30 Desember 2026 | US-067 baru: laporan arus kas, delapan kriteria (DOC-25 K79; DOC-14 §3.135). |
| 0.13.19 | 30 Desember 2026 | Uang tunai di lokasi mengikuti aturan sementara (DOC-25 K80; DOC-14 §3.136). |
| 0.13.20 | 30 Desember 2026 | US-MD-010: AC-MD-010c dan AC-MD-010d untuk pekerjaan kontraktor belum ditagih (DOC-25 K81; DOC-14 §3.137). |
| 0.13.21 | 31 Desember 2026 | US-PROP-02, 03, 06: harga di bawah HPP anggaran ditolak, menggantikan persetujuan Direktur Utama (DOC-25 K82; DOC-14 §3.138). |
| 0.13.22 | 31 Desember 2026 | US-PROP-02, 06: unit tanpa HPP anggaran belum dapat dijual (DOC-25 K83; DOC-14 §3.139). |
| 0.13.23 | 31 Desember 2026 | AC-067i (dana antar-PT dua baris), AC-MD-010e (biaya awal per PT), AC-PU-010d dan AC-PU-010e (potongan kontraktor, nomor faktur mirip) (DOC-25 K84; DOC-14 §3.140). |
| 0.13.24 | 31 Desember 2026 | AC-PU-005b dan AC-PU-012b disesuaikan; AC-PU-012c dan AC-PU-012d baru (DOC-25 K85; DOC-14 §3.142). |
| 0.13.25 | 31 Desember 2026 | US-PROP-07: AC-PROP-07d sampai AC-PROP-07g, ganti nama dan pindah unit (DOC-25 K86; DOC-14 §3.143). |
| 0.13.26 | 31 Desember 2026 | US-003: AC-003f sampai AC-003h, pengganti DBO (DOC-25 K87; DOC-14 §3.144). |
| 0.13.27 | 31 Desember 2026 | US-PROP-09: AC-PROP-09f sampai AC-PROP-09i, pembeli menunggak (DOC-25 K88; DOC-14 §3.145). |
| 0.13.28 | 31 Desember 2026 | US-PROP-02, 03, 06: AC-PROP-02f, 03e, 06f, 06g, titik impas dan harga terendah cicilan (DOC-25 K89; DOC-14 §3.146). |
| 0.13.29 | 31 Desember 2026 | AC-PROP-04d sampai 04g (perpanjangan), AC-PROP-08j, AC-PU-020c, AC-PU-031g (DOC-25 K90; DOC-14 §3.147). |
| 0.13.30 | 31 Desember 2026 | AC-PROP-02g, 05d, 05e, 07h, 09j; AC-PU-033e, 033f; kode `purchase_order.dispatch_status` (DOC-25 K91; DOC-14 §3.148). |
| 0.13.31 | 31 Desember 2026 | AC-046m (tombol "Anggap sama semua", bersyarat); AC-PU-033g (harga bersih) (DOC-25 K92; DOC-14 §3.149). |
| 0.13.32 | 31 Desember 2026 | AC-052d dan AC-052e baru: perubahan parameter grup dan kebijakan PT disetujui orang kedua (DOC-25 K93; DOC-14 §3.150). |
| 0.13.33 | 31 Desember 2026 | AC-PU-021a diubah; AC-PU-021d, AC-PU-021e, AC-PU-031h, AC-PU-031i baru (DOC-25 K94; DOC-14 §3.151). |
| 0.13.34 | 31 Desember 2026 | AC-PROP-09k dan AC-PROP-09l baru: denda telat mengembalikan uang pembeli (DOC-25 K95; DOC-14 §3.152). |
| 0.13.35 | 31 Desember 2026 | AC-PU-031a: transfer dikredit ke 2110; AC-PU-021f sampai 021k dan AC-PU-031j sampai 031l baru: layar Voucher Pengeluaran dan Jenis Biaya (DOC-25 K96; DOC-14 §3.153). |
| 0.13.36 | 31 Desember 2026 | US-PROP-10: AC-PROP-10e sampai 10j, memuat pembeli berjalan (DOC-25 K97; DOC-14 §3.154). |
| 0.13.37 | 31 Desember 2026 | AC-PU-001a dan AC-PU-020a: format nomor tidak lagi menunggu jawaban; AC-PU-020d baru (DOC-25 K98; DOC-14 §3.155). |
| 0.13.38 | 31 Desember 2026 | Bayar tunai di lokasi dan alur persetujuan: status mengikuti K98 (DOC-14 §3.157). |
