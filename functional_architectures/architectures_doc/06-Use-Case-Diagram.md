# Kasus penggunaan per aktor

[Indeks](README.md) · [Matriks](13-Requirement-Traceability-Matrix.md) · [Status keputusan](README.md#status-keputusan)

**Rancangan interaksi** · Aktor menjelaskan pelaksana suatu proses. Penetapan izin efektif tetap mengikuti konfigurasi yang disetujui. Perluasan mengikuti keputusan PM.

## Batas peran

Diagram memakai persegi untuk aktor dan bentuk lonjong untuk tujuan. Garis putus-putus menunjukkan ketergantungan antarpekerjaan. Akses setiap transaksi tetap mengikuti [pemisahan tugas](11-Security-Architecture.md#pemisahan-tugas).

### Pengadaan dan pembayaran

```mermaid
flowchart TD
    P["Purchasing"] --> A(["Terbitkan PO"])
    G["Gudang"] --> B(["Catat penerimaan"])
    V["Verifikator"] --> C(["Cocokkan tagihan"])
    K["Accounting"] --> D(["Alokasikan pembayaran"])
    T["Treasury"] --> E(["Cocokkan mutasi bank"])
    A -.-> B
    A -.-> C
    B -.-> C
    C -.-> D
    D -.-> E
```

### Penjualan dan koreksi

```mermaid
flowchart TD
    S["Sales"] --> O(["Konfirmasi pesanan"])
    S --> R(["Ajukan retur"])
    G["Gudang"] --> D(["Konfirmasi barang"])
    A["Accounting"] --> F(["Terbitkan faktur"])
    A --> N(["Koreksi piutang"])
    O -.-> D
    D -.-> F
    R -.-> D
    R -.-> N
    F -.-> N
```

### Operator platform dan tenant

```mermaid
flowchart TD
    A["Operator platform"] --> B(["Provisioning dan migrasi"])
    A --> C(["Ajukan akses sementara"])
    P["Pemilik tenant"] --> D(["Setujui lingkup dan durasi"])
    P --> E(["Kelola peran"])
    C -.-> D
    D -.-> F(["Gunakan sesi terbatas"])
    F -.-> G(["Korelasikan audit"])
    H["Pemeriksa"] --> G
```

## Skenario per tujuan

Seluruh skenario privat memerlukan identitas dan scope sah. Kontrol portal, jalur publik dan akun penyedia mengikuti identitas masing-masing. Setiap UC merujuk satu hasil bisnis, beberapa fungsi dan bukti penerimaan.

### UC-01

**Konteks dan layanan pengguna** · Pemilik dan admin · [B-01](01-BRD.md#b-01) · [F-01](02-FRD.md#f-01), [F-03](02-FRD.md#f-03), [F-04](02-FRD.md#f-04), [F-05](02-FRD.md#f-05), [F-08](02-FRD.md#f-08)

- **Sebelum mulai** · Identitas IAM terverifikasi dan ada penugasan PT.
- **Langkah dan hasil** · Masuk, pilih PT dan lokasi, muat menu berizin, cari dokumen dan ajukan tiket bila perlu.
- **Pengecualian** · Saat izin dicabut atau pengguna berpindah konteks, buang data lama. Tiket bantuan tidak membuka sesi dukungan.
- **Penerimaan** · [QA-01](14-Testing-and-Acceptance-Criteria.md#qa-01), [QA-05](14-Testing-and-Acceptance-Criteria.md#qa-05)

### UC-02

**Keputusan independen** · Pengaju dan pemeriksa · [B-02](01-BRD.md#b-02) · [F-06](02-FRD.md#f-06)

- **Sebelum mulai** · Aturan dan penyetuju tersedia pada lingkup dokumen.
- **Langkah dan hasil** · Ajukan versi terkunci, periksa ambang dan aktor, rekam keputusan per langkah. Layanan pemilik memvalidasi ulang sebelum posting.
- **Pengecualian** · Jika nilai berubah, kembalikan ke draf. Jika keputusan serentak, pengaju kedua menerima konflik. Perubahan peran tidak menghapus konflik kepentingan.
- **Penerimaan** · [QA-03](14-Testing-and-Acceptance-Criteria.md#qa-03)

### UC-03

**Master dan kendali persediaan** · Data owner dan gudang · [B-03](01-BRD.md#b-03) · [F-20](02-FRD.md#f-20), [F-21](02-FRD.md#f-21), [F-22](02-FRD.md#f-22), [F-23](02-FRD.md#f-23), [F-27](02-FRD.md#f-27)

- **Sebelum mulai** · Master, satuan dasar dan gudang terdaftar. Data pembukaan telah dipratinjau.
- **Langkah dan hasil** · Impor hasil valid, tautkan bukti, kirim ke transit lalu terima bertahap. Hitung fisik dan serahkan selisih ke reviewer.
- **Pengecualian** · Jika versi berubah, minta hitung ulang. Jika sisa kiriman tidak cocok, tampilkan sisa transit sampai diselesaikan.
- **Penerimaan** · [QA-11](14-Testing-and-Acceptance-Criteria.md#qa-11), [QA-12](14-Testing-and-Acceptance-Criteria.md#qa-12), [QA-15](14-Testing-and-Acceptance-Criteria.md#qa-15)

### UC-04

**Pengadaan sampai pelunasan** · Purchasing, gudang dan Accounting · [B-04](01-BRD.md#b-04) · [F-24](02-FRD.md#f-24), [F-25](02-FRD.md#f-25)

- **Sebelum mulai** · Pemohon, petugas penerima dan verifikator ditugaskan. Periode terbuka.
- **Langkah dan hasil** · Bandingkan penawaran, sahkan PO, masukkan PR, cocokkan PI, alokasikan PE dan periksa aging.
- **Pengecualian** · Jika nomor tagihan berulang atau jumlah berlebih, tahan verifikasi. Jika ada supplier hold, hentikan pembayaran.
- **Penerimaan** · [QA-13](14-Testing-and-Acceptance-Criteria.md#qa-13)

### UC-05

**Penjualan sampai penerimaan** · Sales dan Accounting · [B-05](01-BRD.md#b-05) · [F-13](02-FRD.md#f-13), [F-14](02-FRD.md#f-14), [F-18](02-FRD.md#f-18)

- **Sebelum mulai** · Pelanggan, harga, gudang dan batas kredit tersedia.
- **Langkah dan hasil** · Konversi penawaran, konfirmasi SO, kirim parsial, tagih melalui Accounting dan alokasikan pembayaran. Tautkan retur ke DN atau SI asal.
- **Pengecualian** · Penawaran kedaluwarsa perlu revisi. Retur melebihi sisa ditolak. Barang rusak masuk jalur pemeriksaan.
- **Penerimaan** · [QA-08](14-Testing-and-Acceptance-Criteria.md#qa-08), [QA-10](14-Testing-and-Acceptance-Criteria.md#qa-10)

### UC-06

**Operasi kasir** · Kasir dan supervisor · [B-06](01-BRD.md#b-06) · [F-10](02-FRD.md#f-10), [F-11](02-FRD.md#f-11), [F-12](02-FRD.md#f-12)

- **Sebelum mulai** · Register ditugaskan dan metode pembayaran dipetakan.
- **Langkah dan hasil** · Buka shift, susun keranjang, ambil meja bila relevan, kirim tiket dan terima pembayaran. Cetak struk lalu lakukan hitung kas tertutup.
- **Pengecualian** · Jika pembayaran belum jelas, periksa status. Jika printer gagal, cetak ulang struk yang sama.
- **Penerimaan** · [QA-06](14-Testing-and-Acceptance-Criteria.md#qa-06), [QA-07](14-Testing-and-Acceptance-Criteria.md#qa-07)

### UC-07

**Etalase dan pemenuhan jasa** · Operator toko dan layanan · [B-07](01-BRD.md#b-07) · [F-15](02-FRD.md#f-15), [F-16](02-FRD.md#f-16), [F-17](02-FRD.md#f-17)

- **Sebelum mulai** · Versi etalase terbit dan stok atau slot tersedia.
- **Langkah dan hasil** · Pelanggan memilih barang atau jasa. Operator mengonfirmasi reservasi, menerima pembayaran terverifikasi dan menyimpan bukti kirim atau selesai.
- **Pengecualian** · Jika tarif kedaluwarsa, minta tarif baru. Pembayaran setelah slot lepas membutuhkan rekonsiliasi.
- **Penerimaan** · [QA-09](14-Testing-and-Acceptance-Criteria.md#qa-09), [QA-07](14-Testing-and-Acceptance-Criteria.md#qa-07)

### UC-08

**Biaya dan produksi** · Planner, produksi dan Controller · [B-08](01-BRD.md#b-08) · [F-26](02-FRD.md#f-26), [F-28](02-FRD.md#f-28)

- **Sebelum mulai** · BOM dan tarif berlaku. Gudang serta sumber daya disiapkan.
- **Langkah dan hasil** · Simulasikan biaya, setujui acuan, rilis SPKP, catat bahan bersih dan jam, terima hasil lolos mutu dan cocokkan WIP.
- **Pengecualian** · Jika output nol, hentikan pembagian biaya. Selidiki scrap. Hasil parsial mempertahankan sisa WIP.
- **Penerimaan** · [QA-14](14-Testing-and-Acceptance-Criteria.md#qa-14), [QA-11](14-Testing-and-Acceptance-Criteria.md#qa-11)

### UC-09

**Keandalan pembukuan** · Accounting dan Treasury · [B-09](01-BRD.md#b-09) · [F-30](02-FRD.md#f-30), [F-31](02-FRD.md#f-31), [F-32](02-FRD.md#f-32), [F-33](02-FRD.md#f-33), [F-34](02-FRD.md#f-34)

- **Sebelum mulai** · PT, akun, periode dan project efektif dipilih.
- **Langkah dan hasil** · Posting dokumen seimbang, alokasikan pembayaran, cocokkan bank, selesaikan kliring dan tinjau hasil close.
- **Pengecualian** · Jika akun pencairan berubah, minta verifikasi ulang. Kandidat bank ganda perlu pemeriksaan manual.
- **Penerimaan** · [QA-16](14-Testing-and-Acceptance-Criteria.md#qa-16), [QA-17](14-Testing-and-Acceptance-Criteria.md#qa-17)

### UC-10

**Informasi manajemen** · Manajemen dan Finance · [B-10](01-BRD.md#b-10) · [F-02](02-FRD.md#f-02), [F-35](02-FRD.md#f-35)

- **Sebelum mulai** · Pengguna memiliki scope laporan pada periode tertentu.
- **Langkah dan hasil** · Pilih hierarki dan periode, periksa pembanding serta tren, telusuri KPI ke voucher dan ekspor hasil berizin.
- **Pengecualian** · Sembunyikan biaya terlarang. Untuk rasio tak terdefinisi tampilkan tidak tersedia. Tolak unduhan bila hak berubah.
- **Penerimaan** · [QA-02](14-Testing-and-Acceptance-Criteria.md#qa-02), [QA-17](14-Testing-and-Acceptance-Criteria.md#qa-17)

### UC-11

**Koordinasi dan kanal** · Manajer project dan operator kanal · [B-11](01-BRD.md#b-11) · [F-40](02-FRD.md#f-40), [F-41](02-FRD.md#f-41), [F-42](02-FRD.md#f-42), [F-43](02-FRD.md#f-43)

- **Sebelum mulai** · Project dan koneksi terkait aktif. Versi konten serta penerima sah.
- **Langkah dan hasil** · Jadwalkan tugas dan publikasi, proses event unik, petakan SKU, periksa hasil dan status pengiriman.
- **Pengecualian** · Tahan SKU ambigu, lewati kontak opt-out dan faktur lunas. Pencabutan koneksi menghentikan sinkronisasi.
- **Penerimaan** · [QA-18](14-Testing-and-Acceptance-Criteria.md#qa-18), [QA-19](14-Testing-and-Acceptance-Criteria.md#qa-19), [QA-20](14-Testing-and-Acceptance-Criteria.md#qa-20)

### UC-12

**Paket dan komunitas** · Pemilik dan pengelola acara · [B-12](01-BRD.md#b-12) · [F-07](02-FRD.md#f-07), [F-44](02-FRD.md#f-44)

- **Sebelum mulai** · Harga dan hak paket atau batas tiket ditetapkan.
- **Langkah dan hasil** · Buat checkout, amankan kapasitas dan cocokkan pembayaran. Aktifkan hak atau terbitkan tiket. Catat check-in.
- **Pengecualian** · Jika nilai salah, tahan aktivasi. Jika webhook diulang, kembalikan hasil awal. Tiket yang terpakai tidak menambah peserta.
- **Penerimaan** · [QA-04](14-Testing-and-Acceptance-Criteria.md#qa-04), [QA-21](14-Testing-and-Acceptance-Criteria.md#qa-21)

### UC-13

**Administrasi pegawai** · HR, pegawai dan Finance · [B-13](01-BRD.md#b-13) · [F-50](02-FRD.md#f-50), [F-51](02-FRD.md#f-51), [F-52](02-FRD.md#f-52)

- **Sebelum mulai** · Profil, roster dan versi aturan tersedia.
- **Langkah dan hasil** · Catat presensi, proses koreksi, hitung gaji, verifikasi komponen dan finalkan per periode. Pegawai membaca slipnya.
- **Pengecualian** · Saat perangkat gagal, ajukan koreksi. Tolak pemotongan angsuran berulang dan akses slip orang lain.
- **Penerimaan** · [QA-22](14-Testing-and-Acceptance-Criteria.md#qa-22), [QA-23](14-Testing-and-Acceptance-Criteria.md#qa-23)

### UC-14

**Asisten dan studio** · Pengguna dan penyetuju · [B-14](01-BRD.md#b-14) · [F-60](02-FRD.md#f-60), [F-61](02-FRD.md#f-61)

- **Sebelum mulai** · Pengguna berizin atas data, fungsi dan aset. Tersedia kredit bila diperlukan.
- **Langkah dan hasil** · Baca data dalam scope, susun usulan, minta keputusan manusia dan periksa hak lagi. Untuk generasi, reservasi kredit dan simpan hasil privat.
- **Pengecualian** · Blokir usulan usang. Lepaskan reservasi saat proses gagal sesuai aturan. Jangan mengeksekusi perintah dari konten luar.
- **Penerimaan** · [QA-24](14-Testing-and-Acceptance-Criteria.md#qa-24), [QA-25](14-Testing-and-Acceptance-Criteria.md#qa-25)

---

**Acuan**  [01-katalog-fitur](../01-katalog-fitur.md) · [02-alur-dan-aturan](../02-alur-dan-aturan.md) · [03-arsitektur-dan-data](../03-arsitektur-dan-data.md) · [05-desain-ui](../05-desain-ui.md) · [06-backlog-dan-qa](../06-backlog-dan-qa.md)

[Sebelumnya](05-Business-Process-Diagram.md) · [Berikutnya](07-Sequence-Diagram.md)
