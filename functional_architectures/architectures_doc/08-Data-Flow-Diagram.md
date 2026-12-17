# DFD · Aliran data dan batas akses

[Indeks](README.md) · [Matriks](13-Requirement-Traceability-Matrix.md) · [Status keputusan](README.md#status-keputusan)

**DFD logis** · Panah menunjukkan data yang berpindah. Simbol silinder menunjukkan penyimpanan. Batas fisik tetap mengikuti ADR-001. Penyimpanan tambahan mengikuti status di ERD.

## Level 0 · Konteks

```mermaid
flowchart TD
    U["Pengguna grup"] -->|Dokumen dan filter| P(["0 · ERP Isykariman"])
    P -->|Status dan laporan berizin| U
    C["Pelanggan"] -->|Pesanan atau booking| P
    P -->|Status publik terbatas| C
    I["IAM"] -->|Identitas dan keanggotaan| P
    P -->|Permintaan verifikasi| I
    E["Bank dan kanal"] -->|Mutasi dan event| P
    P -->|Referensi transaksi sah| E
    O["Operator platform"] -->|Perintah siklus tenant| P
    P -->|Status dan audit platform| O
```

Batas sistem mencakup API, worker, kendali dan penyimpanan tenant. Akses publik memakai cakupan host, slug dan token. Konektor serta fitur publik tambahan memerlukan persetujuan. Di bawah ini, nomor P mewakili proses dan D mewakili penyimpanan logis, terpisah dari kode keputusan PM.

## Level 1 · Kendali dan data operasional

```mermaid
flowchart TD
    U["Pengguna atau layanan"] -->|Sesi dan tujuan| R(["P1 · Resolusi tenant"])
    I["IAM"] -->|Membership| R
    M[("D1 · erp_master")] -->|Domain, status dan rute| R
    R -->|Konteks tervalidasi| A(["P2 · Otorisasi lokal"])
    T[("D2 · Identitas dan organisasi")] -->|Hak dan penugasan| A
    A -->|Aksi dan scope| B(["P3 · Transaksi"])
    B -->|Dokumen dan mutasi| L[("D3 · Dokumen dan ledger")]
    B -->|Histori dan tugas| Q[("D4 · Audit dan outbox")]
    L -->|Fakta lokal| F(["P4 · Laporan"])
    A -->|Batas baca| F
    F -->|Hasil terfilter| U
```

D1 hanya untuk metadata platform. D2, D3 dan D4 berada dalam database tenant yang dipilih. P1 meneruskan konteks, tanpa mengirim parameter koneksi ke browser. P2 juga memeriksa pemilik objek dan akses kolom. P3 menulis fakta, audit dan outbox secara atomik. P4 menyaring scope sebelum agregasi.

## Level 2 · Penerimaan dan tagihan

```mermaid
flowchart TD
    G["Gudang"] -->|Jumlah dan bukti| R(["P3.1 · Terima barang"])
    O[("Baris PO")] -->|Sisa dan toleransi| R
    R -->|Jumlah diterima| O
    R -->|PR dan SLE| S[("Penerimaan dan stok")]
    R -->|Persediaan dan kliring| J(["P3.4 · Posting"])
    S -->|Baris PR| V(["P3.2 · Cocokkan PI"])
    O -->|Harga dan kuantitas| V
    A["Verifikator"] -->|Tagihan dan keputusan| V
    V -->|Utang dan kliring| J
    V -->|PI sah| B[("Faktur dan alokasi")]
    B -->|Nilai terbuka| K(["P3.3 · Alokasikan PE"])
    K -->|Alokasi| B
    K -->|Utang dan kas| J
    J -->|Voucher dan batch| L[("GL dan saldo")]
```

PR, PI dan PE adalah tiga perintah terpisah. Masing-masing mengikutsertakan P3.4 dalam transaksi lokal yang sama dengan perubahan dokumennya. Cocokkan per baris dan jangan gunakan jumlah PO awal sebagai kuantitas yang bebas ditagih. Kegagalan PI tidak membatalkan PR sah sebelumnya. Uji QA-13 dan FIN-07.

## Level 2 · Penjualan dan informasi manajemen

```mermaid
flowchart TD
    A["Sales atau kanal"] -->|Harga dan kuantitas| O(["P3.5 · Konfirmasi SO"])
    O -->|Komitmen| S[("Pesanan")]
    S -->|Sisa kirim| F(["P3.6 · Penuhi barang"])
    F -->|DN dan HPP| L[("SLE dan GL")]
    F -->|Baris belum ditagih| V(["P3.7 · Terbitkan SI"])
    V -->|Piutang dan pendapatan| L
    V -->|Termin dan jatuh tempo| B[("Faktur dan pembayaran")]
    B -->|Saldo per tanggal| R(["P4 · Hitung KPI dan aging"])
    L -->|Nilai buku| R
    U["Manajemen"] -->|Periode dan scope| R
    R -->|Angka dan bukti| U
```

Untuk jasa yang sah, SO menjadi sumber SI tanpa SLE. Retur memakai referensi asal. Pisahkan stok bernilai, HPP terjual dan pendapatan. Kas masuk sendiri bukan dasar otomatis pengakuan pendapatan. Dashboard dan ekspor menggunakan filter serta waktu data yang konsisten.

## Level 2 · Integrasi dan ekspor

```mermaid
flowchart TD
    X["Kanal"] -->|Event bertanda tangan| A(["P5 · Validasi callback"])
    A -->|Kunci unik dan hash| I[("Inbox lokal")]
    I -->|Event baru| W(["P6 · Worker berizin"])
    Q[("D4 · Outbox")] -->|Job dan referensi| W
    W -->|Hasil dan percobaan| J[("Status pekerjaan")]
    W -->|Aksi dengan referensi| X
    W -->|Ekspor terfilter| F[("Berkas privat")]
    F -->|Objek siap| D(["P7 · Periksa izin unduh"])
    U["Pemohon"] -->|ID job| D
    D -->|Akses sementara| U
```

## Kamus arus utama

| Arus | Kunci dan isi | Kontrol dan bukti |
| --- | --- | --- |
| P1 → P2 | Identitas, tenant, versi rute dan korelasi | Tidak memuat sandi. Status tidak terbukti menghentikan operasi. |
| P2 → P3 | PT, project, lokasi, dokumen, aksi dan versi | Otorisasi ulang saat posting termasuk pengguna asli. |
| P3 → D3 | Dokumen, baris, nilai, jumlah, tanggal, nomor final dan batch | Satu kunci per sumber, jenis efek dan versi. Rekonsiliasi SLE dan GL. |
| P3 → D4 | Aktor, hasil, perubahan teredaksi, kunci event dan versi | Histori dapat ditelusuri dan pekerjaan tidak dikirim sebelum commit. |
| P4 → pemohon | Scope, waktu, nilai dan bukti asal | Hak kolom berlaku pada tampilan, pencarian, ekspor dan unduhan. |
| P5 → P6 | Akun provider, event eksternal, hash dan waktu | Verifikasi rute dan deduplikasi. Tahan pesan ambigu dan jangan mundurkan status terminal. |
| P6 → P7 | Tenant, job, pemilik dan ID lampiran | Revalidasi hak, pisahkan namespace dan batasi masa berlaku. |

Katalog global mengalir melalui runner resmi ke salinan lokal berchecksum. Sinkronisasi tersebut terpisah dari arus transaksi. Bukti privat, log operasi dan data pegawai mempunyai hak dan retensi berbeda. Nilai retensi masih mengikuti D-03 dan D-07 PM.

---

**Acuan**  [03-arsitektur-dan-data](../03-arsitektur-dan-data.md) · [02-alur-dan-aturan](../02-alur-dan-aturan.md) · [04-kontrak-api](../04-kontrak-api.md) · [05-desain-ui](../05-desain-ui.md) · [06-backlog-dan-qa](../06-backlog-dan-qa.md)

[Sebelumnya](07-Sequence-Diagram.md) · [Berikutnya](09-API-Architecture.md)
