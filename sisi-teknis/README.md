# Sisi Teknis

Dokumen teknis Alirgo untuk developer. Dokumen bisnis (alur, aturan, hasil meeting, panduan) ada di branch [`amal-business-proses`](https://github.com/itdepartementisykariman/Alirgo/tree/amal-business-proses/sisi-bisnis).

## Mulai dari mana

1. Baca [Panduan Engineering](arsitektur/Panduan-Engineering_DOC-12.md) §3 sampai §6: gambaran sistem, aturan yang berlaku di semua modul, dan struktur kode.
2. Lihat [keputusan arsitektur](keputusan/README.md), terutama yang masih perlu diputuskan.
3. Buka folder modul yang akan dikerjakan. Baca `spec.md`, lalu `terbuka.md`.

Untuk mereview dokumen ini, ikuti [Panduan review](PANDUAN-REVIEW.md).

## Status modul

Angka di tabel adalah jumlah bagian di tiap modul. Dari 85 bagian, 33 siap dibangun, 38 sebagian, dan 14 ditahan. Di luar itu, 3 bagian sengaja tidak dibangun dan 1 diusulkan pindah modul. Rinciannya ada di tabel **Kesiapan per bagian** di tiap `spec.md`.

Bagian core yang belum lengkap, keputusan yang ditunggu, dan dampaknya bagi bisnis dirangkum di [CORE-BELUM-LENGKAP.md](CORE-BELUM-LENGKAP.md).

| Modul | Milestone | Siap | Sebagian | Ditahan | Penahan utama | Buka |
|---|---|---|---|---|---|---|
| Platform: audit, bahasa, dan akses dukungan | M0 | 1 | 2 | 0 | Kolom kode pesan di audit, rancangan akses dukungan | [spec](modul/platform/spec.md) · [data](modul/platform/data.md) · [terbuka](modul/platform/terbuka.md) |
| Fondasi: login, setup awal, PT, tahun buku, dan akses user | M1 | 5 | 1 | 1 | [ADR-001](keputusan/ADR-001_Isolasi-Tenant.md), [ADR-008](keputusan/ADR-008_Login-dan-IAM.md) | [spec](modul/fondasi/spec.md) · [data](modul/fondasi/data.md) · [terbuka](modul/fondasi/terbuka.md) |
| Akun, Cost Center, dimensi, dan penomoran | M2, M6 | 1 | 4 | 0 | Template COA grup (QD-016), master referensi dimensi (QD-009), series dokumen operasional | [spec](modul/akun-dimensi/spec.md) · [data](modul/akun-dimensi/data.md) · [terbuka](modul/akun-dimensi/terbuka.md) |
| Struktur organisasi dan PT baru | M9 | 3 | 1 | 0 | Bentuk template PT (QD-016) | [spec](modul/organisasi/spec.md) · [data](modul/organisasi/data.md) · [terbuka](modul/organisasi/terbuka.md) |
| Voucher, persetujuan, dan posting | M3, M4 | 3 | 4 | 0 | Tabel `WORKFLOW_*` belum masuk ERD ([ADR-007](keputusan/ADR-007_Model-Persetujuan.md)), jurnal antar-PT belum punya milestone | [spec](modul/voucher/spec.md) · [data](modul/voucher/data.md) · [terbuka](modul/voucher/terbuka.md) |
| Laporan dan dashboard | M5, M10 | 2 | 2 | 0 | Data dari M6 dan M11 | [spec](modul/laporan/spec.md) · [data](modul/laporan/data.md) · [terbuka](modul/laporan/terbuka.md) |
| Saldo awal dan tutup buku | M7 | 0 | 2 | 0 | Kolom template saldo awal, kebutuhan jurnal penutup tahun belum ditulis (GAP-01) | [spec](modul/tutup-buku/spec.md) · [data](modul/tutup-buku/data.md) · [terbuka](modul/tutup-buku/terbuka.md) |
| Integrasi dan rekonsiliasi transaksi | M8 | 0 | 2 | 0 | Daftar sistem luar (Q-005), data pembanding rekonsiliasi | [spec](modul/integrasi/spec.md) · [data](modul/integrasi/data.md) · [terbuka](modul/integrasi/terbuka.md) |
| Rekening bank dan rekonsiliasi | M11 | 2 | 1 | 2 | Contoh file CSV bank, model kas kecil (TA-18) | [spec](modul/bank/spec.md) · [data](modul/bank/data.md) · [terbuka](modul/bank/terbuka.md) |
| Master data operasional | M12 | 5 | 3 | 1 | Akun per Item Group, sumber impor selain GFC | [spec](modul/master-data/spec.md) · [data](modul/master-data/data.md) · [terbuka](modul/master-data/terbuka.md) |
| Stok, opname, dan valuasi | M13, M16 | 4 | 3 | 1 | Tabel workflow untuk persetujuan opname | [spec](modul/stok/spec.md) · [data](modul/stok/data.md) · [terbuka](modul/stok/terbuka.md) |
| Pembelian | M14 | 1 | 4 | 1 | Tabel workflow, master Jenis Biaya (TA-09) | [spec](modul/pembelian/spec.md) · [data](modul/pembelian/data.md) · [terbuka](modul/pembelian/terbuka.md) |
| Penjualan | M15 | 4 | 3 | 2 | Sistem gym (OQ-FIN-12); modul properti di luar go-live | [spec](modul/penjualan/spec.md) · [data](modul/penjualan/data.md) · [terbuka](modul/penjualan/terbuka.md) |
| Faktur dan pembayaran | M14, M15 | 2 | 6 | 2 | Baris pajak untuk uang muka, jurnal refund, aturan pembatalan | [spec](modul/faktur-pembayaran/spec.md) · [data](modul/faktur-pembayaran/data.md) · [terbuka](modul/faktur-pembayaran/terbuka.md) |
| SPK dan Voucher Pengeluaran | M17 | **Ditahan seluruhnya** |  |  | Rancangan layar dan tabel belum ada, DP dan retensi (TA-06) | [spec](modul/spk-pengeluaran/spec.md) · [data](modul/spk-pengeluaran/data.md) · [terbuka](modul/spk-pengeluaran/terbuka.md) |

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
