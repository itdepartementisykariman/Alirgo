# Akun, Cost Center, dimensi, dan penomoran (M2, M6): aturan

## Aturan yang selalu berlaku

| Aturan | Kenapa | Kode |
|---|---|---|
| Jurnal hanya bisa memakai akun posting yang aktif. Akun grup hanya menjumlahkan akun di bawahnya | Angka tidak tercatat dua kali | BR-003 |
| Akun yang sudah dipakai tidak bisa dihapus, diubah jenisnya, atau dipindah induknya. Cukup dinonaktifkan dan diganti akun baru | Laporan lama tidak berubah | FR-008 |
| Akun, Cost Center, dan dimensi yang dinonaktifkan tetap tampil di laporan lama, tetapi ditolak di transaksi baru | Riwayat tetap bisa ditelusuri | BR-009, R-06.3 |
| Akun khusus satu PT wajib dipetakan ke akun grup | Laporan antar-PT bisa dijumlahkan | R-04.6 |
| Setiap rekening bank punya satu akun sendiri di buku PT pemiliknya | Saldo buku bisa dicocokkan dengan rekening koran | R-04.7 |
| Setiap baris jurnal wajib bertanda Project, dan Project itu harus ditugaskan ke PT tersebut | Neraca dan Laba Rugi per Project bisa disusun | FR-042, BR-018 |
| Akun pendapatan dan beban wajib diisi Cost Center, kecuali akunnya diatur lain | Biaya jelas milik siapa | FDD-12 |
| Satu baris hanya punya satu nilai per dimensi. Biaya yang dibagi ke dua Project ditulis dalam dua baris | Jumlah per dimensi selalu sama dengan buku besar | BR-015 |
| Nomor voucher diberikan saat posting, berurutan dan tanpa celah. Draft memakai nomor sementara | Auditor bisa memastikan tidak ada voucher yang hilang | FR-039 |
| Perubahan format nomor hanya berlaku untuk nomor berikutnya | Nomor lama tetap sah | R-07.4 |

Dua catatan untuk tabel nilai di bawah:

- Semua kode akun masih usulan sampai workshop COA, walaupun barisnya berstatus *Ditetapkan*. Yang ditetapkan adalah aturannya, misalnya satu rekening satu akun.
- CFG-F06 tidak berlaku untuk Project dan Cabang. Project wajib untuk semua akun (FR-042), dan Cabang wajib di semua baris menurut standar sementara 16 Des 2026 (CFG-F01).

## Nilai yang perlu ditetapkan

**Status:** *Ditetapkan* berarti sudah diputuskan. *Rekomendasi* berarti nilai awal yang diusulkan dan masih menunggu persetujuan pemilik keputusan. *Sebagian ditetapkan* berarti baru sebagian isinya yang diputuskan. Tanda 🔒 berarti sulit atau tidak bisa diubah setelah dipakai.

