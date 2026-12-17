# Platform: audit, bahasa, dan akses dukungan (M0): alur

Modul ini mengurus tiga hal yang dipakai seluruh sistem. Pertama, catatan tentang siapa mengubah apa dan kapan. Kedua, izin sementara bagi tim dukungan sistem untuk membantu saat ada masalah. Ketiga, bahasa tampilan, Inggris atau Indonesia.

| | |
|---|---|
| Dipakai oleh | Auditor dan Controller (jejak audit), Tenant Administrator (akses dukungan dan bahasa default), semua pengguna (bahasa sendiri) |
| Kapan | Setiap bulan setelah tutup buku untuk jejak audit; saat tim dukungan meminta akses; kapan saja untuk bahasa |
| File lain | [aturan.md](aturan.md) · [keputusan.md](keputusan.md) |

## Alur singkat

```mermaid
flowchart TD
    A["Tim dukungan sistem<br/>Ajukan akses: alasan, PT,<br/>dan lama waktunya"] --> B{"Tenant Administrator<br/>setuju?"}
    B -->|Tidak| C["Ditolak dengan alasan"]
    B -->|Ya| D["Sesi dibuka,<br/>paling lama 4 jam"]
    D --> E["Semua tindakan tercatat<br/>di jejak audit"]
    E --> F["Sesi berakhir: diakhiri<br/>atau habis waktunya"]
    F --> G["Auditor dan Controller<br/>Periksa jejak audit setiap bulan"]
```

Diagram ini menggambarkan akses dukungan. Jejak audit juga mencatat tindakan pengguna biasa, bukan hanya tim dukungan.

## Persetujuan akses dukungan platform

_SOP-19_

| Item | Isi |
|---|---|
| Tujuan | Mengizinkan operator platform membantu troubleshooting secara terbatas, sementara, dan tercatat. |
| Pelaksana | Tenant Administrator (`support.approve`) |
| Frekuensi/pemicu | Saat ada permintaan akses dukungan (notifikasi in-app; email belum tersedia, CFG-N04). |
| Prasyarat | Ada tiket dukungan yang relevan. |
| Menu | Administration → Support Access (SCR-24) |

**Langkah**

1. Buka **Administration → Support Access**, pilih permintaan berstatus REQUESTED.
2. Periksa **alasan**, **scope Company**, **mode** (baca atau baca-tulis), dan **durasi**.
3. Klik **Setujui** bila sesuai tiket, atau **Tolak** dengan alasan. Pilih mode baca saja bila memungkinkan.
4. Selama sesi aktif, pantau daftar aksi operator di detail sesi.
5. Klik **Akhiri Sesi** bila pekerjaan selesai sebelum kedaluwarsa.

| Item | Isi |
|---|---|
| Kontrol | Operator dukungan tidak dapat approve, posting, reversal, close, atau reopen (SOD-06). Durasi maksimum 4 jam (CFG-O01, ditetapkan 7 Des 2026). Semua aksi selama sesi tercatat. |
| Hasil | Sesi dukungan terdokumentasi dan berakhir tepat waktu. |
| Referensi | FD-20; FR-005; SWL-12 |

## Review audit trail

_SOP-20_

| Item | Isi |
|---|---|
| Tujuan | Memeriksa aksi sensitif dan perubahan konfigurasi sebagai bukti kontrol internal. |
| Pelaksana | Auditor, Controller (`audit.view`) |
| Frekuensi/pemicu | Bulanan setelah tutup buku; sesuai rencana audit. |
| Prasyarat | — |
| Menu | Administration → Audit Trail (SCR-25) |

**Langkah**

1. Buka **Administration → Audit Trail**.
2. Isi filter: rentang waktu, pelaku, tipe objek, nomor objek, aksi, hasil (SUCCESS/DENIED/FAILED), atau correlation ID.
3. Fokus review bulanan yang disarankan:
   - reopen periode (alasan dan voucher yang dibukukan setelahnya);
   - reversal dan voucher koreksi;
   - perubahan Initial Setup (kenaikan presisi), series penomoran, aturan approval, Dimension Filter;
   - perubahan role dan kombinasi role sensitif;
   - sesi akses dukungan dan aksinya;
   - aksi dengan hasil DENIED berulang.
