# User Stories dan Acceptance Criteria

| Atribut | Nilai |
|---|---|
| Status | Draft untuk review Product Owner dan Finance |
| Versi | 0.12.5 |
| Tanggal | 19 Desember 2026 |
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

### US-022 — Mengatur routing approval (FR-022, P1)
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

## E. Laporan dan penelusuran

### US-028 — Melihat GL dan Trial Balance (FR-028, P0)
**Sebagai** accountant, **saya ingin** melihat GL dan Trial Balance dengan filter akuntansi, **agar** saldo dapat ditinjau per akun dan dimensi.

- **AC-028a:** Given filter Company/periode/account/dimensi valid, when laporan dijalankan, then hasil hanya memuat baris dalam scope dan filter tersebut.
- **AC-028b:** Given Trial Balance mencakup akun dan periode yang sama, when total debit/kredit dibandingkan, then hasil seimbang sesuai aturan.

### US-029 — Menyusun P&L dan Balance Sheet (FR-029, P0)
**Sebagai** finance manager, **saya ingin** melihat P&L dan Balance Sheet berdasarkan pemetaan laporan, **agar** kinerja dan posisi keuangan dapat dinilai.

- **AC-029a:** Given pemetaan COA valid, when laporan dijalankan, then saldo akun dikelompokkan ke baris laporan yang telah disetujui.
- **AC-029b:** Given nilai baris laporan dipilih, when ditelusuri, then sumber saldo dapat direkonsiliasi ke GL entries.

### US-030 — Drill-down laporan ke sumber (FR-030, P0)
**Sebagai** auditor/finance user, **saya ingin** drill-down dari laporan ke voucher dan source document, **agar** setiap angka dapat dibuktikan.

- **AC-030a:** Given nilai agregat dipilih, when drill-down dilakukan, then filter Company/periode dan akses tetap dipertahankan pada setiap tingkat.
- **AC-030b:** Given tidak ada akses terhadap dokumen sumber, when drill-down melewati batas izin, then detail sensitif disembunyikan atau akses ditolak.

### US-031 — Menganalisis kinerja per dimensi (FR-031, P1)
**Sebagai** finance manager, **saya ingin** mengelompokkan/memfilter laporan berdasarkan Cost Center dan Accounting Dimensions, **agar** kinerja dapat dibandingkan.

- **AC-031a:** Given nilai dimensi dipilih, when laporan dijalankan, then hanya transaksi yang cocok disertakan.
- **AC-031b:** Given seluruh nilai dimensi dipilih, when total dibandingkan ke laporan tanpa filter, then total sama sesuai definisi laporan.

### US-032 — Mengekspor laporan dengan scope yang sama (FR-032, P1)
**Sebagai** finance user, **saya ingin** mengekspor laporan sesuai filter dan hak akses, **agar** hasil dapat dibagikan secara terkendali.

- **AC-032a:** Given laporan dengan filter tertentu diekspor, when file dibuka, then filter, tanggal, angka, dan total sesuai hasil laporan.
- **AC-032b:** Given pengguna tidak berwenang terhadap suatu Company, when export dibuat, then data Company tersebut tidak ada pada file.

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
**Sebagai** Treasury / Finance Grup, **saya ingin** melihat Neraca, Laba Rugi, Neraca Saldo, dan Buku Besar per Organisasi, BU, Project (termasuk sub-project), PT, dan porsi PT di satu project, **agar** kinerja setiap tingkat dapat dianalisis.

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
| MD | US-MD-001–007 | US-MD-008–009 | — |
| SL | US-SL-002–004, 007–009, 011–013 | US-SL-001, 005, 006, 010, 014 | US-SL-015 Penjualan antar-PT dengan margin (FR-SL-015; menunggu bila opsi jual-beli dipilih, default OQ-OPS-04 = harga pokok) |
| PU | US-PU-001–006, 008–014 | US-PU-007, 015 | — |
| ST | US-ST-001–006, 009, 011 | US-ST-007, 010, 012–014 | US-ST-008 Transfer dua langkah via gudang transit (FR-ST-008); US-ST-015 Nomor seri (FR-ST-015) |
| IN | US-IN-001, 003–006, 008, 009, 012 | US-IN-002, 007, 010, 011 | — |

