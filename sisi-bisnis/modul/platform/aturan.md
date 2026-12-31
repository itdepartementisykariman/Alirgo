# Platform: audit, bahasa, dan akses dukungan (M0): aturan

## Aturan yang selalu berlaku

| Aturan | Kenapa | Kode |
|---|---|---|
| Setiap tindakan penting dan perubahan pengaturan tercatat: siapa, kapan, alasannya, serta nilai sebelum dan sesudahnya | Bisa diperiksa auditor | NFR-003 |
| Jejak audit hanya bisa dibaca. Tidak ada pengguna yang bisa mengubah atau menghapusnya | Bukti audit tetap utuh | DR-012 |
| Membuka NIK pemasok perorangan, dan membuka NIK atau berkas PPJB pembeli unit, selalu tercatat: siapa, kapan, dan data siapa yang dibuka | Data pribadi tidak dibuka diam-diam | DOC-25 K53, K91 (nama hak aksesnya **Usulan**) |
| Pengajuan dan persetujuan perubahan pengaturan yang dijaga, serta reset HP untuk login dua langkah, tercatat dengan alasan dan kedua orangnya | Bisa dibuktikan bahwa ada pemeriksaan orang kedua | DOC-25 K84, K93 |
| Tim dukungan sistem hanya bisa masuk setelah mengisi alasan dan disetujui Tenant Administrator | Tidak ada akses diam-diam ke data perusahaan | FR-005 |
| Sesi dukungan paling lama 4 jam dan bisa diakhiri lebih cepat | Akses tidak dibiarkan terbuka | CFG-O01 |
| Selama sesi, tim dukungan tidak bisa menyetujui, memposting, atau membalik jurnal, dan tidak bisa menutup atau membuka periode | Keputusan keuangan tetap di tangan perusahaan | SOD-06 |
| Bahasa hanya mengubah tampilan. Angka, kode akun, nomor dokumen, dan hasil pembukuan sama di kedua bahasa | Laporan bisa dibandingkan tanpa ragu | BR-024 |
| Pesan selalu menampilkan kode yang sama di semua bahasa | Mudah dilaporkan ke Service Desk | R-42.4 |
| Laporan dan ekspor memakai bahasa orang yang menjalankannya. Nama akun dan barang tampil sesuai nama aslinya | Isi laporan tidak berubah karena bahasa | FR-062, R-42.8 |

## Nilai yang perlu ditetapkan

**Status:** *Ditetapkan* berarti sudah diputuskan. *Rekomendasi* berarti nilai awal yang diusulkan dan masih menunggu persetujuan pemilik keputusan. Tanda 🔒 berarti sulit atau tidak bisa diubah setelah dipakai.

| Kode | Parameter | Pilihan | Nilai | Status | Pemilik keputusan |
|---|---|---|---|---|---|
| CFG-A07 | Bahasa default tenant | Bahasa aktif di CFG-A08 | `id-ID` (**Asumsi**: mayoritas pengguna berbahasa Indonesia; dapat diubah) | Rekomendasi | Tenant Administrator |
| CFG-A08 | Bahasa aktif | `en-US` (bahasa sumber, selalu aktif), `id-ID` | Keduanya aktif | Ditetapkan 8 Des 2026 | Product Owner |
| CFG-A09 | Bahasa default dokumen cetak ke pihak luar (P1) | Bahasa aktif | Sama dengan CFG-A07 | Rekomendasi | Finance Controller |
| CFG-O01 | Durasi maksimum sesi dukungan | Jam | 4 jam — **Ditetapkan (7 Des 2026, penerapan usulan)** | Ditetapkan 7 Des 2026 | Security |
| CFG-O02 | Mode akses yang diizinkan | READ / READ_WRITE | READ; READ_WRITE perlu persetujuan eksplisit | Rekomendasi | Tenant Administrator + Security |
| CFG-O03 | Penyetuju sesi dukungan | Role | TENANT_ADMIN | Rekomendasi | Tenant Administrator |
| CFG-O04 | Kontak darurat bila Tenant Administrator tidak tersedia | Nama/peran | — **Perlu konfirmasi** | Perlu konfirmasi | Sponsor bisnis |

## Pemisahan tugas

| Kode | Aturan |
|---|---|
| SOD-06 | Sesi akses dukungan tidak dapat melakukan approve, post, reversal, close, atau reopen. |

## Sumber

[DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2 dan [DOC-09](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §5.