4. Buka detail event untuk melihat nilai sebelum/sesudah (data sensitif dimasking).
5. Ekspor hasil (memerlukan `report.export`) sebagai bukti review dan catat temuan.

| Item | Isi |
|---|---|
| Kontrol | Audit trail hanya-baca dan tidak dapat diubah siapa pun. |
| Hasil | Catatan review audit bulanan dengan temuan dan tindak lanjut. |
| Referensi | FD-21; FR-004, FR-020; NFR-003 |

## Mengganti bahasa antarmuka

_SOP-33_

| Item | Isi |
|---|---|
| Tujuan | Memakai sistem dalam bahasa Inggris atau Indonesia tanpa mengubah data (FR-060–FR-065, FSD FD-42). |
| Pelaksana | Semua pengguna (bahasa pribadi); `TENANT_ADMIN` (bahasa default tenant, CFG-A07); `SALES_MASTER_MANAGER`/`PURCHASE_MASTER_MANAGER` (bahasa cetak pihak, P1) |
| Frekuensi/pemicu | Saat pertama memakai sistem atau bila ingin mengganti bahasa |
| Prasyarat | Bahasa aktif di CFG-A08 (P0: `en-US`, `id-ID`). |
| Menu | Header › menu profil › **Language**; Administration → Users & Roles (SCR-23) untuk default tenant |

**Langkah**

*A. Bahasa pribadi*

1. Klik nama Anda di kanan atas, pilih **Language**.
2. Pilih **English (en-US)** atau **Bahasa Indonesia (id-ID)**, klik **Simpan**. Tampilan langsung berganti tanpa logout.
3. Data, kode akun, nomor dokumen, dan angka **tidak berubah**. Yang berganti hanya menu, judul, label, pesan, dan judul kolom laporan.

*B. Bahasa default tenant (Tenant Administrator)*

1. Buka **Administration → Users & Roles**, tab **Tenant settings** (FSD R-19.5), pilih bahasa default. Berlaku untuk pengguna yang belum memilih bahasa sendiri.

*C. Bahasa dokumen cetak ke pihak luar (P1)*

1. Buka **Sales → Customer** atau **Purchasing → Supplier**, isi **Print language**. Kosong = default CFG-A09.

| Item | Isi |
|---|---|
| Hasil | Antarmuka tampil dalam bahasa pilihan; laporan dan ekspor memakai bahasa Anda. |
| Kontrol | Pesan selalu memuat kode (mis. `ACC-VAL-014`), sama di semua bahasa; sebutkan kodenya saat menghubungi Service Desk. Bahasa yang tidak aktif ditolak (ACC-VAL-041). |
| Catatan | Teks yang belum diterjemahkan tampil dalam bahasa Inggris; laporkan ke Product Owner. |

## Yang tidak diurus modul ini

| Hal | Modul |
|---|---|
| Menambah user, memberi role, dan mencabut akses karyawan | [Fondasi (M1)](../fondasi/alur.md) |
| Mengekspor laporan keuangan | [Laporan (M5)](../laporan/alur.md) |
| Membatalkan atau membalik jurnal | [Voucher (M4)](../voucher/alur.md) |
| Membuka kembali periode yang sudah ditutup | [Tutup buku (M7)](../tutup-buku/alur.md) |
| Bentuk cetakan dokumen untuk pelanggan dan pemasok | [Penjualan (M15)](../penjualan/alur.md), [Pembelian (M14)](../pembelian/alur.md) |

## Sumber

[DOC-11](../../panduan/SOP-dan-Panduan-Pengguna_DOC-11.md) SOP-19, SOP-20, SOP-33. Rancangan layarnya ada di [spesifikasi teknis](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/platform/spec.md).