Jumlah: 63 cerita dengan AC (45 P0, 18 P1) + 3 cerita P2 tanpa AC.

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

#### US-MD-006 — Memuat saldo awal stok (FR-MD-006, P0)
**Sebagai** Stock Manager, **saya ingin** memuat saldo awal stok per gudang sebagai Stock Reconciliation Opening, **agar** buku stok dan GL persediaan dimulai dari angka yang sama.

- **AC-MD-006a:** Given 120 baris saldo gudang `C1A-UTAMA` bernilai total Rp 45.000.000, when disetujui, then STOCK_BALANCE dan GL 1150 PT C1a project C1 masing-masing Rp 45.000.000 dengan jurnal D 1150 / K 3900 Saldo awal sementara.
- **AC-MD-006b:** Given impor saldo awal GL (FD-13) berisi akun 1150, when divalidasi, then baris itu ditolak (BR-OPS-028).

#### US-MD-007 — Memigrasi master dan saldo dari GFC (FR-MD-007, P0)
**Sebagai** data migration lead, **saya ingin** memetakan `products`, `supplier`, dan saldo persediaan GFC ke master grup, **agar** unit GFC dapat beralih tanpa input ulang.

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

### I.3 Sales (US-SL)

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
**Sebagai** Sales Manager, **saya ingin** harga di bawah price list atau diskon di atas batas butuh persetujuan saya, **agar** margin terkendali.

- **AC-SL-004a:** Given rate Rp 4.200 < Rp 5.000, when `SALES_USER` submit, then SO berstatus Menunggu Persetujuan Harga; when `SALES_MANAGER` lain menyetujui, then SO Submitted dan keputusannya tercatat di modul workflow.
- **AC-SL-004b:** Given pembuat SO juga memegang `price.override`, when menyetujui SO-nya sendiri, then ditolak (ACC-VAL-013, OPS-SOD-06).

#### US-SL-005 — Mengecek batas kredit pelanggan (FR-SL-005, P1)
**Sebagai** Finance, **saya ingin** batas kredit per PT dicek saat SO, **agar** piutang tidak melampaui batas.

- **AC-SL-005a:** Given batas Rp 10.000.000 di PT C1a, eksposur Rp 9.500.000, dan CFG-SL03 = Blokir, when SO Rp 1.000.000 di-submit, then ditolak (OPS-VAL-022) kecuali disetujui pemegang `credit_limit.override` selain pembuat (OPS-SOD-07).
- **AC-SL-005b:** Given CFG-SL03 = Peringatan, when kondisi sama, then SO tetap Submitted dengan peringatan tercatat.

#### US-SL-006 — Mencatat uang muka pelanggan (FR-SL-006, P1)
**Sebagai** accountant, **saya ingin** uang muka pelanggan terhadap SO dicatat ke 2120 lalu dialokasikan ke SI, **agar** outstanding faktur benar.

- **AC-SL-006a:** Given Payment Entry DP Rp 2.000.000 terhadap SO, when diposting, then D Bank / K 2120.
- **AC-SL-006b:** Given SI Rp 5.550.000 dari SO itu, when DP dialokasikan, then outstanding SI Rp 3.550.000 dan GL D 2120 / K 1120 Rp 2.000.000.
- **AC-SL-006c:** Given PT berstatus PKP dan tarif PPN 11%, when pelanggan membayar uang muka Rp 2.220.000 termasuk PPN, then D Bank Rp 2.220.000 / K 2120 Rp 2.000.000 / K 2130 Rp 220.000; when dialokasikan ke SI, then D 2120 Rp 2.000.000 dan D 2130 Rp 220.000 / K 1120 Rp 2.220.000 sehingga PPN tidak tercatat dua kali (DOC-25 K22).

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
- **AC-SL-009c:** Given pelanggan membayar penuh sebelum barang dikirim, when penerimaan diposting, then dicatat sebagai uang muka (K 2120), bukan piutang atau pendapatan; when SI barang stok dibuat sebelum DN, then ditolak (OPS-VAL-025) walaupun sudah dibayar; when DN lalu SI terbit, then HPP terbentuk saat DN (D 5120 / K 1150), pendapatan diakui di SI, dan uang muka dialokasikan (17 Des 2026, DOC-25 K22, menggantikan aturan 11 Des 2026). Bagian pencatatan uang muka diuji bersama FR-SL-006 (P1, DOC-25 K24).

