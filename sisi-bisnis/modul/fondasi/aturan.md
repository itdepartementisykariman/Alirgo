# Fondasi (M1): aturan

Aturan yang dijalankan sistem, dan nilai yang perlu ditetapkan bisnis sebelum dipakai.

## Aturan yang selalu berlaku

| Aturan | Kenapa | Kode |
|---|---|---|
| User hanya melihat dan mencatat di PT yang ditugaskan kepadanya | Pembukuan antar-PT tidak tercampur | FR-002, FR-003 |
| Transaksi hanya bisa dicatat di PT yang sudah aktif | PT yang belum lengkap menghasilkan jurnal yang salah | R-03.1 |
| Transaksi hanya bisa dicatat pada periode yang terbuka | Laporan yang sudah ditutup tidak berubah | FR-024 |
| Tahun buku dalam satu PT tidak boleh tumpang tindih | Satu tanggal hanya masuk satu periode | R-03.2 |
| Metode pembulatan terkunci setelah transaksi pertama. Jumlah desimal hanya bisa ditambah, dengan alasan | Angka lama tetap bisa dicocokkan | R-02.3 |
| Kode PT dan mata uang dasar tidak bisa diubah setelah ada transaksi | Nomor dan laporan lama tetap sah | FD-03 |
| Setiap perubahan akses tercatat: siapa, kapan, sebelum dan sesudahnya | Bisa diperiksa auditor | FR-004 |
| Pengelola user tidak otomatis punya akses keuangan | Yang memberi akses bukan yang memakai akses | SOD-04 |
| Tidak ada yang bisa menyetujui voucher buatannya sendiri. Satu pengecualian: langkah DBO disetujui otomatis bila pengajunya DBO tetap di BU atau project itu | Setiap voucher diperiksa orang kedua | DOC-25 K73, K87, SOD-01 |
| Empat kebijakan PT (persetujuan bawaan, tanggal mundur, urutan tutup buku, batas selisih pelunasan) diajukan dengan alasan dan berlaku setelah disetujui Finance Controller | Pemeriksaan tidak bisa dilonggarkan satu orang | DOC-25 K93, R-03.7 |
| Role DBO hanya bisa diberikan untuk BU atau project. Role Finance Manager hanya untuk PT | Hak DBO tidak meluas ke seluruh PT | DOC-25 K77, R-19.6 |
| Pengganti DBO wajib punya tanggal mulai dan berakhir. Pengajuan miliknya sendiri diputuskan DBO tetap | Pengganti tidak menyetujui pengajuannya sendiri | DOC-25 K87, R-19.8 |
| Role keuangan dan admin masuk dengan dua langkah: sandi, lalu kode dari aplikasi di HP. Kode cadangan dipakai sekali | Sandi yang bocor saja tidak cukup untuk masuk | DOC-25 K84, K98, R-01.6 |
| Reset HP yang hilang diajukan satu admin dan disetujui orang lain, bukan pemilik akunnya | Akun tidak bisa diambil alih satu orang | R-19.7 |
| Status PKP dan tanggal mulainya dicatat di data PT. PPN keluaran hanya dicatat bila PT sudah PKP pada tanggal transaksi | Pajak tercatat sesuai status PT | DOC-25 K68 |

## Syarat PT bisa diaktifkan

- [ ] Setup pembulatan sudah selesai
- [ ] Ada minimal satu tahun buku beserta periodenya
- [ ] Akun untuk selisih pembulatan sudah diisi
- [ ] Setiap jenis voucher yang dipakai punya format nomor
- [ ] Cost Center default sudah diisi
- [ ] Semua akun default yang wajib sudah diisi (kas, bank, piutang, utang, pendapatan, beban, dan lainnya)

Daftar lengkap akun default ada di [DOC-10 §2.B.1](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md).

## Nilai yang perlu ditetapkan

**Status:** *Ditetapkan* berarti sudah diputuskan. *Rekomendasi* berarti nilai awal yang diusulkan dan masih menunggu persetujuan pemilik keputusan.

Tanda 🔒 berarti sulit atau tidak bisa diubah setelah dipakai, jadi pastikan benar sejak awal.

### Pembulatan (satu nilai untuk semua PT)

