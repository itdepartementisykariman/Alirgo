# Voucher, persetujuan, dan posting (M3, M4): alur

Voucher adalah catatan transaksi yang masuk ke pembukuan. Modul ini mengurus perjalanannya: dibuat, disetujui, lalu diposting ke buku besar. Voucher yang sudah diposting tidak bisa diubah, jadi kesalahan diperbaiki dengan jurnal pembalik.

| | |
|---|---|
| Dipakai oleh | Accountant (membuat, mengajukan, memposting), penyetuju yaitu Finance Manager, dan Finance Controller untuk nilai mulai Rp 50.000.000. Finance Administrator mengatur alur persetujuan dan Finance Controller menyetujui perubahannya. Auditor bisa melihat |
| Kapan | Setiap ada transaksi yang dijurnal manual, ada transaksi dengan PT lain, atau ada jurnal yang perlu dikoreksi |
| File lain | [aturan.md](aturan.md) · [keputusan.md](keputusan.md) |

## Alur singkat

```mermaid
flowchart TD
    A["Accountant<br/>Buat voucher, lampirkan bukti"] --> B{"Semua isian<br/>lolos pemeriksaan?"}
    B -->|Belum| A
    B -->|Ya| C["Accountant<br/>Ajukan voucher"]
    C --> D{"Penyetuju<br/>Setuju?"}
    D -->|"Tidak, dengan alasan"| A
    D -->|Ya| E["Accountant atau Penyetuju<br/>Posting voucher"]
    E --> F["Sistem memberi nomor resmi<br/>dan mencatat ke buku besar"]
    F --> G{"Ada<br/>kesalahan?"}
    G -->|Ya| H["Accountant<br/>Buat jurnal pembalik<br/>dan voucher koreksi"]
    H --> C
    G -->|Tidak| I["Selesai"]
```