#### US-SL-010 — Penjualan kounter dengan update stok (FR-SL-010, P1)
**Sebagai** kasir unit gym, **saya ingin** SI langsung memotong stok tanpa DN, **agar** penjualan kounter cepat.

- **AC-SL-010a:** Given CFG-SL07 = Ya di PT A1, when SI kounter 2 BTL di gudang `A1-UTAMA` di-submit, then stok berkurang 2 dan satu voucher memuat pendapatan dan HPP.
- **AC-SL-010b:** Given CFG-SL07 = Tidak, when SI dengan update stok di-submit, then ditolak.

#### US-SL-011 — Menerima pembayaran pelanggan (FR-SL-011, P0)
**Sebagai** staf Finance, **saya ingin** Payment Entry penerimaan dialokasikan ke satu atau beberapa SI, **agar** status piutang akurat.

- **AC-SL-011a:** Given dua SI Rp 3.000.000 dan Rp 2.000.000, when PE Rp 4.000.000 dialokasikan berurutan, then SI pertama Paid dan kedua Partly Paid sisa Rp 1.000.000.
- **AC-SL-011b:** Given rekening penerima milik PT lain atau tidak terdaftar untuk project, when PE disubmit, then ditolak (ACC-VAL-035); PE mengikuti approval tipe voucher (BR-OPS-012) dan alokasi melebihi outstanding ditolak (OPS-VAL-038).

#### US-SL-012 — Memproses retur penjualan (FR-SL-012, P0)
**Sebagai** Sales Manager, **saya ingin** retur merujuk DN dan SI asal, **agar** stok, HPP, dan piutang dibalik pada nilai asal.

- **AC-SL-012a:** Given DN asal 60 BTL @ Rp 3.200, when retur 5 BTL ke `C1A-RUSAK`, then D 1150 / K 5120 Rp 16.000 dan status DN asal "Return Issued".
- **AC-SL-012b:** Given retur 70 BTL atas DN 60 BTL, when di-submit, then ditolak (OPS-VAL-034); given SI asal ada, then credit note D 4130, D 2130 / K 1120 merujuk SI asal.

#### US-SL-013 — Menutup atau membatalkan SO (FR-SL-013, P0)
**Sebagai** Sales Manager, **saya ingin** menutup sisa SO atau membatalkan SO tanpa turunan, **agar** laporan outstanding bersih.

- **AC-SL-013a:** Given SO punya DN Submitted, when Cancel, then ditolak (OPS-VAL-026).
- **AC-SL-013b:** Given SO yang sama, when Close dengan alasan, then status Closed dan sisa qty tidak muncul di laporan SO outstanding.

#### US-SL-014 — Memilih batch FEFO (FR-SL-014, P1)
**Sebagai** staf gudang, **saya ingin** sistem menyarankan batch dengan kedaluwarsa terdekat, **agar** barang tidak kedaluwarsa di gudang.

- **AC-SL-014a:** Given batch B-01 kedaluwarsa 31 Des dan B-02 31 Jan, when DN dibuat 10 Des, then sistem menyarankan B-01.
- **AC-SL-014b:** Given batch kedaluwarsa dan CFG-ST06 = Blokir, when dipilih di DN, then ditolak (OPS-VAL-030).

### I.4 Purchase (US-PU)

#### US-PU-001 — Mengajukan Material Request (FR-PU-001, P0)
**Sebagai** pemohon (Admin Ops/Supervisor), **saya ingin** mengajukan MR dengan PT, project, gudang tujuan, dan alasan, **agar** kebutuhan barang tercatat sebelum dibeli.

