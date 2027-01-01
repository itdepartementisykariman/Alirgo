# Ringkasan hasil uji rancangan database Finance

**v1.0 · 1 Januari 2027 · untuk manajemen, Finance Controller, dan Treasury Grup · waktu baca sekitar 5 menit**

## Kesimpulan

**Rancangan database lolos uji dan layak dilanjutkan ke pengembangan.** Dari 66 pemeriksaan, semuanya sesuai harapan. Data ganda dan data yang salah ditolak, sedangkan data yang sah tetap diterima.

**Hasil ini belum berarti sistem siap go-live.** Yang diuji adalah aturan di database dengan data contoh, bukan aplikasi yang dipakai pengguna.

**Satu keputusan perlu perhatian lebih dulu:** cara memasukkan faktur lama ke ERP. Ada dua arahan yang berbeda, dan batas koreksinya **15 Januari 2027** ([keputusan 1](#keputusan-yang-diminta)).

## Apa yang sudah terlindungi

| Risiko bisnis | Yang dilakukan database sekarang | Hasil |
| --- | --- | --- |
| Saldo awal dimuat dua kali. Pada data contoh, bank Rp500 juta bisa tercatat Rp1 miliar | Isi yang sama ditolak. Tambahan yang memang berbeda tetap bisa masuk | 5 dari 5 |
| Mutasi bank yang sama tercatat dua kali | Baris lama ditolak. Dua transaksi yang memang kembar tetap masuk | 8 dari 8 |
| Satu mutasi bank atau satu jurnal terpakai dua kali saat pencocokan | Ditolak. Setoran gabungan atau bertahap tetap bisa dicocokkan | 6 dari 6 |
| Data master, misalnya daftar barang, tersimpan dua kali | Simpan kedua ditolak. Pratinjau boleh diulang | 3 dari 3 |
| Laporan umur piutang dan utang tidak bisa diekspor | Sudah bisa. Jenis laporan yang tidak dikenal ditolak | 2 dari 2 |
| Faktur lama dimuat ganda, tanpa jatuh tempo, atau salah pihak | Ditolak. Umur faktur yang dicicil terhitung benar per jatuh tempo | 32 dari 32 |
| Jurnal tidak seimbang, kode barang atau nomor faktur ganda, dan pemeriksaan dasar lain | Data yang salah ditolak. Saldo semua akun contoh cocok | 10 dari 10 |

Sebelum perbaikan, database masih menerima sebagian besar data ganda di atas. Aturan pencegahnya kini sudah masuk rancangan.

## Apa yang belum dibuktikan

| Belum terbukti | Artinya | Yang dibutuhkan |
| --- | --- | --- |
| Perilaku aplikasi | Hak akses, persetujuan, kesamaan total pencocokan, dan kecocokan saldo akhir rekening koran diperiksa aplikasi, bukan database | Hasil uji aplikasi. Tim menyatakan sudah menguji, tetapi buktinya belum dilampirkan |
| Server database sebenarnya | Uji memakai versi ringan PostgreSQL. Kecepatan dan pemakaian bersamaan belum diukur | Uji ulang di server PostgreSQL |
| Berkas bank asli | Susunan kolom tiap bank masih perkiraan | Contoh berkas dari tiap bank |
| Data perusahaan asli | Semua angka uji adalah data contoh | Latihan migrasi sebelum go-live |

## Keputusan yang diminta

### 1. Faktur lama dimasukkan satu per satu, atau cukup totalnya?

Catatan dari Finance pada 31 Desember 2026 menyebut saldo closing terakhir sebagai saldo awal, sedangkan faktur lama ditelusuri lewat dokumen sebelum sistem berjalan. Pada hari yang sama tim proyek memutuskan faktur lama dimasukkan **satu per satu**. Rancangan saat ini mengikuti keputusan tim proyek dan masih terbuka untuk dikoreksi.

| | Per faktur (dipakai rancangan) | Total saja |
| --- | --- | --- |
| Persiapan Finance | Setiap PT menyiapkan daftar faktur belum lunas beserta jatuh temponya | Cukup angka closing |
| Pembayaran faktur lama | Dicatat langsung ke fakturnya | Dijurnal manual dan dipantau di luar ERP |
| Laporan umur piutang dan utang | Lengkap sejak hari pertama | Tidak memuat faktur lama |
| Dampak ke rancangan | Tidak ada | Database bisa menerimanya, tetapi aturan impor dan uji yang sudah disiapkan perlu diubah |

**Rekomendasi: per faktur.** Tagihan lama bisa dipantau dan dilunasi di satu sistem. PT yang tidak punya rincian boleh memakai satu baris per vendor atau pelanggan. Setelah saldo dimuat pada 1 April 2027, pilihan ini sulit diubah.

### 2. Ringkasan persetujuan

| No | Yang diminta | Dari | Paling lambat |
| --- | --- | --- | --- |
| 1 | Setujui faktur lama per faktur, atau koreksi | Finance Controller | 8 Januari 2027. Koreksi terakhir 15 Januari |
| 2 | Setujui penolakan saldo awal ganda dan pembatalan impor yang salah | Finance Controller | 8 Januari 2027 |
| 3 | Setujui pencocokan satu mutasi bank dengan beberapa jurnal, dan sebaliknya | Finance HO, Finance Controller | 22 Februari 2027 |
| 4 | Kirim dua contoh berkas dari tiap bank: mutasi mingguan dan rekening koran bulanan | Finance HO | **Perlu konfirmasi**, sebaiknya sebelum 22 Februari 2027 |
| 5 | Lampirkan bukti uji aplikasi: versi, pelaksana, waktu, dan hasil | Tim yang menguji | **Perlu konfirmasi**, sebelum keputusan go-live |

Bila nomor 1 sampai 3 tidak dijawab, rancangan tetap memakai usulan yang ada.

## Dasar laporan

Uji dijalankan ulang pada 1 Januari 2027 terhadap rancangan database versi 0.31, dengan data contoh dua usaha. Selain 66 pemeriksaan di atas, 139 angka harapan pada data contoh juga cocok seluruhnya.

| Topik | Kode | Rincian |
| --- | --- | --- |
| Skenario dan opsi keputusan | TS-01 sampai TS-06 | [Dokumen 16](16-Finance-Acceptance-Scenarios.md) |
| Catatan keputusan Finance | TS-06 | [Dokumen 17](17-Finance-Decision-Record.md) |
| Keputusan tim proyek | K49, K57 sampai K61, K63, K64, K98 | [DOC-25](../../DOC/01-Keputusan-dan-Pertanyaan/DOC-25_REG_Telaah-AL20-35-dan-Inventaris-Data.md) |
| Surat konfirmasi faktur lama | K49 | [Permintaan konfirmasi](../../DOC/01-Keputusan-dan-Pertanyaan/Permintaan-Keputusan-Saldo-Awal-Utang-Piutang.md) |
| Skrip uji | | [uji-skema.mjs](uji-penerimaan/tools/uji-skema.mjs) |

[Sebelumnya](17-Finance-Decision-Record.md) · [Indeks](README.md)