| Kode | Pertanyaan | Nilai | Status | Pemilik keputusan |
|---|---|---|---|---|
| CFG-A01 🔒 | Berapa angka di belakang koma untuk nominal? Bila pembukuan tidak memakai sen, bisa 0 | 2 | Rekomendasi | Finance Controller |
| CFG-A02 | Berapa angka di belakang koma untuk kurs? | 9 | Rekomendasi | Finance Controller |
| CFG-A03 🔒 | 10,005 dibulatkan ke mana? `HALF_UP` menjadi 10,01, `HALF_EVEN` menjadi 10,00 | `HALF_UP` | Rekomendasi | Finance Controller |
| CFG-A04 | Berapa selisih debit dan kredit yang masih dianggap seimbang? | 0 | Rekomendasi | Finance Controller |
| CFG-A05 | Sampai berapa selisih pembulatan boleh dibukukan otomatis? | 1 satuan terkecil × jumlah baris | Ditetapkan 7 Des 2026 | Finance Controller |
| CFG-A06 | Transaksi dari mana yang boleh dibulatkan otomatis? | Integrasi dan sistem, bukan input manual | Rekomendasi | Finance Controller |

### PT

| Kode | Pertanyaan | Nilai | Status | Pemilik keputusan |
|---|---|---|---|---|
| CFG-B01 🔒 | PT apa saja yang dibukukan? | Belum ada daftar resmi ([Struktur organisasi, pertanyaan 1](../organisasi/keputusan.md#perlu-dijawab)) | Menunggu | Sponsor bisnis |
| CFG-B02 | Singkatan PT untuk nomor voucher, paling panjang 10 huruf | Mengikuti daftar PT | Menunggu | Finance Administrator |
| CFG-B03 🔒 | Mata uang pembukuan | IDR | Rekomendasi | Finance Controller |
| CFG-B04 | Akun untuk selisih pembulatan | 5240 Selisih pembulatan | Usulan yang dipakai sejak 31 Des 2026 (DOC-25 K98); masih bisa diganti sampai saldo awal dimuat | Finance Controller |
| CFG-B05 | Cost Center untuk selisih pembulatan | Cost Center Finance | Rekomendasi | Finance Controller |
| CFG-B06 | Bolehkah orang menyetujui vouchernya sendiri? | Tidak, dikunci sistem. Pengecualian DBO tetap ada di [keputusan](keputusan.md#sudah-diputuskan) | Ditetapkan 29 Des 2026 (DOC-25 K73) | Finance Controller |
| CFG-B07 | Apakah jenis voucher baru otomatis butuh persetujuan? | Ya | Rekomendasi | Finance Controller |
| CFG-B08 | Bolehkah memakai tanggal mundur selama periodenya masih terbuka? | Boleh, dengan peringatan | Ditetapkan 7 Des 2026 | Finance Controller |
| CFG-B09 | Haruskah tutup buku berurutan per bulan? | Ya | Rekomendasi | Finance Controller |
| CFG-B10 | Kebijakan PT mulai berlaku kapan? | Tanggal go-live | Rekomendasi | Finance Administrator |
| CFG-B11 | Cost Center apa yang dipakai bila tidak dipilih? | Cost Center utama PT, dibuat dari template | Rekomendasi | Finance Administrator |
| CFG-B12 | Akun bawaan untuk bank, piutang, utang, dan keperluan lain | Terisi otomatis dari daftar akun grup | Rekomendasi | Finance Controller |
| CFG-B13 | Sampai berapa selisih pelunasan boleh dihapus tanpa persetujuan? | Kosong: setiap penghapusan perlu persetujuan. Diisi setelah satu bulan berjalan | Usulan (DOC-25 K93) | Finance Controller |
| CFG-B14 | Setelah berapa hari penerimaan yang belum dikenali diberi peringatan? | Kosong: tanpa peringatan | Rekomendasi | Finance Controller |
| CFG-B15 | Jam berapa batas pengajuan pembayaran? | 10.00, hanya pengingat; pengajuan setelahnya tidak ditolak | Rekomendasi | Finance Controller |

CFG-B07, B08, B09, dan B13 bisa diisi sekali untuk grup, lalu hanya untuk PT yang berbeda. Perubahannya berlaku setelah disetujui Finance Controller (DOC-25 K93).

### Tahun buku

| Kode | Pertanyaan | Nilai | Status | Pemilik keputusan |
|---|---|---|---|---|
| CFG-C01 🔒 | Tahun buku mulai kapan? | 1 Januari | Rekomendasi | Finance Controller |
| CFG-C02 | Seperti apa kode tahun buku? | Empat angka tahun, misalnya `2027`, bila mengikuti tahun kalender | Rekomendasi | Finance Administrator |
| CFG-C03 | Periodenya bulanan atau pola lain? | Bulanan, Januari–Desember. Accounting mengaturnya sebelum tahun buku dibuka | Ditetapkan 16 Des 2026 | Finance Controller |
| CFG-C04 | Tahun buku mana yang disiapkan saat go-live? | Tahun berjalan dan tahun berikutnya | Rekomendasi | Finance Administrator |
| CFG-C05 | Bagaimana periode sebelum go-live? | Tertutup, kecuali periode saldo awal | Rekomendasi | Controller |

### Akses

| Kode | Pertanyaan | Nilai | Status | Pemilik keputusan |
|---|---|---|---|---|
| CFG-J01 | Role apa yang dipakai? | Role bawaan sistem | Rekomendasi | Tenant Administrator |
| CFG-J02 | Role mana boleh melakukan apa? | Daftar hak bawaan di DOC-09 §3.3 | Rekomendasi | Finance Controller, Security |
| CFG-J03 | Siapa memegang role apa, di PT mana? | Belum diisi ([keputusan 4](keputusan.md#perlu-dijawab)) | Menunggu | Tenant Administrator |
| CFG-J05 | Seberapa sering akses ditinjau? | Setiap kuartal | Ditetapkan 7 Des 2026 | Tenant Administrator |
| CFG-J06 | Apakah akses punya masa berlaku? | Tanpa batas, kecuali user sementara | Rekomendasi | Tenant Administrator |

## Role di modul ini

| Role | Yang bisa dilakukan |
|---|---|
| Tenant Administrator | Mengatur user, role, dan bahasa default; menunjuk pengganti DBO; mengajukan reset HP yang hilang; melihat jejak audit |
| Finance Administrator | Mengatur pembulatan, PT, tahun buku, dan akun default; mengajukan perubahan kebijakan PT |
| Finance Controller | Menyetujui perubahan kebijakan PT; melihat jejak audit |
| DBO (`BU_APPROVER`, kode **Usulan**) | Mengajukan dan menyetujui untuk BU atau project yang dipegangnya; melihat voucher dan laporannya. Tidak mengotorisasi atau memposting pembayaran |
| Auditor | Melihat jejak audit |

## Kombinasi role yang diawasi

| Kombinasi | Perlakuan sistem | Risiko |
|---|---|---|
| Pembuat voucher + penyetuju voucher | Peringatan. Hanya boleh bila larangan menyetujui voucher sendiri tetap aktif | Voucher tanpa pemeriksaan orang kedua |
| Finance Administrator + Accountant | Peringatan | Mengubah akun default lalu memposting sendiri |
| Manager Accounting + Kepala Gudang | Tidak boleh dipegang orang yang sama | Memeriksa dan menyetujui hasil hitung stok sendiri |
| Finance + Accountant | Peringatan (**Usulan**) | Membayar sekaligus mencatat dan memverifikasi faktur |
| Finance + Finance Manager | Peringatan (**Usulan**). Hanya boleh bila larangan menyetujui voucher sendiri tetap aktif | Membayar dan menyetujui sendiri |
| DBO + Finance Manager | Peringatan (**Usulan**) | Menyetujui biaya lalu mengotorisasi pembayarannya |
| DBO + Finance proyek | Peringatan (**Usulan**). Menyetujui proyek yang harga terendahnya ia isi sendiri ditolak (SOD-11) | Mengisi harga terendah lalu menyetujui proyeknya |
| Pengganti DBO + Finance, admin properti, atau Supervisor di project itu | Peringatan | Mengajukan dan memutuskan di lokasi yang sama |
| Akun integrasi + hak menyetujui, tutup buku, atau mengubah master | Ditolak | Persetujuan tanpa manusia |

Kombinasi untuk pembelian, gudang, dan penjualan ada di [DOC-10 §2.J](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md), parameter CFG-J04.

## Sumber

[DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2.A–2.C dan §2.J, [DOC-25](../../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5, serta [DOC-09](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §3 dan §5.