- **AC-PU-001a:** Given Supervisor PT A1 mengajukan MR 10 botol pembersih untuk "Project A1 (GYM)", when disimpan, then status Draft dan nomor diambil dari seri MR PT A1 (`ON_SAVE`, QD-OPS-11) dengan pola CFG-PU05 (format final **Perlu konfirmasi**, OQ-PRC-04).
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
- **AC-PU-005b:** Given PI barang/material (STOCK atau FIXED_ASSET) Rp 800.000 tanpa PO (CFG-PU02 = Rp 500.000), when submit, then ditolak (OPS-VAL-023). Pengeluaran jenis biaya mengikuti AC-PU-012b dan US-PU-031.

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

#### US-PU-011 — Menagih jasa dan barang non-stok (FR-PU-011, P0)
**Sebagai** accountant, **saya ingin** PI jasa dibuat dari PO tanpa PR bila CFG-PU08 = Tidak, **agar** beban jasa tercatat tanpa dokumen penerimaan semu.

- **AC-PU-011a:** Given jasa servis AC dengan PO dan CFG-PU08 = Tidak, when PI dibuat, then GL D 5210 / D 1140 / K 2110 dengan project dari PO.
- **AC-PU-011b:** Given CFG-PU08 = Ya, when PI non-stok dari PO dibuat tanpa PR, then ditolak (OPS-VAL-025); given faktur termin SPK dengan Opname Progres yang disetujui, then diterima tanpa PR (FR-PU-011).

#### US-PU-012 — Mencatat belanja langsung (FR-PU-012, P0)
**Sebagai** staf unit, **saya ingin** mencatat belanja kecil dengan kas kecil atau uang pribadi beserta foto nota, **agar** pengeluaran kecil tetap terkendali tanpa PO.

- **AC-PU-012a:** Given staf PT A1 membeli sabun Rp 300.000 dengan uang pribadi, when disetujui pemegang `direct_purchase.approve` selain pembelanja, then stok `A1-UTAMA` bertambah, GL D 1150 / K 2160 Utang penggantian karyawan, dan muncul tagihan penggantian.
- **AC-PU-012b:** Given sumber dana kas kecil, when disetujui, then K 1111 Kas kecil; given barang stok Rp 600.000 (> CFG-PU02), then ditolak (OPS-VAL-023); given jenis biaya Rp 600.000 (> estimasi CFG-PU13), then tidak ditolak tetapi muncul peringatan dan alasan wajib (OPS-VAL-045); given pembelanja menyetujui sendiri, then ditolak (ACC-VAL-013, OPS-SOD-04).

#### US-PU-013 — Membayar pemasok bertahap (FR-PU-013, P0)
**Sebagai** staf Finance, **saya ingin** membayar PI bertahap sesuai jadwal, **agar** status utang selalu akurat.

- **AC-PU-013a:** Given PI Rp 3.330.000, when dibayar Rp 2.000.000, then status Partly Paid; when PE kedua Rp 1.330.000, then Paid.
- **AC-PU-013b:** Given pemasok `on_hold` jenis pembayaran, when PE disubmit, then ditolak (OPS-VAL-035); PE tidak mengubah status rekonsiliasi bank (BR-OPS-029).
- **AC-PU-013c:** Given pengeluaran tanpa PI terverifikasi (uang muka, penggantian, refund), when belum diverifikasi Accounting, then tidak dapat disetujui atau diposting; given verifikator = pembuat PE, then ditolak (ACC-VAL-013, SOD-10) (12 Des 2026).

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

- **AC-PU-016a:** Given PO Submitted dan dikirim ke vendor, when staf procurement mengubah status (`po.dispatch_status`), then tracking cabang menampilkan Di Vendor, lalu Delivery saat vendor mengonfirmasi kirim.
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

- **AC-PU-020a:** Given PR `001/7/PR/GKJ/2026` menjadi 2 PO, then nomor PO `001/7/PO/GKJ/2026-1` dan `-2` (**Usulan**; format final OQ-PRC-04).
- **AC-PU-020b:** Given nomor sudah dipakai, when pengguna mencoba mengubah nomor manual, then ditolak (seri per PT, DOC-25 B3).