| Kode | Parameter | Pilihan | Nilai | Status | Pemilik keputusan |
|---|---|---|---|---|---|
| CFG-D01 | Sumber COA | COA grup seragam / COA klien existing / gabungan | **COA grup seragam** untuk semua PT, akun lokal opsional wajib dipetakan ke akun grup (D-ORG-09, Q-009) | Ditetapkan | Finance Controller |
| CFG-D02 | Format kode akun | Panjang dan pola digit | 4 digit, digit pertama = root type; pengecualian akun anak rekening bank `1112.nn` (induk + `.nn`, diputuskan 16 Des 2026) | Sebagian ditetapkan | Finance Controller |
| CFG-D03 | Kedalaman hierarki maksimum | Angka | 4 tingkat | Rekomendasi | Finance Administrator |
| CFG-D04 | Kewajiban Cost Center akun Laba Rugi | REQUIRED / OPTIONAL | REQUIRED | Rekomendasi | Finance Controller |
| CFG-D05 | Kewajiban Cost Center akun Neraca | REQUIRED / OPTIONAL / NOT_ALLOWED | OPTIONAL | Rekomendasi | Finance Controller |
| CFG-D06 | Metode muat COA awal | Template oleh tim implementasi / impor mandiri | Template oleh tim implementasi | Rekomendasi | Tim implementasi |
| CFG-D07 | Akun khusus wajib | Round-off, Laba Ditahan, Saldo Awal Sementara | Ketiganya wajib ada: 5240 Selisih pembulatan, 3200 Laba ditahan, 3900 Saldo awal sementara | Rekomendasi | Finance Controller |
| CFG-D08 | Akun GL bank | Satu akun per rekening / satu akun dipakai beberapa rekening | **Satu akun `1112.nn` per rekening**, di buku PT pemilik rekening (D-ORG-13, D-13 ERD). Satu akun bank tidak boleh dipakai beberapa PT. **Diputuskan 16 Des 2026 (DOC-25 §5 A5):** 1 rekening = 1 PT; rekening yang kini dipakai bersama wajib dipisah sebelum go-live | Ditetapkan 16 Des 2026 | Finance Controller grup + Treasury Grup |
| CFG-D09 | Akun antar-PT | Kode akun piutang dan utang antar-PT | 1130 Piutang antar-PT, 2140 Utang antar-PT; baris ke akun ini wajib PT lawan | Rekomendasi | Finance Controller grup |
| CFG-E01 | Struktur Cost Center | Per departemen / fungsi / lokasi | Per fungsi | Rekomendasi | Finance Controller |
| CFG-E02 | Format kode | Pola | `CC-<SINGKATAN>` | Rekomendasi | Finance Administrator |
| CFG-E03 | Kedalaman hierarki maksimum | Angka | 3 tingkat | Rekomendasi | Finance Administrator |
| CFG-E04 | Cost Center bersama lintas Company | Tidak didukung (per Company) | Per Company | Rekomendasi | Finance Controller |
| CFG-F01 | Daftar dimensi awal (label) | Teks | **Standar sementara** (16 Des 2026, DOC-25 §5 A4, TA-03): **Cabang** (wajib semua baris), **Project** (bertingkat), **Cost Center**, **Unit Bisnis** (opsional). PT bukan dimensi (sudah Company). Catatan: dimensi baru dapat ditambah tanpa perubahan kode (FR-010); menghapus atau mewajibkan dimensi setelah ada transaksi berdampak ke histori (FR-013), jadi daftar dikunci sebelum go-live | Ditetapkan sementara 16 Des 2026 | Finance Controller |
| CFG-F02 🔒 | Fieldname per dimensi | snake_case, unik, bukan kata cadangan | Turunan label, mis. `project` | Rekomendasi | Tim implementasi |
| CFG-F03 | Master referensi per dimensi | Master modul ERP yang diizinkan / Nilai Dimensi Generik | Usulan: master modul, bukan teks bebas (Cabang → Master Cabang, Project → ORG_UNIT, Cost Center → Master Cost Center, Unit Bisnis → Master Unit Bisnis). Konfirmasi Finance (QD-009, GAP-06) | Usulan | Finance + Data Owner |
| CFG-F04 | Kolom tampilan pencarian nilai | Kode, nama | Kode + nama | Rekomendasi | Finance Administrator |
| CFG-F05 | Pengaturan per Company: aktif, nilai default | Ya/Tidak, nilai | Aktif, tanpa default | Rekomendasi | Finance Administrator |
| CFG-F06 | Wajib untuk akun Neraca / Laba Rugi per Company | Ya / Tidak | Neraca Tidak, Laba Rugi sesuai dimensi. **Tidak berlaku untuk `project`**, yang selalu wajib di Neraca dan Laba Rugi (FR-042); Cabang mengikuti CFG-F01/CFG-F03 | Rekomendasi | Finance Controller |
| CFG-F07 | Dimension Filter (akun, mode ALLOW/RESTRICT, nilai, wajib) | Daftar | Hanya bila ada kebutuhan kontrol spesifik | Rekomendasi | Finance Controller |
| CFG-F08 | Batas jumlah dimensi aktif per tenant | Angka | 15 — **Ditetapkan (7 Des 2026, penerapan usulan)** (QD-013) | Ditetapkan 7 Des 2026 | Solution Architect |
| CFG-F09 | Penyimpanan nilai dimensi | uuid / kode master | uuid — **Ditetapkan (7 Des 2026, penerapan usulan)** (QD-012) | Ditetapkan 7 Des 2026 | Solution Architect |
| CFG-G01 | Tipe voucher aktif | JOURNAL, OPENING, REVERSAL, tipe per modul operasional ERP | JOURNAL, OPENING, REVERSAL + tipe modul yang go-live | Rekomendasi | Finance Controller |
| CFG-G02 | Perlu approval per tipe | Ya / Tidak | JOURNAL Ya, OPENING Ya (impor), REVERSAL Ya, modul operasional ERP Tidak. Voucher dari Delivery Note, Purchase Receipt, Sales Invoice, Purchase Invoice, Stock Entry, dan Stock Reconciliation diposting otomatis tanpa approval voucher FD-09; Payment Entry tetap mengikuti aturan approval tipe voucher (BR-OPS-012, **Ditetapkan 7 Des 2026**) | Ditetapkan 7 Des 2026 | Finance Controller |
| CFG-G03 | Auto-post setelah approval per tipe | Ya / Tidak | JOURNAL Tidak, OPENING Ya, REVERSAL Tidak — **Ditetapkan (7 Des 2026, penerapan usulan)**. Payment Entry Tidak: diposting Accounting (`voucher.post`) setelah disetujui dan uang berpindah (FDD-01, SOP-34) | Ditetapkan 7 Des 2026 | Finance Controller |
| CFG-G04 | Pattern series per tipe | Token `{PREFIX}`, `{COMPANY}`, `{FY}`, `{YYYY}`, `{MM}`, `{#…#}` | `JV/{FY}/{#####}`, `OB/{FY}/{###}`, `RV/{FY}/{#####}`, modul `XX/{FY}/{MM}/{####}` — **Ditetapkan (7 Des 2026, penerapan usulan)**. Seri dokumen operasional di CFG-SL05 dan CFG-PU05 | Ditetapkan 7 Des 2026 | Finance Controller |
| CFG-G05 🔒 | Reset per series | NEVER / FISCAL_YEAR / MONTHLY | FISCAL_YEAR; modul volume tinggi MONTHLY | Rekomendasi | Finance Controller |
| CFG-G06 | Waktu pemberian nomor | ON_POST / ON_SAVE | ON_POST | Ditetapkan | Finance Controller |
| CFG-G07 | Series reversal | Series REVERSAL sendiri / series voucher asal | Series REVERSAL — **Ditetapkan (7 Des 2026, penerapan usulan)** (QD-015) | Ditetapkan 7 Des 2026 | Finance Controller |
| CFG-G08 | Sertakan `{COMPANY}` di nomor | Ya / Tidak | Tidak (nomor sudah unik per Company) | Rekomendasi | Finance Administrator |

## Sumber

[DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2 dan [DOC-09](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §5.