Voucher mulai Rp 50.000.000 perlu dua persetujuan: Finance, lalu Finance Controller. Keduanya harus orang yang berbeda (DOC-25 K67). Bila voucher menyangkut PT lain, sistem langsung membuat jurnal pasangannya di PT lawan saat voucher diposting. Voucher yang gagal diposting setelah disetujui diusulkan dikembalikan oleh penyetujunya. Lihat [keputusan.md](keputusan.md#dipakai-sebagai-usulan).

## Membuat dan mengajukan jurnal umum

_SOP-05_

| Item | Isi |
|---|---|
| Tujuan | Mencatat jurnal manual yang benar dan siap disetujui. |
| Pelaksana | Accountant (`voucher.create`, `voucher.submit`) |
| Frekuensi/pemicu | Setiap ada transaksi yang harus dijurnal manual (mis. akrual, penyesuaian, reklasifikasi). |
| Prasyarat | Company aktif; periode tanggal posting berstatus OPEN; bukti transaksi tersedia. |
| Menu | Accounting → Voucher List (SCR-11) → **Baru** → Voucher (SCR-12) |

**Contoh:** pembayaran sewa kantor November 2026 sebesar 15.000.000.

| Baris | Akun | Cost Center | Project | Debit | Kredit |
|---|---|---|---|---|---|
| 1 | 5120 Beban Sewa | CC-FIN | PRJ-001 | 15.000.000 | |
| 2 | 1120 Bank | | PRJ-001 | | 15.000.000 |

Tidak ada kolom cabang. Bila biayanya milik satu cabang, pilih sub-project cabang itu di kolom Project (DOC-25 K27).

**Langkah**

1. Pastikan Company aktif di header adalah CMP-A1.
2. Buka **Accounting → Voucher List**, klik **Baru**.
3. Pilih **Tipe voucher** JOURNAL.
4. Isi **Tanggal dokumen**, **Tanggal posting** (mis. 2026-11-30), dan **Deskripsi** ("Sewa kantor November 2026"). Isi **Referensi eksternal** bila ada.
5. Isi baris pada grid: pilih **Akun**, **Cost Center**, nilai dimensi (ketik kode/nama lalu pilih), dan **Debit** atau **Kredit** saja.
6. Periksa footer: **Selisih** harus 0.
7. Klik **Simpan**. Voucher berstatus DRAFT dengan referensi sementara (mis. `Draft/7K2Q`).
8. Buka tab **Lampiran**, unggah bukti (PDF/JPG/PNG/XLSX/CSV, maks. 10 MB per file, 20 file per voucher), tambahkan komentar bila perlu.
9. Klik **Validasi** untuk memeriksa semua aturan. Perbaiki setiap pesan di panel validasi.
10. Klik **Submit**. Status menjadi SUBMITTED dan voucher masuk Approval Inbox approver.

| Item | Isi |
|---|---|
| Kontrol | Draft hanya dapat diubah oleh pembuatnya. Draft boleh disimpan walau belum seimbang, tetapi tidak dapat disubmit. Sistem membulatkan nominal saat Anda keluar dari field. Voucher yang sudah disubmit tidak dapat ditarik kembali; minta approver menolak bila ada kesalahan (FDD-04). Untuk membatalkan draft, klik **Batalkan draft**. |
| Hasil | Voucher SUBMITTED, atau APPROVED langsung bila tipe voucher tidak memerlukan approval. |
| Referensi | FD-08, FD-12; FR-014–FR-016, FR-023; SWL-02, SD-02 |

**Masalah umum**

| Pesan | Tindakan |
|---|---|
| ACC-VAL-003 | Periode tertutup. Ganti tanggal posting ke periode OPEN atau minta Controller (SOP-11). |
| ACC-VAL-004 / 005 | Ganti akun dengan akun posting yang aktif. |
| ACC-VAL-006 | Seimbangkan debit dan kredit. |
| ACC-VAL-007 | Isi debit atau kredit saja, nilai lebih dari nol. |
| ACC-VAL-008 / 009 | Isi atau kosongkan Cost Center sesuai akun; pilih Cost Center posting yang aktif. |
| ACC-VAL-010 / 011 / 012 | Isi dimensi wajib atau pilih nilai lain yang diizinkan untuk akun tersebut. |
| ACC-VAL-030 | Belum ada aturan approval. Hubungi Finance Administrator. |
| ACC-VAL-032 | Company belum aktif. Hubungi Finance Administrator. |
| ACC-VAL-044 | Ada baris untuk project di luar project yang Anda pegang (CFG-P08 = Ya, DOC-25 K26, **Usulan**). Pilih project yang Anda pegang, atau minta Finance pemegang project itu atau Finance HO yang mencatatnya. |

## Menyetujui atau menolak voucher

_SOP-06_

| Item | Isi |
|---|---|
| Tujuan | Meninjau voucher sesuai kewenangan sebelum diposting. |
| Pelaksana | Approver (`voucher.approve`), mis. ua.apr1 |
| Frekuensi/pemicu | Harian, atau setiap ada notifikasi voucher masuk antrean. |
| Prasyarat | Anda punya role approver untuk step yang aktif di Company tersebut. |
| Menu | Home → Approval Inbox (SCR-13) |

**Langkah**

1. Buka **Home → Approval Inbox**. Urutkan berdasarkan **umur antrean** untuk mendahulukan yang terlama.
2. Klik voucher untuk membuka detail. Periksa header, baris, Cost Center, dimensi, lampiran, dan komentar.
3. Bila sesuai, klik **Approve**.
4. Bila tidak sesuai, klik **Reject**, isi **alasan** (wajib) yang jelas agar pembuat dapat memperbaiki, lalu konfirmasi.
5. Fitur **Delegasi** belum tersedia saat go-live; direncanakan fase P1 (CFG-H06 = Tidak, ditetapkan 7 Des 2026). Bila penyetuju, misalnya DBO, berhalangan, minta Tenant Administrator memberi hak sementara ke pengganti dengan tanggal berakhir. Pengajuan milik pengganti sendiri tetap menunggu DBO tetap (DOC-25 K50, K87).

| Item | Isi |
|---|---|
| Kontrol | Anda tidak dapat menyetujui voucher buatan sendiri bila self-approval tidak diizinkan (SOD-01); khusus DBO, langkah persetujuan DBO pada voucher yang Anda ajukan disetujui otomatis dan langkah berikutnya tetap berjalan. Anda juga tidak dapat menyetujui dua step pada voucher yang sama (SOD-02). Setelah step terakhir disetujui, voucher menjadi APPROVED. Bila tipe voucher diatur auto-post, sistem langsung memposting atas nama Anda. |
| Hasil | Voucher APPROVED (atau POSTED bila auto-post), atau REJECTED dengan alasan dan pembuat mendapat notifikasi. |
| Referensi | FD-09; FR-017, FR-018, FR-022; SWL-02 |

**Masalah umum**

| Pesan | Tindakan |
|---|---|
| ACC-VAL-013 | Anda pembuat voucher atau sudah menyetujui step lain. Serahkan ke approver lain. |
| ACC-VAL-022 | Isi alasan penolakan. |
| ACC-VAL-014 | Anda tidak memiliki izin approve untuk Company ini. Hubungi Tenant Administrator. |

## Memposting voucher

_SOP-07_

| Item | Isi |
|---|---|
| Tujuan | Membukukan voucher yang sudah disetujui ke General Ledger. |
| Pelaksana | Accountant atau Approver dengan `voucher.post` |
| Frekuensi/pemicu | Setelah voucher APPROVED (notifikasi "menunggu posting"). |
| Prasyarat | Voucher APPROVED; periode tanggal posting masih OPEN. |
| Menu | Accounting → Voucher List (SCR-11), filter status APPROVED → Voucher (SCR-12) |

**Langkah**

1. Buka **Voucher List**, filter **Status = APPROVED**.
2. Buka voucher, periksa kembali tanggal posting dan periode.
3. Klik **Posting** sekali saja dan tunggu hingga selesai.
4. Catat **nomor voucher** yang muncul (mis. JV/2026/00001). Klik **Lihat GL** untuk memeriksa hasil pembukuan.

| Item | Isi |
|---|---|
| Kontrol | Sistem memvalidasi ulang semua aturan saat posting karena master atau periode bisa berubah sejak submit. Bila gagal, tidak ada yang tersimpan sebagian: tidak ada GL, nomor, maupun perubahan status. Mengklik dua kali tidak menyebabkan posting ganda. Akses dukungan platform tidak dapat memposting (SOD-06). |
| Hasil | Status POSTED, nomor voucher final, GL entry terbentuk. |
| Referensi | FD-10; FR-019, FR-020, FR-024, FR-039; SWL-02, SD-02 |

**Masalah umum**

| Pesan | Tindakan |
|---|---|
| ACC-VAL-003 | Periode sudah ditutup sejak voucher disetujui. Koordinasikan dengan Controller. |
| ACC-VAL-016 | Selisih pembulatan melebihi batas round-off. Kembalikan ke pembuat untuk diseimbangkan (minta approver reject). |
| ACC-VAL-017 / 018 | Setup atau series belum lengkap. Hubungi Finance Administrator. |
| Error teknis + correlation ID | Coba posting lagi; bila tetap gagal, laporkan correlation ID ke Service Desk. |

## Koreksi dan reversal voucher

_SOP-08_

| Item | Isi |
|---|---|
| Tujuan | Memperbaiki voucher yang sudah POSTED tanpa menghapus jejak. |
| Pelaksana | Accountant (`voucher.reverse`); posting reversal oleh pemegang `voucher.post` |
| Frekuensi/pemicu | Saat ditemukan kesalahan pada voucher POSTED. |
| Prasyarat | Voucher asal berstatus POSTED dan belum direversal; ada periode OPEN untuk tanggal reversal. |
| Menu | Accounting → Voucher List (SCR-11) → Voucher (SCR-12) |

**Langkah**

1. Buka voucher POSTED yang salah (mis. JV/2026/00001).
2. Klik **Reversal**.
3. Isi **Alasan** (wajib).
4. Periksa **Tanggal posting reversal**: default tanggal voucher asal bila periodenya masih OPEN; bila sudah tertutup, default tanggal pertama periode terbuka berikutnya. Anda dapat memilih tanggal lain di periode OPEN.
5. Centang **Buat voucher koreksi** bila ingin langsung membuat jurnal pengganti.
6. Klik **Buat Reversal**. Sistem membuat voucher tipe REVERSAL dengan sisi debit/kredit dibalik dan tertaut ke voucher asal.
7. Ajukan reversal untuk approval (SOP-05 langkah 10), lalu posting setelah disetujui (SOP-07).
8. Bila memilih voucher koreksi, buka draft JOURNAL yang dibuat (berisi salinan baris asal dengan referensi "mengoreksi JV/2026/00001"), perbaiki baris, lalu submit seperti biasa.

| Item | Isi |
|---|---|
| Kontrol | Voucher POSTED tidak dapat diedit atau dihapus. Satu voucher hanya dapat direversal sekali. Reversal tidak dapat diberi tanggal di periode CLOSED. Saat reversal POSTED, voucher asal berubah menjadi REVERSED. Reversal parsial belum didukung **(Perlu konfirmasi)**. |
| Hasil | Voucher asal REVERSED, voucher reversal POSTED dengan nomor dari series REVERSAL, dan (opsional) voucher koreksi baru. |
| Referensi | FD-11; FR-021; SWL-06, SD-06 |

**Masalah umum**

| Pesan | Tindakan |
|---|---|
| ACC-VAL-015 | Voucher POSTED tidak dapat diubah. Gunakan **Reversal**. |
| ACC-VAL-021 | Voucher sudah direversal. Buka tautan reversal yang ditampilkan. |
| ACC-VAL-003 | Pilih tanggal reversal di periode OPEN. |
| ACC-VAL-022 | Isi alasan reversal. |

## Alokasi biaya bersama PT

_SOP-24_

| Item | Isi |
|---|---|
| Tujuan | Membebankan biaya PT yang tidak terkait satu project (overhead, biaya umum) ke project yang diikuti PT, agar laporan per project lengkap. |
| Pelaksana | Accountant PT; approval sesuai aturan PT |
| Frekuensi/pemicu | Bulanan, sebelum tutup buku (SOP-17 H+1). |
| Prasyarat | Biaya bersama sudah dicatat ke project penampung **"Umum – PT x"**; persentase tiap project sudah diisi Finance, totalnya 100%, dan punya tanggal mulai berlaku (diputuskan 17 Des 2026, DOC-25 K18). |
| Menu | Accounting → Voucher (SCR-12) |

**Langkah**

1. Jalankan Laba Rugi porsi PT di project "Umum – PT x" untuk periode berjalan (SCR-33).
2. Hitung porsi tiap project sesuai persentase yang berlaku di bulan itu. Pastikan totalnya 100%. Contoh: sewa kantor HO dipakai tiga project dengan porsi 50%, 30%, dan 20%.
3. Buat voucher JOURNAL: kredit akun beban di project "Umum", debit akun beban yang sama di setiap project penerima. Pastikan setiap project seimbang, dibantu akun Rekening antar-project bila perlu (BR-017).
4. Lampirkan perhitungan alokasi, lalu submit (SOP-05).

| Item | Isi |
|---|---|
| Kontrol | Setelah alokasi, saldo beban project "Umum" untuk periode tersebut seharusnya nol atau dijelaskan. Voucher tidak seimbang per project ditolak (ACC-VAL-034). |
| Hasil | Biaya bersama terbagi ke project. |
| Referensi | FR-042, BR-017; CFG-Q06; `Struktur-Organisasi_DOC-13.md` §3.4 |

## Jurnal antar-PT dan template jurnal

_SOP-26_

| Item | Isi |
|---|---|
| Tujuan | Mencatat transaksi yang melibatkan lebih dari satu PT (mutasi kas antar-PT, biaya bersama yang dibayar satu PT) tanpa mencampur buku PT, dan mempercepat jurnal rutin dengan template. |
| Pelaksana | Accountant PT pencatat, termasuk Accountant grup yang memegang beberapa PT; approval sesuai aturan PT. Kelola template: Finance Administrator (`master.manage`). |
| Frekuensi/pemicu | Setiap ada transaksi dengan PT lain; jurnal rutin. |
| Prasyarat | Akun 1130 Piutang antar-PT dan 2140 Utang antar-PT aktif di kedua PT. Project ditugaskan ke masing-masing PT pada tanggal posting. Periode kedua PT OPEN. |
| Menu | Accounting → Voucher (SCR-12); Accounting → Journal Template (SCR-36) |

**Langkah: jurnal antar-PT**

1. Pilih Company = PT yang mengeluarkan atau menerima uang (PT pencatat). Satu voucher hanya untuk PT ini.
2. Pilih jenis entri: **Contra Entry** untuk mutasi kas antar-PT, **Bank Entry** untuk pembayaran lewat bank, atau **Journal Entry**.
3. Isi baris di PT Anda. Untuk porsi PT lain, pakai akun **1130 Piutang antar-PT** (bila PT lain berutang kepada PT Anda) atau **2140 Utang antar-PT**, lalu isi PT lawan.
4. Di panel **Pasangan antar-PT**, isi sisi PT lawan: akun lawan, project, dan rekening bank PT lawan bila ada.
5. Periksa pratinjau voucher pasangan, lalu submit (SOP-05). Saat voucher Anda diposting, sistem membuat dan **langsung memposting** voucher pasangan di PT lawan, lalu menautkan keduanya. PT lawan tidak perlu menyetujui; voucher pasangan tampil di buku PT lawan untuk ditinjau (D-ORG-18).

**Langkah: memakai template**

1. Di Voucher form, klik **Dari template** dan pilih template.
2. Isi jumlah total. Sistem mengisi baris dan menghitung porsi persentase.
3. Periksa dan ubah baris bila perlu, lalu submit.

**Template awal**

| Template | Voucher PT pencatat | Voucher pasangan otomatis |
|---|---|---|
| 1. Biaya gym PT A1 (Bank Entry) | Dr 5210 Beban operasional 15 jt (Project A1) / Cr Bank PT A1 15 jt (Project A1) | — |
| 2. Alokasi biaya bersama Project E2 60/40 | PT C3a: Dr 5110 Beban pokok proyek 30 jt (E2), Dr 1130 Piutang antar-PT (PT C3b) 20 jt (E2) / Cr Bank PT C3a 50 jt (E2) | PT C3b: Dr 5110 20 jt (E2) / Cr 2140 Utang antar-PT (PT C3a) 20 jt (E2) |
| 3. Mutasi kas antar-PT A1 → B1a (Contra Entry) | PT A1: Dr 1130 Piutang antar-PT (PT B1a) 40 jt (A1) / Cr Bank PT A1 40 jt (A1) | PT B1a: Dr Bank PT B1a 40 jt (B1) / Cr 2140 Utang antar-PT (PT A1) 40 jt (B1) |

| Item | Isi |
|---|---|
| Kontrol | Voucher yang memakai akun atau rekening PT lain ditolak (ACC-VAL-039). Akun antar-PT tanpa PT lawan ditolak (ACC-VAL-036). Bila voucher pasangan gagal dibuat, posting voucher asal dibatalkan. Reversal satu voucher membalik keduanya. Saldo 1130 di satu PT harus sama dengan 2140 di PT lawan. Voucher pasangan diposting otomatis tanpa approval terpisah di PT lawan, tetap terlihat di buku PT lawan, dan hanya dapat dibatalkan berpasangan (D-ORG-18, ditetapkan 7 Des 2026). Aturan yang sama berlaku untuk transfer stok antar-PT (SOP-31). |
| Hasil | Buku setiap PT tetap seimbang; transaksi antar-PT dapat ditelusuri dari kedua sisi. |
| Referensi | FD-08 (R-08.9, R-08.10), FD-30, FD-32; FR-056, FR-058; D-ORG-15, D-ORG-18; BR-017, BR-023 |

**Masalah umum**

| Kondisi | Tindakan |
|---|---|
| ACC-VAL-039 | Anda memakai akun/rekening PT lain. Ganti dengan 1130/2140 dan isi pasangan. |
| ACC-VAL-033 di sisi pasangan | Project belum ditugaskan ke PT lawan. Hubungi Finance Controller grup (SOP-23). |
| Periode PT lawan tertutup | Posting ditolak. Minta Controller PT lawan atau pilih tanggal di periode OPEN. |

## Mengubah alur persetujuan

_SOP-39_

Berlaku untuk semua dokumen yang memerlukan persetujuan, bukan hanya voucher. Menurut usulan K73, layarnya dikerjakan 22–26 Februari 2027.

> Rancangan 29 Des 2026 (DOC-25 K73). Jadwalnya mengikuti usulan yang diputuskan tim proyek (K98). Sampai layarnya ada, perubahan dikerjakan developer berdasarkan persetujuan tertulis Finance Controller.

| Item | Isi |
|---|---|
| Tujuan | Penyetuju dan batas nilai tiap dokumen selalu sesuai kewenangan yang berlaku. |
| Pelaksana | Finance Administrator (menyusun dan mengajukan); Finance Controller (menyetujui) |
| Pemicu | Batas nilai berubah, jabatan penyetuju berubah, atau ada langkah baru. |
| Prasyarat | Perubahannya sudah disepakati pemilik prosesnya. |
| Menu | Settings → Workflow (SCR-59) |

**A. Mengubah alur (Finance Administrator)**

1. Buka **Alur Persetujuan**, pilih jenis dokumen, lalu klik **Buat versi baru**.
2. Ubah batas nilai di langkahnya. Bila hanya satu PT yang berbeda, isi nilai PT itu di langkah yang sama.
3. Bila perlu, tambah atau hapus langkah. Langkah bergembok tidak dapat dihapus.
4. Isi alasan perubahan, lalu klik **Periksa**. Kesalahan harus diperbaiki; peringatan dibaca dan ditindaklanjuti.
5. Klik **Ajukan**. Versi lama tetap berlaku sampai versi baru disetujui.

**B. Menyetujui (Finance Controller)**

1. Buka versi yang diajukan dan baca bagian **Yang berubah** beserta alasannya.
2. Klik **Setujui**, atau **Kembalikan** dengan alasan.

**C. Penyetuju berhalangan.** Jangan mengubah alurnya. Tenant Administrator memberi hak sementara ke pengganti dengan tanggal berakhir (SOP-18).

Kontrol: pengaju tidak dapat menyetujui perubahannya sendiri (SOD-15). Dokumen yang sudah diajukan tetap memakai batas lama. Referensi: FD-49; SCR-59; DOC-24 FR-WF-027–029, WF-VAL-012–014.

## Yang tidak diurus modul ini

| Hal | Modul |
|---|---|
| Daftar akun, Cost Center, jenis voucher, dan format nomor | [Akun, Cost Center, dimensi, dan penomoran](../akun-dimensi/alur.md) |
| Faktur, Payment Entry, piutang, dan utang | [Faktur dan pembayaran](../faktur-pembayaran/alur.md) |
| SPK, Voucher Pengeluaran, dan pengeluaran tanpa PO | [SPK dan Voucher Pengeluaran](../spk-pengeluaran/alur.md) |
| Jurnal yang terbentuk otomatis dari dokumen gudang, pembelian, dan penjualan | [Integrasi dan rekonsiliasi transaksi](../integrasi/alur.md) |
| Jurnal dari rekening koran, rekonsiliasi bank, dan pemindahan dana antar-project | [Rekening bank dan rekonsiliasi](../bank/alur.md) |
| Saldo awal dan tutup buku | [Saldo awal dan tutup buku](../tutup-buku/alur.md) |

## Sumber

[DOC-11](../../panduan/SOP-dan-Panduan-Pengguna_DOC-11.md) SOP-05, SOP-06, SOP-07, SOP-08, SOP-24, SOP-26, SOP-39. Rancangan layarnya ada di [spesifikasi teknis](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/voucher/spec.md).