#### US-PU-021 — Mengajukan Voucher Pengeluaran per tagihan (FR-PU-021, P0)
**Sebagai** staf procurement, **saya ingin** mengajukan satu Voucher Pengeluaran per tagihan dengan alokasi per PT dan per unit, **agar** Finance dapat memverifikasi dan mengotorisasi pembayaran dengan lampiran lengkap.

- **AC-PU-021a:** Given voucher Rp 10.000.000 dengan alokasi PT A Rp 6.000.000 dan PT B Rp 4.000.000, when disimpan, then jumlah alokasi harus sama dengan total (OPS-VAL-042); when diotorisasi, then jurnal per PT dan pasangan antar-PT 1130/2140 terbentuk otomatis (BR-OPS-031).
- **AC-PU-021b:** Given alokasi unit kosong, then voucher tetap dapat diotorisasi; given voucher SPK tanpa Opname Progres, then ditolak (OPS-VAL-042).
- **AC-PU-021c:** Given pembuat, yang mengetahui, verifikator, dan pengotorisasi orang yang sama, when aksi dijalankan, then ditolak (OPS-SOD-09).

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
**Sebagai** Finance/Accounting (pemilik kontrol), **saya ingin** PR, PO, dan SPK yang melebihi sisa RAB diberi peringatan, **agar** overbudget terlihat sejak dokumen diajukan.

- **AC-PU-030a:** Given sisa RAB item Rp 5.000.000 dan PO Rp 7.000.000, when PO diajukan, then muncul peringatan melebihi RAB dan PO tetap dapat diajukan (DOC-25 TA-12).
- **AC-PU-030b:** Level kontrol: project per kategori pekerjaan, cluster/blok opsional; angka RAB diimpor dari tim proyek. Diputuskan 17 Des 2026 (DOC-25 K21); entitas anggaran belum dirancang (HD-10).

#### US-PU-031 — Mengajukan pengeluaran non-PO (FR-PU-031, P0)
**Sebagai** staf/Admin Finance, **saya ingin** mengajukan reimburse, petty cash, dan pembayaran recurring/kontrak (mis. sewa) dalam satu kategori dengan memilih Jenis Biaya, **agar** pengeluaran di luar PO tercatat ke COA yang tepat tanpa diblokir nominal.

- **AC-PU-031a:** Given jenis biaya "Sewa" (berbasis kontrak) Rp 15.000.000 dibayar transfer, when diajukan dengan nomor kontrak dan periode Jan 2027, then tidak ditolak, muncul peringatan karena melebihi estimasi CFG-PU13 (OPS-VAL-045) dengan alasan wajib, dan setelah disetujui GL D beban sewa / K 1112.nn.
- **AC-PU-031b:** Given jenis biaya berbasis kontrak tanpa nomor kontrak atau periode, atau kontrak + periode yang sama sudah dibayar, when diajukan, then ditolak (OPS-VAL-046).
- **AC-PU-031c:** Given reimburse jenis biaya "Transport" Rp 200.000 dari uang pribadi, when disetujui, then GL D beban transport / K 2160 dan dilunasi lewat Voucher Pengeluaran.
- **AC-PU-031d (diubah 16 Des 2026):** Given jenis biaya diajukan staf, when SPV menyetujui, then status menunggu DBO sesuai BU/project dokumen; when DBO menyetujui, then Approved; given DBO sendiri yang mengajukan, then langkah DBO disetujui otomatis (DOC-24 WFT-05, D-ORG-19, DOC-25 K4).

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
- **AC-ST-009c (16 Des 2026):** Given hitung diajukan petugas gudang, when kepala gudang (`stock_reconciliation.verify`) memverifikasi, then status Pending Approval dan belum ada jurnal; when Manager Accounting (`ACCOUNTING_MANAGER`) menyetujui, then jurnal terposting; given selisih > CFG-ST08, then menunggu APPROVER (DOC-24 WFT-07).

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
