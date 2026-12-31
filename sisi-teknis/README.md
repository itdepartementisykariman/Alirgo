# Sisi Teknis

Dokumen teknis Alirgo untuk developer. Dokumen bisnis (alur, aturan, hasil meeting, panduan) ada di branch [`amal-business-proses`](https://github.com/itdepartementisykariman/Alirgo/tree/amal-business-proses/sisi-bisnis).

## Mulai dari mana

1. Baca [Panduan Engineering](arsitektur/Panduan-Engineering_DOC-12.md) §3 sampai §6: gambaran sistem, aturan yang berlaku di semua modul, dan struktur kode.
2. Lihat [keputusan arsitektur](keputusan/README.md), terutama yang masih perlu diputuskan.
3. Buka folder modul yang akan dikerjakan. Baca `spec.md`, lalu `terbuka.md`.

Untuk mereview dokumen ini, ikuti [Panduan review](PANDUAN-REVIEW.md).

## Status modul

Angka di tabel adalah jumlah bagian di tiap modul, per 31 Desember 2026. Dari 119 bagian, 56 siap dibangun, 44 sebagian, dan 19 ditahan. Di luar itu, 7 bagian sengaja tidak dibangun atau dibangun di modul lain. Rinciannya ada di tabel **Kesiapan per bagian** di tiap `spec.md`.

Lingkup go-live 29 Maret 2027 mengikuti DOC-25 K29, K30, dan K35: Finance & Accounting, Procurement, Inventory, dan penjualan unit properti. Penjualan umum dan SPK dibangun setelah go-live.

Pekerjaan tidak lagi menunggu jawaban (DOC-25 K98). Usulan dipakai mulai sekarang dan terbuka untuk koreksi. **Desain tabel dikunci 15 Januari 2027**, jadi koreksi Tech Lead perlu masuk sebelum tanggal itu. Stack yang dipakai: Go dan React ([ADR-009](keputusan/ADR-009_Stack-Go.md)), dengan login di dalam aplikasi ([ADR-008](keputusan/ADR-008_Login-dan-IAM.md)).

Bagian core yang belum lengkap, keputusan yang ditunggu, dan dampaknya bagi bisnis dirangkum di [CORE-BELUM-LENGKAP.md](CORE-BELUM-LENGKAP.md).

| Modul | Milestone | Siap | Sebagian | Ditahan | Penahan utama | Buka |
|---|---|---|---|---|---|---|
| Platform: audit, bahasa, dan akses dukungan | M0 | 1 | 2 | 0 | Kolom kode pesan di audit, rancangan akses dukungan | [spec](modul/platform/spec.md) · [data](modul/platform/data.md) · [terbuka](modul/platform/terbuka.md) |
| Fondasi: login, setup awal, PT, tahun buku, dan akses user | M1 | 5 | 2 | 0 | Cara membuat akun user baru ([ADR-008](keputusan/ADR-008_Login-dan-IAM.md)); aktivasi PT butuh M2, M9, dan M12 | [spec](modul/fondasi/spec.md) · [data](modul/fondasi/data.md) · [terbuka](modul/fondasi/terbuka.md) |
| Akun, Cost Center, dimensi, dan penomoran | M2, M6 | 1 | 4 | 0 | Penyalinan akun ke semua PT (QD-016), master referensi dimensi (QD-009), series dokumen operasional | [spec](modul/akun-dimensi/spec.md) · [data](modul/akun-dimensi/data.md) · [terbuka](modul/akun-dimensi/terbuka.md) |
| Struktur organisasi dan PT baru | M9 | 3 | 1 | 0 | Bentuk template PT (QD-016) | [spec](modul/organisasi/spec.md) · [data](modul/organisasi/data.md) · [terbuka](modul/organisasi/terbuka.md) |
| Voucher, persetujuan, dan posting | M3, M4 | 4 | 4 | 0 | Layar SCR-59 dikerjakan 22–26 Februari, jurnal antar-PT belum punya milestone | [spec](modul/voucher/spec.md) · [data](modul/voucher/data.md) · [terbuka](modul/voucher/terbuka.md) |
| Laporan dan dashboard | M5, M10 | 3 | 2 | 0 | Data bank dari M11 | [spec](modul/laporan/spec.md) · [data](modul/laporan/data.md) · [terbuka](modul/laporan/terbuka.md) |
| Saldo awal dan tutup buku | M7 | 0 | 5 | 0 | Tabel M12 dan M18, kolom template saldo awal, checklist dari modul lain | [spec](modul/tutup-buku/spec.md) · [data](modul/tutup-buku/data.md) · [terbuka](modul/tutup-buku/terbuka.md) |
| Integrasi dan rekonsiliasi transaksi | M8 | 0 | 2 | 0 | Daftar sistem luar (Q-005), data pembanding rekonsiliasi (GAP-07) | [spec](modul/integrasi/spec.md) · [data](modul/integrasi/data.md) · [terbuka](modul/integrasi/terbuka.md) |
| Rekening bank dan rekonsiliasi | M11 | 2 | 1 | 2 | Contoh file CSV bank (TA-59), model kas kecil (TA-18) | [spec](modul/bank/spec.md) · [data](modul/bank/data.md) · [terbuka](modul/bank/terbuka.md) |
| Master data operasional | M12 | 6 | 3 | 0 | Kolom NIK pemasok, sumber impor selain GFC | [spec](modul/master-data/spec.md) · [data](modul/master-data/data.md) · [terbuka](modul/master-data/terbuka.md) |
| Stok, opname, dan valuasi | M13, M16 | 5 | 4 | 1 | Kolom opname di `STOCK_RECONCILIATION`, repost di periode tertutup | [spec](modul/stok/spec.md) · [data](modul/stok/data.md) · [terbuka](modul/stok/terbuka.md) |
| Pembelian | M14 | 4 | 3 | 1 | Cara mengenali vendor "belum terdaftar"; pembayaran jenis biaya butuh Voucher Pengeluaran (M17) | [spec](modul/pembelian/spec.md) · [data](modul/pembelian/data.md) · [terbuka](modul/pembelian/terbuka.md) |
| Penjualan unit properti | M18 | 7 | 5 | 2 | Payment Entry (FD-33); jawaban Legal, DPS, dan konsultan pajak | [spec](modul/penjualan-unit/spec.md) · [data](modul/penjualan-unit/data.md) · [terbuka](modul/penjualan-unit/terbuka.md) |
| Faktur dan pembayaran | M14, juga dibutuhkan M18 | 7 | 4 | 2 | Faktur jasa tanpa pesanan (K35), jurnal refund, aturan pembatalan | [spec](modul/faktur-pembayaran/spec.md) · [data](modul/faktur-pembayaran/data.md) · [terbuka](modul/faktur-pembayaran/terbuka.md) |
| Voucher Pengeluaran dan SPK | M17; SPK setelah go-live | 5 | 2 | 4 | DP dan retensi kontraktor (TA-06); rancangan SPK belum ditulis | [spec](modul/spk-pengeluaran/spec.md) · [data](modul/spk-pengeluaran/data.md) · [terbuka](modul/spk-pengeluaran/terbuka.md) |
| Penjualan umum | M15, **setelah go-live** | 3 | 0 | 7 | Ditunda (DOC-25 K35). Untuk go-live hanya tabelnya yang dibuat | [spec](modul/penjualan/spec.md) · [data](modul/penjualan/data.md) · [terbuka](modul/penjualan/terbuka.md) |

| Status | Arti |
|---|---|
| **Siap dibangun** | Boleh dikerjakan. Bila ada yang belum pasti, default sementaranya sudah tertulis |
| **Sebagian** | Sebagian isinya boleh dikerjakan. Batasnya ditulis di kolom Catatan |
| **Ditahan** | Jangan dibangun |

Urutan dan ketergantungan antar-milestone ada di [Panduan Engineering](arsitektur/Panduan-Engineering_DOC-12.md) §9.

## Isi folder

| Folder | Isi |
|---|---|
| [modul](modul) | Satu folder per modul: `spec.md` (apa yang dibangun), `data.md` (tabel dan constraint), `terbuka.md` (yang belum pasti) |
| [keputusan](keputusan/README.md) | Keputusan arsitektur (ADR), satu file per keputusan |
| [arsitektur](arsitektur) | Panduan engineering, blueprint dan tech stack, diagram sistem, rancangan modul workflow |
| [acuan](acuan/README.md) | Dokumen sumber: spesifikasi lengkap, ERD, dan mockup |
| [arsip](arsip) | Analisis ERP grup yang lama dan integrasi GFC. Latar belakang, bukan acuan rancangan |

ERD dan mockup berupa HTML. Unduh dulu, lalu buka di browser: [ERD-Viewer](acuan/erd/ERD-Viewer.html), [Mockup-Menu](acuan/mockup/Mockup-Menu.html).

## Aturan pakai

1. Kode seperti `FR-006`, `R-03.1`, `AC-037d`, dan `ACC-VAL-025` sama di semua dokumen. Pakai kode itu di nama tes, PR, dan task.
2. Tanda ⚠ dengan nomor (mis. ⚠7) menunjuk butir bernomor sama di `terbuka.md`. Baca dulu sebelum membangun bagian itu.
3. Aturan, kriteria uji, dan tabel di folder modul disalin apa adanya dari dokumen acuan. Kesiapan, default sementara, dan saran di `terbuka.md` adalah usulan System Analyst.
4. Aturan bisnis tidak diubah lewat kode. Tanyakan dulu, perbarui dokumen, baru ubah kode.
5. Bila isi modul berbeda dari dokumen acuan dan tidak tercatat di `terbuka.md`, tanyakan ke System Analyst.
