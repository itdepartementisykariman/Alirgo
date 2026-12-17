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
| CFG-B04 | Akun untuk selisih pembulatan | 5240 Selisih pembulatan | Usulan, menunggu workshop COA | Finance Controller |
| CFG-B05 | Cost Center untuk selisih pembulatan | Cost Center Finance | Rekomendasi | Finance Controller |
| CFG-B06 | Bolehkah orang menyetujui vouchernya sendiri? | Tidak. Pengecualian DBO sudah ditetapkan 11 Des 2026 ([keputusan](keputusan.md#sudah-diputuskan)) | Rekomendasi | Finance Controller |
| CFG-B07 | Apakah jenis voucher baru otomatis butuh persetujuan? | Ya | Rekomendasi | Finance Controller |
| CFG-B08 | Bolehkah memakai tanggal mundur selama periodenya masih terbuka? | Boleh, dengan peringatan | Ditetapkan 7 Des 2026 | Finance Controller |
| CFG-B09 | Haruskah tutup buku berurutan per bulan? | Ya | Rekomendasi | Finance Controller |
| CFG-B10 | Kebijakan PT mulai berlaku kapan? | Tanggal go-live | Rekomendasi | Finance Administrator |
| CFG-B11 | Cost Center apa yang dipakai bila tidak dipilih? | Cost Center utama PT, dibuat dari template | Rekomendasi | Finance Administrator |
| CFG-B12 | Akun bawaan untuk bank, piutang, utang, dan keperluan lain | Terisi otomatis dari daftar akun grup | Rekomendasi | Finance Controller |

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
| Tenant Administrator | Mengatur user, role, dan bahasa default; melihat jejak audit |
| Finance Administrator | Mengatur pembulatan, PT, tahun buku, dan akun default |
| Controller, Auditor | Melihat jejak audit |

## Kombinasi role yang diawasi

| Kombinasi | Perlakuan sistem | Risiko |
|---|---|---|
| Pembuat voucher + penyetuju voucher | Peringatan. Hanya boleh bila larangan menyetujui voucher sendiri tetap aktif | Voucher tanpa pemeriksaan orang kedua |
| Finance Administrator + Accountant | Peringatan | Mengubah akun default lalu memposting sendiri |
| Akun integrasi + hak menyetujui, tutup buku, atau mengubah master | Ditolak | Persetujuan tanpa manusia |

Kombinasi untuk pembelian, gudang, dan penjualan ada di [DOC-10 §2.J](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md), parameter CFG-J04.

## Sumber

[DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2.A–2.C dan §2.J, [DOC-25](../../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5, serta [DOC-09](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §3 dan §5.
