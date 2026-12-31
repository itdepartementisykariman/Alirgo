/* Glosarium & Tooltip Interaktif Kode Rujukan — ERP Isykariman Group
   Membagi otomatis kode yang dipakai di setiap file Kartu Alur menjadi 2 kategori:
   1. Kode Umum (Lintas Kartu): muncul di >= 2 kartu dalam file ini (tampil di Kartu Glosarium bawah).
   2. Kode Khusus Kartu Ini: hanya muncul di 1 kartu (tampil di bawah tabel Langkah & Keterangan kartu tersebut).
   Sekaligus memasang tooltip interaktif saat kursor diarahkan ke kode rujukan. */
(() => {
  const KAMUS = {
    // === Functional Design (FD) ===
    'FD-04 R-04.6': { kat: 'Desain Fungsional', arti: 'Aturan COA Tunggal Grup: penambahan akun baru wajib lewat Template COA Grup lalu disebarkan ke semua PT terkait.', lokasi: 'Spesifikasi-Fungsional_DOC-09.md (§FD-04, R-04.6)' },
    'FD-09': { kat: 'Desain Fungsional', arti: 'Aturan alur persetujuan (approval) voucher & Payment Entry sebelum diposting ke buku besar.', lokasi: 'Spesifikasi-Fungsional_DOC-09.md (§FD-09)' },
    'FD-11': { kat: 'Desain Fungsional', arti: 'Mekanisme koreksi jurnal yang sudah Posted melalui jurnal balik penuh (Reversal), tanpa edit/hapus GL.', lokasi: 'Spesifikasi-Fungsional_DOC-09.md (§FD-11)' },
    'FD-14': { kat: 'Desain Fungsional', arti: 'Checklist tutup periode bulanan (sebagian menahan, sebagian peringatan) dan prosedur pembukaan kembali periode (reopen) ber-alasan.', lokasi: 'Spesifikasi-Fungsional_DOC-09.md (§FD-14)' },
    'FD-17': { kat: 'Desain Fungsional', arti: 'Kontrak integrasi otomatis & idempotent yang mengirim jurnal dari modul operasional (PR, PI, DN, SI, PE, Stok) ke GL.', lokasi: 'Spesifikasi-Fungsional_DOC-09.md (§FD-17) & DOC-18 §8' },
    'FD-26': { kat: 'Desain Fungsional', arti: 'Impor rekening koran, pencocokan mutasi bank ke Payment Entry/voucher, dan pembuatan jurnal biaya/bunga bank.', lokasi: 'Spesifikasi-Fungsional_DOC-09.md (§FD-26)' },
    'FD-27': { kat: 'Desain Fungsional', arti: 'Proses finalisasi & tanda tangan rekonsiliasi bank (syarat tidak boleh ada baris UNMATCHED).', lokasi: 'Spesifikasi-Fungsional_DOC-09.md (§FD-27)' },
    'FD-30': { kat: 'Desain Fungsional', arti: 'Jurnal antar-PT berpasangan (intercompany) yang menerbitkan dua voucher bertaut di dua PT dalam satu transaksi.', lokasi: 'Spesifikasi-Fungsional_DOC-09.md (§FD-30)' },
    'FD-32': { kat: 'Desain Fungsional', arti: 'Template jurnal berulang, termasuk alokasi biaya bersama bulanan dari project penampung "Umum – PT x".', lokasi: 'Spesifikasi-Fungsional_DOC-09.md (§FD-32)' },

    // === Screen / Menu (SCR) ===
    'SCR-11/12': { kat: 'Layar Aplikasi', arti: 'Layar Daftar & Form Voucher Jurnal Manual (Draft, Submitted, Approved, Posted, Reversal).', lokasi: 'DOC-09_FSD (§4.1) & DOC-22_MAP (§E.3)' },
    'SCR-15': { kat: 'Layar Aplikasi', arti: 'Layar Period Closing — menjalankan checklist tutup bulan, menutup (CLOSED), atau membuka kembali (Reopen) periode.', lokasi: 'DOC-09_FSD (§4.1, FD-14) & DOC-22_MAP (§E.3)' },
    'SCR-16–19': { kat: 'Layar Aplikasi', arti: 'Layar Laporan Keuangan standar (Neraca, Laba Rugi, Arus Kas, Buku Besar / Trial Balance).', lokasi: 'DOC-09_FSD (§4.1, FD-15) & DOC-22_MAP (§E.3)' },
    'SCR-31': { kat: 'Layar Aplikasi', arti: 'Layar Bank Statement & Matching — impor file rekening koran dan pencocokan mutasi oleh Treasury Grup.', lokasi: 'DOC-09_FSD (§4.1, FD-26) & DOC-22_MAP (§E.3)' },
    'SCR-32': { kat: 'Layar Aplikasi', arti: 'Layar Bank Reconciliation — finalisasi dan tanda tangan rekonsiliasi bank per rekening PT.', lokasi: 'DOC-09_FSD (§4.1, FD-27) & DOC-22_MAP (§E.3)' },
    'SCR-33': { kat: 'Layar Aplikasi', arti: 'Layar Hierarchical Financial Reports — laporan keuangan berjenjang per Project, PT, BU, hingga Konsolidasi Grup.', lokasi: 'DOC-09_FSD (§4.1, FD-31) & DOC-22_MAP (§E.3)' },
    'SCR-36': { kat: 'Layar Aplikasi', arti: 'Layar Journal Template — menjalankan template alokasi biaya bersama dan mutasi antar-PT.', lokasi: 'DOC-09_FSD (§4.1, FD-32) & DOC-10 §2.Q' },
    'SCR-37': { kat: 'Layar Aplikasi', arti: 'Layar Sales Invoice (Faktur Penjualan) di bawah modul Accounting.', lokasi: 'DOC-09_FSD (§4.1, FD-33) & DOC-22_MAP (§E.3)' },
    'SCR-38': { kat: 'Layar Aplikasi', arti: 'Layar Purchase Invoice (Faktur Pembelian / Debit Note) di bawah modul Accounting.', lokasi: 'DOC-09_FSD (§4.1, FD-33) & DOC-22_MAP (§E.3)' },
    'SCR-39': { kat: 'Layar Aplikasi', arti: 'Layar Payment Entry — pencatatan penerimaan piutang, pembayaran utang, uang muka (DP), dan penggantian karyawan.', lokasi: 'DOC-09_FSD (§4.1, FD-33) & DOC-22_MAP (§E.3)' },
    'SCR-46': { kat: 'Layar Aplikasi', arti: 'Layar Quotation (Penawaran Penjualan ke pelanggan, fase P1).', lokasi: 'DOC-09_FSD (§4.1, FD-35) & DOC-22_MAP (§E.3)' },
    'SCR-47': { kat: 'Layar Aplikasi', arti: 'Layar Sales Order (Pesanan Penjualan).', lokasi: 'DOC-09_FSD (§4.1, FD-35) & DOC-22_MAP (§E.3)' },
    'SCR-48': { kat: 'Layar Aplikasi', arti: 'Layar Delivery Note (Surat Jalan / Pengiriman Barang & Retur Penjualan).', lokasi: 'DOC-09_FSD (§4.1, FD-35) & DOC-22_MAP (§E.3)' },
    'SCR-49': { kat: 'Layar Aplikasi', arti: 'Layar Material Request (Permintaan Pengadaan Barang/Jasa).', lokasi: 'DOC-09_FSD (§4.1, FD-36) & DOC-22_MAP (§E.3)' },
    'SCR-50': { kat: 'Layar Aplikasi', arti: 'Layar Purchase Order (Pesanan Pembelian ke pemasok).', lokasi: 'DOC-09_FSD (§4.1, FD-36) & DOC-22_MAP (§E.3)' },
    'SCR-51': { kat: 'Layar Aplikasi', arti: 'Layar Purchase Receipt (Penerimaan Barang dari pemasok & Retur Pembelian).', lokasi: 'DOC-09_FSD (§4.1, FD-36) & DOC-22_MAP (§E.3)' },
    'SCR-52': { kat: 'Layar Aplikasi', arti: 'Layar Direct Purchase: pengeluaran non-PO (barang di atas CFG-PU02 dan biaya di atas CFG-PU13: alasan wajib) dengan kas kecil, transfer, atau uang pribadi.', lokasi: 'DOC-09_FSD (§4.1, FD-37) & DOC-22_MAP (§E.3)' },
    'SCR-53': { kat: 'Layar Aplikasi', arti: 'Layar Stock Entry (Pemakaian barang, penerimaan lain, transfer antar-project & antar-PT).', lokasi: 'DOC-09_FSD (§4.1, FD-38) & DOC-22_MAP (§E.3)' },
    'SCR-54': { kat: 'Layar Aplikasi', arti: 'Layar Stock Reconciliation (Stock Opname berkala & Saldo Awal Cut-Over persediaan).', lokasi: 'DOC-09_FSD (§4.1, FD-39) & DOC-22_MAP (§E.3)' },
    'SCR-55': { kat: 'Layar Aplikasi', arti: 'Layar Stock Reports & Valuation (Kartu stok, nilai persediaan, rekonsiliasi 1150 vs GL, antrean repost).', lokasi: 'DOC-09_FSD (§4.1, FD-40) & DOC-22_MAP (§E.3)' },
    'SCR-58': { kat: 'Layar Aplikasi', arti: 'Layar Default Accounts & Finance Settings — pengaturan akun default PT, Item Default, Item Group, & Party Account.', lokasi: 'DOC-09_FSD (§FD-34, SCR-58) & DOC-22_MAP (§E.3)' },
    'SCR-59': { kat: 'Layar Aplikasi', arti: 'Layar Alur Persetujuan: daftar langkah, penyetuju, dan batas nilai tiap jenis dokumen. Perubahannya disetujui Finance Controller.', lokasi: 'DOC-09_FSD (§FD-49)' },
    'SCR-66': { kat: 'Layar Aplikasi', arti: 'Layar Voucher Pengeluaran: izin sebelum uang keluar untuk satu tagihan, dari pembuat sampai Finance.', lokasi: 'DOC-09_FSD (§FD-43)' },
    'SCR-67': { kat: 'Layar Aplikasi', arti: 'Layar Jenis Biaya: akun, syarat, dan bukti untuk pengeluaran tanpa PO.', lokasi: 'DOC-09_FSD (§FD-44)' },
    'SCR-74': { kat: 'Layar Aplikasi', arti: 'Layar Anggaran Proyek: RAB per kategori pekerjaan, nilai SPK, belanja sebelum go-live, sisa, dan kelebihan.', lokasi: 'DOC-09_FSD (§FD-48)' },

    // === Parameter Konfigurasi (CFG) ===
    'CFG-P07': { kat: 'Parameter Konfigurasi', arti: 'Tarif PPN grup: 12% × 11/12, sama dengan 11%. Diisi di layar akun default (SCR-58) dengan tanggal berlaku.', lokasi: 'Buku-Kerja-Konfigurasi_DOC-10.md (§2.P)' },
    'CFG-PU01': { kat: 'Parameter Konfigurasi', arti: 'Wajib ada Material Request sebelum membuat PO (ditetapkan: Ya untuk PO di atas CFG-PU02).', lokasi: 'Buku-Kerja-Konfigurasi_DOC-10.md (§2.R, CFG-PU01)' },
    'CFG-PU02': { kat: 'Parameter Konfigurasi', arti: 'Batas nilai wajib PO untuk barang/material (acuan Rp 500.000, diatur Finance). Sejak 16 Des 2026 tidak lagi membatasi pengeluaran non-PO jenis biaya (lihat CFG-PU13). Sejak 31 Des 2026 barang yang sudah dibayar staf diperingatkan, tidak ditolak (K85).', lokasi: 'Buku-Kerja-Konfigurasi_DOC-10.md (§2.R, CFG-PU02)' },
    'CFG-PU13': { kat: 'Parameter Konfigurasi', arti: 'Estimasi nilai pengeluaran non-PO (reimburse, petty cash, recurring/kontrak). Rp 500.000 hanya estimasi, tidak memblokir; di atas estimasi muncul peringatan dan alasan wajib.', lokasi: 'Buku-Kerja-Konfigurasi_DOC-10.md (§2.R, CFG-PU13)' },
    'OPS-VAL-045': { kat: 'Validasi Sistem', arti: 'Peringatan (bukan blokir): pengeluaran non-PO melebihi estimasi CFG-PU13; alasan wajib diisi.', lokasi: 'DOC-18_SRS-OPS (§9)' },
    'OPS-VAL-046': { kat: 'Validasi Sistem', arti: 'Jenis biaya berbasis kontrak wajib nomor kontrak dan periode; kontrak + periode yang sama tidak boleh dibayar dua kali.', lokasi: 'DOC-18_SRS-OPS (§9)' },
    'OPS-VAL-047': { kat: 'Validasi Sistem', arti: 'Usulan: Voucher Pengeluaran tidak boleh mengalokasikan item persediaan (STOCK) ke PT lain; barang dipindah lewat transfer antar-PT.', lokasi: 'DOC-18_SRS-OPS (§9)' },
    'ACCOUNTING_MANAGER': { kat: 'Role Sistem', arti: 'Manager Accounting: menyetujui dan memposting stock opname setelah verifikasi kepala gudang; eskalasi ke CONTROLLER bila selisih melebihi CFG-ST08.', lokasi: 'DOC-09 §3.1, DOC-24 WFT-07' },
    'CFG-PU04': { kat: 'Parameter Konfigurasi', arti: 'Toleransi kelebihan penerimaan barang (PR) terhadap qty PO (ditetapkan: 0%).', lokasi: 'Buku-Kerja-Konfigurasi_DOC-10.md (§2.R, CFG-PU04)' },
    'CFG-PU06': { kat: 'Parameter Konfigurasi', arti: 'Toleransi selisih harga Purchase Invoice terhadap PO/PR saat 3-Way Match (ditetapkan: 0%).', lokasi: 'Buku-Kerja-Konfigurasi_DOC-10.md (§2.R, CFG-PU06)' },
    'CFG-PU07': { kat: 'Parameter Konfigurasi', arti: 'Ambang nominal SPK yang memerlukan persetujuan tambahan Dirut Grup (Pak Gun): Rp 50.000.000. Sejak 15 Des 2026 tidak berlaku untuk PO.', lokasi: 'Buku-Kerja-Konfigurasi_DOC-10.md (§2.R, CFG-PU07) & DOC-24' },
    'CFG-PU08': { kat: 'Parameter Konfigurasi', arti: 'Pengaturan akrual beban barang non-stok saat penerimaan PR (ditetapkan: Ya → D Beban / K 2150).', lokasi: 'Buku-Kerja-Konfigurasi_DOC-10.md (§2.R, CFG-PU08)' },
    'CFG-Q04': { kat: 'Parameter Konfigurasi', arti: 'Aturan pencocokan otomatis rekening koran: nominal sama + tanggal ± 3 hari + referensi.', lokasi: 'Buku-Kerja-Konfigurasi_DOC-10.md (§2.Q, CFG-Q04)' },
    'CFG-Q05': { kat: 'Parameter Konfigurasi', arti: 'Format file impor rekening koran per bank (CSV per bank; MT940/API menyusul).', lokasi: 'Buku-Kerja-Konfigurasi_DOC-10.md (§2.Q, CFG-Q05)' },
    'CFG-Q08': { kat: 'Parameter Konfigurasi', arti: 'Daftar template jurnal default (mutasi kas antar-PT & alokasi biaya project bersama).', lokasi: 'Buku-Kerja-Konfigurasi_DOC-10.md (§2.Q, CFG-Q08)' },
    'CFG-SL02': { kat: 'Parameter Konfigurasi', arti: 'Delivery Note wajib dibuat sebelum Sales Invoice untuk barang stok.', lokasi: 'Buku-Kerja-Konfigurasi_DOC-10.md (§2.R, CFG-SL02)' },
    'CFG-SL06': { kat: 'Parameter Konfigurasi', arti: 'Toleransi kelebihan pengiriman (DN) terhadap qty Sales Order.', lokasi: 'Buku-Kerja-Konfigurasi_DOC-10.md (§2.R, CFG-SL06)' },
    'CFG-SL07': { kat: 'Parameter Konfigurasi', arti: 'Opsi Sales Invoice dengan update stok langsung dalam 1 langkah untuk penjualan kounter (fase P1).', lokasi: 'Buku-Kerja-Konfigurasi_DOC-10.md (§2.R, CFG-SL07)' },
    'CFG-SL03': { kat: 'Parameter Konfigurasi', arti: 'Cek batas kredit di Sales Order: nonaktif, peringatan, atau blokir, per PT.', lokasi: 'DOC-10_CFG (§2.R)' },
    'CFG-SL08': { kat: 'Parameter Konfigurasi', arti: 'Batas diskon Supervisor Lokasi. Di atasnya diputuskan DBO.', lokasi: 'DOC-10_CFG (§2.R)' },
    'CFG-P01': { kat: 'Parameter Konfigurasi', arti: 'Siapa yang memposting jurnal dari baris rekening koran. PREPARE: Finance HO menyiapkan, Finance PT memposting.', lokasi: 'DOC-10_CFG (§2.P)' },
    'CFG-PU10': { kat: 'Parameter Konfigurasi', arti: 'Batas nilai PO yang perlu Kepala Procurement: Rp5.000.000.', lokasi: 'DOC-10_CFG (§2.R)' },
    'CFG-PU11': { kat: 'Parameter Konfigurasi', arti: 'Jumlah penawaran pembanding untuk vendor yang belum terdaftar: 3.', lokasi: 'DOC-10_CFG (§2.R)' },
    'CFG-PU12': { kat: 'Parameter Konfigurasi', arti: 'Termin PO material yang diizinkan: CBD, COD, TOP; tanpa DP.', lokasi: 'DOC-10_CFG (§2.R)' },
    'CFG-ST07': { kat: 'Parameter Konfigurasi', arti: 'Batas hari transaksi mundur tanggal (backdate) stok yang memerlukan izin khusus stock.backdate.', lokasi: 'Buku-Kerja-Konfigurasi_DOC-10.md (§2.R, CFG-ST07)' },
    'CFG-ST08': { kat: 'Parameter Konfigurasi', arti: 'Ambang nilai selisih stock opname yang memerlukan persetujuan eskalasi Finance Controller di atas Manager Accounting (nominalnya diisi setelah opname pertama, K98).', lokasi: 'Buku-Kerja-Konfigurasi_DOC-10.md (§2.R, CFG-ST08)' },

    // === Segregation of Duties (SOD / OPS-SOD) ===
    'SOD-01': { kat: 'Kontrol SoD', arti: 'Larangan self-approval: pembuat voucher tidak boleh menyetujui voucher yang dibuatnya sendiri.', lokasi: 'DOC-09_FSD (§3.4) & DOC-10_CFG (§2.J)' },
    'SOD-02': { kat: 'Kontrol SoD', arti: 'Satu pengguna hanya boleh menyetujui satu tahap pada alur persetujuan berjenjang.', lokasi: 'DOC-09_FSD (§3.4) & DOC-10_CFG (§2.J)' },
    'SOD-03': { kat: 'Kontrol SoD', arti: 'Pengaju impor saldo awal tidak boleh menyetujui impor yang sama.', lokasi: 'DOC-09_FSD (§3.4)' },
    'SOD-10': { kat: 'Kontrol SoD', arti: 'Pembuat Payment Entry tidak boleh memverifikasi Payment Entry yang sama.', lokasi: 'DOC-09_FSD (§3.4)' },
    'SOD-12': { kat: 'Kontrol SoD', arti: 'Pengaju perubahan harga unit, harga terendah, atau HPP anggaran tidak boleh menyetujui pengajuannya sendiri, termasuk DBO.', lokasi: 'DOC-09_FSD (§3.4)' },
    'SOD-14': { kat: 'Kontrol SoD', arti: 'Pengunggah bukti bayar tidak boleh menerima bukti itu sendiri. Usulan.', lokasi: 'DOC-09_FSD (§3.4)' },
    'SOD-15': { kat: 'Kontrol SoD', arti: 'Pengaju perubahan alur persetujuan tidak boleh menyetujui perubahannya sendiri.', lokasi: 'DOC-09_FSD (§3.4)' },
    'SOD-16': { kat: 'Kontrol SoD', arti: 'Pengaju perubahan pengaturan yang dijaga, parameter grup, kebijakan PT, atau tarif pajak tidak boleh menyetujui perubahannya sendiri.', lokasi: 'DOC-09_FSD (§3.4)' },
    'SOD-08': { kat: 'Kontrol SoD', arti: 'Pembuat jurnal dari baris rekening koran harus berbeda dari pemosting jurnalnya.', lokasi: 'DOC-09_FSD (§3.4, FD-26) & DOC-22_MAP (§D.5)' },
    'SOD-09': { kat: 'Kontrol SoD', arti: 'Penyiap rekonsiliasi bank harus berbeda dari penanda tangan (pengesah) rekonsiliasi.', lokasi: 'DOC-09_FSD (§3.4, FD-27) & DOC-22_MAP (§D.5)' },
    'OPS-SOD-01': { kat: 'Kontrol SoD', arti: 'Empat mata MR: penyetuju Material Request tidak boleh sama dengan pengaju MR.', lokasi: 'DOC-18_SRS-OPS (§10) & DOC-22_MAP (§D.2)' },
    'OPS-SOD-02': { kat: 'Kontrol SoD', arti: 'Empat mata PO bertingkat: satu pengguna tidak boleh menyetujui tingkat 1 dan tingkat 2 pada PO yang sama.', lokasi: 'DOC-18_SRS-OPS (§10) & DOC-24_WFL (§10.4)' },
    'OPS-SOD-03': { kat: 'Kontrol SoD', arti: 'Empat mata PI: pemeriksa/verifikator 3-Way Match di Accounting tidak boleh sama dengan penginput draft PI.', lokasi: 'DOC-18_SRS-OPS (§10) & DOC-22_MAP (§D.2)' },
    'OPS-SOD-04': { kat: 'Kontrol SoD', arti: 'Empat mata Belanja Langsung: penyetuju nota tidak boleh sama dengan staf pembelanja.', lokasi: 'DOC-18_SRS-OPS (§10) & DOC-22_MAP (§D.2)' },
    'OPS-SOD-05': { kat: 'Kontrol SoD', arti: 'Empat mata Stock Opname: penyetuju hasil opname tidak boleh sama dengan petugas penghitung fisik.', lokasi: 'DOC-18_SRS-OPS (§10) & DOC-22_MAP (§D.3)' },
    'OPS-SOD-06': { kat: 'Kontrol SoD', arti: 'Penyetuju harga jual di bawah price list (price.override) harus berbeda dari pembuat Sales Order.', lokasi: 'DOC-18_SRS-OPS (§10) & DOC-22_MAP (§D.1)' },
    'OPS-SOD-07': { kat: 'Kontrol SoD', arti: 'Penyetuju override batas kredit pelanggan (credit_limit.override) harus berbeda dari pembuat SO.', lokasi: 'DOC-18_SRS-OPS (§10) & DOC-22_MAP (§D.1)' },

    // === Validasi & Peringatan (VAL / WARN) ===
    'OPS-VAL-015': { kat: 'Validasi Sistem', arti: 'Menolak dokumen bila Project pada header tidak ditugaskan ke PT (Company) pada tanggal dokumen.', lokasi: 'DOC-18_SRS-OPS (§9) & DOC-22_MAP (§C.2)' },
    'OPS-VAL-017': { kat: 'Validasi Sistem', arti: 'Menolak transaksi keluar bila saldo stok di kombinasi Item + Gudang + Project tidak mencukupi (anti stok negatif).', lokasi: 'DOC-18_SRS-OPS (§9) & DOC-10 (CFG-ST02)' },
    'OPS-VAL-019': { kat: 'Validasi Sistem', arti: 'Menolak Purchase Receipt bila qty diterima melebihi sisa PO ditambah toleransi CFG-PU04.', lokasi: 'DOC-18_SRS-OPS (§9) & DOC-09 (R-36.6)' },
    'OPS-VAL-020': { kat: 'Validasi Sistem', arti: 'Menolak Purchase Invoice bila selisih qty atau harga terhadap PO/PR melampaui toleransi CFG-PU06.', lokasi: 'DOC-18_SRS-OPS (§9) & DOC-09 (R-36.9)' },
    'OPS-VAL-023': { kat: 'Validasi Sistem', arti: 'Menolak pembelian barang/material di atas CFG-PU02 tanpa PO bila vendornya belum dibayar. Barang yang sudah dibayar staf memakai OPS-VAL-080. Jenis biaya non-PO tidak ditolak (peringatan OPS-VAL-045).', lokasi: 'DOC-18_SRS-OPS (§9) & §5.4' },
    'OPS-VAL-024': { kat: 'Validasi Sistem', arti: 'Menolak PO di atas batas CFG-PU02 bila tidak merujuk Material Request yang sudah disetujui.', lokasi: 'DOC-18_SRS-OPS (§9) & DOC-09 (R-36.3)' },
    'OPS-VAL-080': { kat: 'Validasi Sistem', arti: 'Peringatan: barang di atas batas wajib PO yang sudah dibayar dengan kas kecil atau uang pribadi. Alasan wajib diisi, tidak memblokir (K85).', lokasi: 'DOC-18_SRS-OPS (§9) & DOC-09 (R-37.8)' },
    'OPS-VAL-081': { kat: 'Validasi Sistem', arti: 'Ganti nama pembeli belum berlaku karena jenis atau nomor bukti pajak pembeli lama belum diisi (K86).', lokasi: 'DOC-18_SRS-OPS (§9) & DOC-09 (R-46.24)' },
    'OPS-VAL-082': { kat: 'Validasi Sistem', arti: 'Ganti nama atau pindah unit tidak memenuhi syarat, misalnya unit tujuan milik PT atau proyek lain (K86).', lokasi: 'DOC-18_SRS-OPS (§9) & DOC-09 (R-46.25, R-46.27)' },
    'OPS-VAL-083': { kat: 'Validasi Sistem', arti: 'Batal karena pembeli menunggak ditolak bila peringatan terakhir, surat perusahaan, atau bukti kirimnya belum lengkap (K88).', lokasi: 'DOC-18_SRS-OPS (§9) & DOC-09 (R-47.13)' },
    'OPS-VAL-084': { kat: 'Validasi Sistem', arti: 'Peringatan: umur tunggakan belum mencapai batas, atau tenggat peringatan terakhir belum lewat (K88).', lokasi: 'DOC-18_SRS-OPS (§9) & DOC-09 (R-47.13)' },
    'OPS-VAL-085': { kat: 'Validasi Sistem', arti: 'Peringatan: harga unit di bawah titik impas, sehingga penjualannya rugi. DBO tetap boleh menyetujui (K89).', lokasi: 'DOC-18_SRS-OPS (§9) & DOC-09 (R-45.14)' },
    'OPS-VAL-086': { kat: 'Validasi Sistem', arti: 'Peringatan: titik impas belum diisi, atau tidak berada di antara HPP anggaran dan harga terendah (K89).', lokasi: 'DOC-18_SRS-OPS (§9) & DOC-09 (R-45.14)' },
    'OPS-VAL-087': { kat: 'Validasi Sistem', arti: 'Perpanjangan keep atau booking ditolak karena sudah mencapai batas, atau alasannya kosong (K90).', lokasi: 'DOC-18_SRS-OPS (§9) & DOC-09 (R-45.17)' },
    'OPS-VAL-088': { kat: 'Validasi Sistem', arti: 'Peringatan: pembuat tagihan kontraktor sama dengan pencatat nilai SPK-nya (K90).', lokasi: 'DOC-18_SRS-OPS (§9) & DOC-09 (R-48.11)' },
    'OPS-VAL-089': { kat: 'Validasi Sistem', arti: 'Kavling tanpa rumah atau petak makam belum boleh dijual di proyek ini (K91).', lokasi: 'DOC-18_SRS-OPS (§9) & DOC-09 (R-45.18)' },
    'OPS-VAL-090': { kat: 'Validasi Sistem', arti: 'Peringatan: uang masuk melebihi 80% harga, sedangkan syarat PPJB belum lengkap (K91).', lokasi: 'DOC-18_SRS-OPS (§9) & DOC-09 (R-46.28)' },
    'OPS-VAL-091': { kat: 'Validasi Sistem', arti: 'Peringatan: jadwal cicilan diperpanjang dan harganya ikut naik (K91).', lokasi: 'DOC-18_SRS-OPS (§9) & DOC-09 (R-46.30)' },
    'OPS-VAL-092': { kat: 'Validasi Sistem', arti: 'Peringatan: voucher sudah dibayar, tetapi bukti setelah dibayar belum dilampirkan, misalnya NTPN (K94).', lokasi: 'DOC-18_SRS-OPS (§9)' },
    'OPS-VAL-093': { kat: 'Validasi Sistem', arti: 'Voucher yang digabung dalam satu pembayaran harus sama PT, project, penerima, dan rekening tujuannya (K96).', lokasi: 'DOC-18_SRS-OPS (§9)' },
    'OPS-VAL-094': { kat: 'Validasi Sistem', arti: 'Berkas pembeli berjalan salah: jumlah angsuran, uang yang dibayar, pembeli ganda, atau nomor dan tanggal PPJB (K97).', lokasi: 'DOC-18_SRS-OPS (§9)' },
    'OPS-VAL-095': { kat: 'Validasi Sistem', arti: 'Peringatan: total uang pembeli berjalan berbeda dari saldo 2121 atau 2122. Alasan wajib diisi (K97).', lokasi: 'DOC-18_SRS-OPS (§9)' },
    'OPS-VAL-027': { kat: 'Validasi Sistem', arti: 'Dokumen berstatus Submitted tidak dapat diedit; koreksi wajib lewat Cancel/Reversal atau dokumen Retur.', lokasi: 'DOC-18_SRS-OPS (§9) & DOC-22_MAP (§D)' },
    'OPS-VAL-028': { kat: 'Validasi Sistem', arti: 'Menolak dokumen bila gudang bukan milik PT header atau tidak mengizinkan Project terkait.', lokasi: 'DOC-18_SRS-OPS (§9) & DOC-09 (R-36.1)' },
    'OPS-VAL-033': { kat: 'Validasi Sistem', arti: 'Menolak submit bila akun GL (persediaan/HPP/beban/pendapatan) tidak ditemukan di semua tingkat default.', lokasi: 'DOC-18_SRS-OPS (§9) & DOC-09 (R-34.4)' },
    'OPS-VAL-034': { kat: 'Validasi Sistem', arti: 'Menolak dokumen retur bila qty retur melebihi qty kirim/terima asal dikurangi retur sebelumnya.', lokasi: 'DOC-18_SRS-OPS (§9) & DOC-09 (R-36.12)' },
    'OPS-VAL-035': { kat: 'Validasi Sistem', arti: 'Menolak pembuatan PO atau pembayaran bila pemasok berstatus on_hold (diblokir).', lokasi: 'DOC-18_SRS-OPS (§9) & DOC-09 (R-36.5)' },
    'OPS-VAL-038': { kat: 'Validasi Sistem', arti: 'Menolak Payment Entry bila nominal alokasi melebihi sisa tagihan (outstanding) faktur.', lokasi: 'DOC-18_SRS-OPS (§9) & DOC-22_MAP (§D.1)' },
    'ACC-VAL-034': { kat: 'Validasi Sistem', arti: 'Menolak jurnal yang tidak seimbang (debit ≠ kredit) pada masing-masing Project.', lokasi: 'DOC-09_FSD (§6) & DOC-18 §8' },
    'ACC-VAL-035/039': { kat: 'Validasi Sistem', arti: 'Menolak pembayaran bila rekening bank bukan milik PT dokumen atau belum terdaftar untuk Project terkait.', lokasi: 'DOC-09_FSD (§6) & DOC-22_MAP (§C.2)' },
    'ACC-VAL-039': { kat: 'Validasi Sistem', arti: 'Satu voucher tidak boleh memakai rekening bank milik PT lain (pembayaran lintas PT wajib lewat jurnal antar-PT 1130/2140).', lokasi: 'DOC-09_FSD (§6) & DOC-05 §6B.2' },
    'ACC-WARN-001': { kat: 'Peringatan Sistem', arti: 'Peringatan otomatis saat saldo kas suatu Project di rekening bersama di bawah batas CFG-P04 (dapat diblokir bila CFG-P05 = Ya).', lokasi: 'DOC-09_FSD (§6) & DOC-05 §6B.2' },
    'ACC-WARN-002': { kat: 'Peringatan Sistem', arti: 'Saldo suatu Project di rekening bersama sudah negatif, artinya memakai dana project lain.', lokasi: 'DOC-09_FSD (§6)' },

    // === Permission (Hak Aksi) ===
    'material_request.create': { kat: 'Permission (Hak Aksi)', arti: 'Izin membuat & mengajukan Material Request baru (diberikan ke pemohon unit/Admin Ops/Manager).', lokasi: 'DOC-18_SRS-OPS (§3.1–3.2) & DOC-19 §8.1' },
    'purchase_order.approve': { kat: 'Permission (Hak Aksi)', arti: 'Izin menyetujui Purchase Order: PURCHASE_SUPERVISOR (tingkat 1) dan PURCHASE_MANAGER (tingkat 2, mulai CFG-PU10).', lokasi: 'DOC-18_SRS-OPS (§3.2) & DOC-22_MAP (§E)' },
    'price.override': { kat: 'Permission (Hak Aksi)', arti: 'Izin sensitif untuk menyetujui harga jual di bawah price list atau diskon melebihi batas standar.', lokasi: 'DOC-18_SRS-OPS (§3.2, baris 116) & DOC-22_MAP (§D.1)' },
    'credit_limit.override': { kat: 'Permission (Hak Aksi)', arti: 'Izin sensitif untuk meloloskan Sales Order yang melampaui batas kredit pelanggan pada PT terkait.', lokasi: 'DOC-18_SRS-OPS (§3.2, baris 117) & DOC-22_MAP (§D.1)' },
    'sales_return.submit': { kat: 'Permission (Hak Aksi)', arti: 'Izin sensitif (Manajer Penjualan) untuk menyetujui DN Retur penjualan dan meminta Credit Note.', lokasi: 'DOC-18_SRS-OPS (§3.2, baris 119)' },
    'stock.backdate': { kat: 'Permission (Hak Aksi)', arti: 'Izin sensitif (Kepala Gudang) untuk menginput transaksi stok mundur tanggal melebihi batas CFG-ST07.', lokasi: 'DOC-18_SRS-OPS (§3.2) & DOC-22_MAP (§D.3)' },
    'stock_transfer.intercompany': { kat: 'Permission (Hak Aksi)', arti: 'Izin sensitif (Kepala Gudang) untuk mengeksekusi transfer stok lintas PT (membentuk pasangan DN ↔ PR).', lokasi: 'DOC-18_SRS-OPS (§3.2) & DOC-22_MAP (§D.3)' },

    // === Aturan Bisnis, Keputusan & Checklist ===
    'BR-017': { kat: 'Aturan Bisnis', arti: 'Setiap jurnal GL wajib seimbang (Total Debit = Total Kredit) pada level masing-masing Project.', lokasi: 'DOC-02_SRS & DOC-18_SRS-OPS (§1)' },
    'BR-OPS-004': { kat: 'Aturan Bisnis', arti: 'Kunci saldo dan valuasi stok (rata-rata bergerak) dihitung per kombinasi Item + Gudang + Project.', lokasi: 'DOC-18_SRS-OPS (§7) & DOC-05 §6C' },
    'BR-OPS-012': { kat: 'Aturan Bisnis', arti: 'Voucher dari dokumen operasional (PR, PI, DN, SI, Stock Entry) diposting otomatis tanpa approval FD-09, kecuali Payment Entry.', lokasi: 'DOC-18_SRS-OPS (§7–8) & DOC-05 §6B.2' },
    'BR-OPS-022': { kat: 'Aturan Bisnis', arti: 'Repost valuasi akibat transaksi mundur tanggal menerbitkan jurnal penyesuaian selisih baru (tanpa mengubah GL lama).', lokasi: 'DOC-18_SRS-OPS (§7–8)' },
    'D-ORG-03': { kat: 'Keputusan Arsitektur', arti: 'Payment Entry tidak pernah otomatis Reconciled; status hanya berubah dari rekonsiliasi rekening koran oleh Treasury Grup.', lokasi: 'DOC-13_ORG (§D-ORG-03) & DOC-05 §6B.2' },
    'D-ORG-13': { kat: 'Keputusan Arsitektur', arti: 'COA Tunggal Grup — satu master kode akun dipakai seragam di seluruh PT (disalin lewat Template PT).', lokasi: 'DOC-13_ORG (§D-ORG-13) & DOC-09 §FD-04' },
    'D-ORG-18': { kat: 'Keputusan Arsitektur', arti: 'Transaksi berpasangan antar-PT (jurnal / transfer stok) tidak memerlukan persetujuan ulang dari PT tujuan.', lokasi: 'DOC-13_ORG (§D-ORG-18) & DOC-22_MAP (§D.3)' },
    'K3': { kat: 'Keputusan', arti: 'Voucher non-PO dibuat Finance; voucher sumber PO atau SPK dibuat staf Procurement.', lokasi: 'DOC-25_REG (§5.1)' },
    'K4': { kat: 'Keputusan', arti: 'Belanja jenis biaya di BU disetujui SPV lalu DBO.', lokasi: 'DOC-25_REG (§5.1)' },
    'K6': { kat: 'Keputusan', arti: 'Voucher diverifikasi Accounting lalu diotorisasi Finance. Payment Entry dari voucher itu tidak disetujui ulang.', lokasi: 'DOC-25_REG (§5.1)' },
    'K7': { kat: 'Keputusan', arti: 'Permintaan HO disetujui SPV lalu Manager departemen.', lokasi: 'DOC-25_REG (§5.1)' },
    'K15': { kat: 'Keputusan', arti: 'Aturan pembelian: satu alur untuk semua PO, perkiraan harga terisi otomatis, dan pengecualian tiga penawaran.', lokasi: 'DOC-25_REG (§5.1)' },
    'K8': { kat: 'Keputusan', arti: 'Mengelola rekening dan memindahkan dana antar-project adalah tugas departemen Finance.', lokasi: 'DOC-25_REG (§5.1)' },
    'K11': { kat: 'Keputusan', arti: 'Pemeriksaan stok dan dokumen saat tutup buku (CL-09 sampai CL-12) hanya peringatan.', lokasi: 'DOC-25_REG (§5.1)' },
    'K12': { kat: 'Keputusan', arti: 'Laba rugi akhir tahun dipindahkan otomatis ke laba ditahan. Rinciannya di K78.', lokasi: 'DOC-25_REG (§5.1)' },
    'K18': { kat: 'Keputusan', arti: 'Biaya bersama dibagi dengan persentase per project yang totalnya 100% dan punya tanggal mulai berlaku.', lokasi: 'DOC-25_REG (§5.1)' },
    'K19': { kat: 'Keputusan', arti: 'Penerimaan unit masuk 2121 sebelum PPJB dan 2122 sesudahnya. Bila batal, dikembalikan dengan potongan menurut PP 12/2021.', lokasi: 'DOC-25_REG (§1)' },
    'K20': { kat: 'Keputusan', arti: 'Bagian biaya PT lain dicatat saat voucher diotorisasi, bukan saat dibayar.', lokasi: 'DOC-25_REG (§5.1)' },
    'K22': { kat: 'Keputusan', arti: 'Uang yang masuk sebelum barang dikirim dicatat sebagai uang muka; faktur barang selalu setelah surat jalan.', lokasi: 'DOC-25_REG (§5.1)' },
    'K24': { kat: 'Keputusan', arti: 'Fitur uang muka untuk penjualan barang ditunda.', lokasi: 'DOC-25_REG (§5.1)' },
    'K26': { kat: 'Keputusan', arti: 'Finance project hanya dapat bertransaksi untuk project di dalam wewenangnya.', lokasi: 'DOC-25_REG (§5.1)' },
    'K27': { kat: 'Keputusan', arti: 'Cabang dicatat sebagai sub-project di bawah Project.', lokasi: 'DOC-25_REG (§5.1)' },
    'K30': { kat: 'Keputusan', arti: 'Penjualan unit properti ikut go-live.', lokasi: 'DOC-25_REG (§5.1)' },
    'K31': { kat: 'Keputusan', arti: 'Diskon unit disetujui DBO dan diajukan sebelum booking. Harga di bawah HPP anggaran ditolak (K82).', lokasi: 'DOC-25_REG (§1)' },
    'K33': { kat: 'Keputusan', arti: 'Pembatalan disetujui Supervisor Lokasi sebelum PPJB, dan DBO setelahnya.', lokasi: 'DOC-25_REG (§1)' },
    'K36': { kat: 'Keputusan', arti: 'DBO menyetujui proyek satu kali sebelum unit dijual. Harga terendah diisi Finance proyek, Finance pusat hanya melihat.', lokasi: 'DOC-25_REG (§1)' },
    'K37': { kat: 'Keputusan', arti: 'Hak akses Finance proyek, dan bukti bayar boleh diterima dengan tanda "belum cocok bank".', lokasi: 'DOC-25_REG (§1)' },
    'K38': { kat: 'Keputusan', arti: 'Harga cicilan boleh lebih tinggi dari tunai, terkunci di penjualan itu, tanpa bunga dan tanpa denda.', lokasi: 'DOC-25_REG (§1)' },
    'K39': { kat: 'Keputusan', arti: 'Perubahan harga setelah proyek disetujui harus lewat DBO dan hanya berlaku untuk pembeli berikutnya.', lokasi: 'DOC-25_REG (§1)' },
    'K40': { kat: 'Keputusan', arti: 'Diskon yang diajukan DBO sendiri dianggap disetujui atas namanya, untuk sekarang.', lokasi: 'DOC-25_REG (§1)' },
    'K23': { kat: 'Keputusan', arti: 'Saat go-live cukup laporan gabungan berlabel "belum dieliminasi antar-PT". Laporan konsolidasi resmi menyusul.', lokasi: 'DOC-25_REG (§5.1)' },
    'K25': { kat: 'Keputusan', arti: 'Role GROUP_TREASURY dipegang Finance HO: staf menyiapkan, atasannya menandatangani rekonsiliasi.', lokasi: 'DOC-25_REG (§5.1)' },
    'K34': { kat: 'Keputusan', arti: 'Permintaan dan PO yang melebihi sisa RAB diberi peringatan dan alasan wajib, tidak diblokir.', lokasi: 'DOC-25_REG (§5.1)' },
    'K35': { kat: 'Keputusan', arti: 'Penjualan barang ditunda sampai setelah go-live.', lokasi: 'DOC-25_REG (§5.1)' },
    'K43': { kat: 'Keputusan', arti: 'Stok gym tetap di sistem GFC sampai ringkasan kasir harian siap.', lokasi: 'DOC-25_REG (§5.1)' },
    'K44': { kat: 'Keputusan', arti: 'Yang dihitung ke unit adalah pemakaian bahan, bukan penerimaan. Yang belum dibagi hanya diperingatkan.', lokasi: 'DOC-25_REG (§5.1)' },
    'K45': { kat: 'Keputusan', arti: 'Biaya membangun unit dijual dicatat sebagai persediaan real estat, bukan beban. Diputuskan tim proyek (K98), terbuka untuk koreksi Accounting.', lokasi: 'DOC-25_REG (§5.1)' },
    'K46': { kat: 'Keputusan', arti: 'Biaya dan progres unit yang sedang dibangun disiapkan per unit saat cut-over.', lokasi: 'DOC-25_REG (§5.1)' },
    'K47': { kat: 'Keputusan', arti: 'Tempat menyimpan RAB: per project per kategori pekerjaan. PO mengurangi sisa, permintaan belum.', lokasi: 'DOC-25_REG (§5.1)' },
    'K48': { kat: 'Keputusan', arti: 'PPh kontraktor dipotong saat dibayar, tarifnya dari sertifikat vendor.', lokasi: 'DOC-25_REG (§5.1)' },
    'K49': { kat: 'Keputusan', arti: 'Utang dan piutang awal dimuat per faktur yang belum lunas.', lokasi: 'DOC-25_REG (§5.1)' },
    'K50': { kat: 'Keputusan', arti: 'Penyetuju tiap alur: proyek, harga, diskon, addendum oleh DBO; saldo awal oleh Controller; Stock Entry tanpa persetujuan.', lokasi: 'DOC-25_REG (§5.1)' },
    'K53': { kat: 'Keputusan', arti: 'Enam layar penjualan unit (SCR-68 sampai SCR-73) dan pembagian hak aksesnya.', lokasi: 'DOC-25_REG (§5.1)' },
    'K54': { kat: 'Keputusan', arti: 'Aturan pembayaran unit: lebih bayar, satu transfer beberapa unit, salah pembeli, dan tunai.', lokasi: 'DOC-25_REG (§5.1)' },
    'K56': { kat: 'Keputusan', arti: 'HPP anggaran diisi Finance proyek per tipe unit dan ditetapkan DBO. Bila kosong, unitnya belum dapat dijual (K83).', lokasi: 'DOC-25_REG (§5.1)' },
    'K57': { kat: 'Keputusan', arti: 'Saldo awal yang sama ditolak bila dimuat dua kali. Impor yang salah dibatalkan utuh dengan persetujuan Controller.', lokasi: 'DOC-25_REG (§5.1)' },
    'K58': { kat: 'Keputusan', arti: 'Rekening koran yang tumpang tindih boleh dimuat: baris lama dilewati, baris baru dimuat, dan saldonya diperiksa.', lokasi: 'DOC-25_REG (§5.1)' },
    'K59': { kat: 'Keputusan', arti: 'Satu mutasi bank dapat dicocokkan manual dengan beberapa jurnal, dan sebaliknya, bila totalnya sama. Ikut go-live.', lokasi: 'DOC-25_REG (§5.1)' },
    'K60': { kat: 'Keputusan', arti: 'Isi file master yang sama hanya dapat disimpan sekali per PT dan jenis data. Mode uji boleh diulang.', lokasi: 'DOC-25_REG (§5.1)' },
    'K61': { kat: 'Keputusan', arti: 'Laporan operasional go-live, termasuk umur piutang dan utang, dapat diekspor. FR-032 menjadi P0.', lokasi: 'DOC-25_REG (§5.1)' },
    'K63': { kat: 'Keputusan', arti: 'Faktur lama yang dicicil dimuat satu baris per angsuran, lalu digabung menjadi satu faktur dengan beberapa jatuh tempo.', lokasi: 'DOC-25_REG (§5.1)' },
    'K64': { kat: 'Keputusan', arti: 'Kelebihan bayar pelanggan dibereskan di buku lama dulu; sisanya dimuat sebagai total di akun 2123, bukan piutang minus.', lokasi: 'DOC-25_REG (§5.1)' },
    'K72': { kat: 'Keputusan', arti: 'Anggaran RAB memakai satu layar dengan empat tab. Angkanya diketik per kategori; satu RAB aktif per PT per project.', lokasi: 'DOC-25_REG (§5.1)' },
    'K73': { kat: 'Keputusan', arti: 'Alur persetujuan diatur lewat satu daftar langkah. Batas nilainya hanya diubah di layar itu dan tidak mengubah dokumen yang sudah diajukan.', lokasi: 'DOC-25_REG (§5.1)' },
    'K74': { kat: 'Keputusan', arti: 'Semua pengaturan operasional disimpan di satu tempat, per grup, PT, atau project. Yang melonggarkan pemeriksaan disetujui orang kedua.', lokasi: 'DOC-25_REG (§5.1)' },
    'K75': { kat: 'Keputusan', arti: 'Tarif PPN dan PPh disimpan menurut tanggal berlaku. PPN pembelian masuk akun 1140 hanya bila PT sudah PKP dan ada faktur pajak; selain itu menjadi biaya.', lokasi: 'DOC-25_REG (§5.1)' },
    'K76': { kat: 'Keputusan', arti: 'Setiap pengaturan punya pengelola. DBO mengubah empat pengaturan properti untuk project-nya, Kepala Procurement hanya melihat, dan sisanya diubah Finance. Pintasan menu tidak memberi hak akses.', lokasi: 'DOC-25_REG (§5.1)' },
    'K77': { kat: 'Keputusan', arti: 'DBO punya role sendiri, terpisah dari Finance Manager, dan hanya untuk unit bisnis atau project. Opname berselisih di atas batas disetujui Finance Controller.', lokasi: 'DOC-25_REG (§5.1)' },
    'K78': { kat: 'Keputusan', arti: 'Tutup tahun terpisah dari tutup Desember. Sistem menyusun jurnal penutup per project, Controller memposting. Laba Rugi mengabaikan jurnal ini.', lokasi: 'DOC-25_REG (§5.1)' },
    'K79': { kat: 'Keputusan', arti: 'Laporan arus kas memakai metode langsung: uang yang benar-benar masuk dan keluar. Setiap akun diberi satu tanda baris arus kas, dan saldo akhirnya dicocokkan dengan Neraca.', lokasi: 'DOC-25_REG (§5.1)' },
    'K80': { kat: 'Keputusan', arti: 'Dua puluh tiga usulan jawaban dipakai, dan sejak K98 diputuskan tim proyek. Semua angka usulan dapat diubah lewat layar pengaturan.', lokasi: 'DOC-25_REG (§5.1)' },
    'K81': { kat: 'Keputusan', arti: 'Pekerjaan kontraktor yang selesai tetapi belum ditagih saat go-live dimuat di akun 2156, dihitung dari yang sudah ditagih, bukan yang sudah dibayar.', lokasi: 'DOC-25_REG (§5.1)' },
    'K82': { kat: 'Keputusan', arti: 'Harga unit di bawah HPP anggaran ditolak sistem. Tidak ada yang dapat menyetujuinya.', lokasi: 'DOC-25_REG (§5.1)' },
    'K83': { kat: 'Keputusan', arti: 'Unit yang HPP anggarannya belum diisi belum dapat dijual sampai Finance proyek mengisinya.', lokasi: 'DOC-25_REG (§5.1)' },
    'K84': { kat: 'Keputusan', arti: 'Tambahan tabel dan aturan database sebelum desain dikunci 15 Januari: status dokumen tidak dapat mundur, potongan di tagihan kontraktor, login dua langkah, dan dua kode dana antar-PT. Diputuskan tim proyek (K98), terbuka untuk koreksi Tech Lead.', lokasi: 'DOC-25_REG (§5.1)' },
    'K85': { kat: 'Keputusan', arti: 'Barang di atas batas wajib PO yang sudah dibayar staf diperingatkan dan wajib diberi alasan, tidak lagi ditolak. Tagihan vendor yang belum dibayar tetap wajib PO.', lokasi: 'DOC-25_REG (§5.1)' },
    'K86': { kat: 'Keputusan', arti: 'Ganti nama pembeli unit ditahan sejak booking sampai bukti pajak pembeli lama ada. Pindah unit disetujui DBO, hanya di PT dan proyek yang sama, dan uangnya terbawa.', lokasi: 'DOC-25_REG (§5.1)' },
    'K87': { kat: 'Keputusan', arti: 'Pengganti DBO ditandai di sistem dan punya tanggal berakhir. Pengajuannya sendiri tidak disetujui otomatis, tetapi menunggu DBO tetap atau DBO lain.', lokasi: 'DOC-25_REG (§5.1)' },
    'K88': { kat: 'Keputusan', arti: 'Pembeli yang menunggak setelah PPJB ditagih bertahap menurut umur tunggakan. Bila tetap tidak membayar, pembatalannya boleh memakai surat perusahaan dengan peringatan terakhir dan bukti kirim.', lokasi: 'DOC-25_REG (§5.1)' },
    'K89': { kat: 'Keputusan', arti: 'Titik impas diisi per tipe unit, dan harga di bawahnya diberi peringatan rugi. Harga terendah cicilan yang kosong dihitung dari harga terendah tunai ditambah kenaikannya.', lokasi: 'DOC-25_REG (§5.1)' },
    'K90': { kat: 'Keputusan', arti: 'Sepuluh perubahan kecil: keep dan booking boleh diperpanjang satu kali, peringatan pencatat nilai SPK, PPN rumah 2027 dianggap dipungut, dan nomor sendiri untuk PO tanpa Purchase Request.', lokasi: 'DOC-25_REG (§5.1)' },
    'K91': { kat: 'Keputusan', arti: 'Posisi sementara untuk pertanyaan milik ahli dan PM: kavling dan makam dimatikan sampai Legal menjawab, peringatan uang masuk 80%, daftar periksa PPJB 11 butir, dan PPh kontraktor dibulatkan ke rupiah terdekat.', lokasi: 'DOC-25_REG (§5.1)' },
    'K92': { kat: 'Keputusan', arti: 'Data yang harus diisi orang lapangan: formulir daftar unit, pembeli berjalan, dan kontrak kontraktor paling lambat 26 Februari 2027; SPK dengan harga bersih dicatat sebelum potongan pajak; status PKP menjadi syarat go-live tiap PT.', lokasi: 'DOC-25_REG (§5.1)' },
    'K93': { kat: 'Keputusan', arti: 'Sepuluh pengaturan yang melonggarkan pemeriksaan keuangan, misalnya pembuat dan pemosting jurnal bank boleh sama, disetujui Finance Controller sebelum berlaku. Sepuluh pertanyaan yang belum pernah dikirim masuk Daftar Pertanyaan.', lokasi: 'DOC-25_REG (§5.1)' },
    'K94': { kat: 'Keputusan', arti: 'Enam tabel Voucher Pengeluaran dan Jenis Biaya masuk draf SQL. Bila biaya dibagi ke PT lain, yang ditulis hanya bagian yang dipindah. Bukti setor pajak menyusul setelah dibayar.', lokasi: 'DOC-25_REG (§5.1)' },
    'K95': { kat: 'Keputusan', arti: 'Sistem menampilkan perkiraan denda bila uang pembeli yang batal sebelum PPJB terlambat dikembalikan, tanpa menjurnalnya. Urutan persetujuan SPK menunggu Procurement.', lokasi: 'DOC-25_REG (§5.1)' },
    'K96': { kat: 'Keputusan', arti: 'Layar Voucher Pengeluaran dan Jenis Biaya disetujui. Voucher yang dibayar bersama harus sama PT, project, penerima, dan rekeningnya. Perubahan jenis biaya disetujui Finance Controller.', lokasi: 'DOC-25_REG (§5.1)' },
    'K97': { kat: 'Keputusan', arti: 'Unit dan pembeli yang sudah berjalan dimuat lewat empat isian. Uang lama disimpan per angsuran, hanya pemuatannya yang tanpa jurnal, dan unit yang sudah terjual ditahan sampai pembelinya dimuat.', lokasi: 'DOC-25_REG (§5.1)' },
    'K98': { kat: 'Keputusan', arti: 'Tim proyek memutuskan 69 usulan tanpa menunggu jawaban. Soal pajak, hukum, dan syariah memakai posisi aman. Semuanya terbuka untuk koreksi.', lokasi: 'DOC-25_REG (§5.1)' },
    'CL-01': { kat: 'Checklist Tutup Buku', arti: 'Tidak ada voucher yang belum selesai di periode itu. Menahan tutup buku.', lokasi: 'DOC-09_FSD (§FD-14)' },
    'CL-02': { kat: 'Checklist Tutup Buku', arti: 'Tidak ada pesan integrasi yang belum selesai. Menahan tutup buku.', lokasi: 'DOC-09_FSD (§FD-14)' },
    'CL-03': { kat: 'Checklist Tutup Buku', arti: 'Neraca saldo periode seimbang. Menahan tutup buku.', lokasi: 'DOC-09_FSD (§FD-14)' },
    'CL-04': { kat: 'Checklist Tutup Buku', arti: 'Rekonsiliasi integrasi sudah dijalankan tanpa data hilang. Menahan tutup buku.', lokasi: 'DOC-09_FSD (§FD-14)' },
    'CL-05': { kat: 'Checklist Tutup Buku', arti: 'Akun saldo awal sementara 3900 bernilai nol. Peringatan, tidak menahan.', lokasi: 'DOC-09_FSD (§FD-14)' },
    'CL-06': { kat: 'Checklist Tutup Buku', arti: 'Jurnal penyesuaian sudah ditinjau. Diperiksa manual dan menahan tutup buku.', lokasi: 'DOC-09_FSD (§FD-14)' },
    'CL-09': { kat: 'Checklist Tutup Buku', arti: 'Tidak ada dokumen penjualan, pembelian, atau stok yang belum selesai. Peringatan.', lokasi: 'DOC-09_FSD (§FD-14)' },
    'CL-11': { kat: 'Checklist Tutup Buku', arti: 'Nilai buku stok sama dengan saldo akun 1150. Peringatan.', lokasi: 'DOC-09_FSD (§FD-14)' },
    'CL-12': { kat: 'Checklist Tutup Buku', arti: 'Tidak ada saldo 2150 atau 2155 yang mengendap lama. Peringatan.', lokasi: 'DOC-09_FSD (§FD-14)' },
    'CL-13': { kat: 'Checklist Tutup Buku', arti: 'Pemakaian bahan bangunan yang belum dibagi ke unit atau Kawasan. Peringatan, tidak menahan.', lokasi: 'DOC-09_FSD (§FD-14)' },
    'OPS-VAL-048': { kat: 'Validasi Sistem', arti: 'Pembagian melebihi jumlah yang dipakai, unit di luar PT dan project itu, atau alasan ubah kosong.', lokasi: 'DOC-18_SRS-OPS (§9)' },
    'OPS-VAL-054': { kat: 'Validasi Sistem', arti: 'Baris permintaan, PO, atau tagihan tanpa PO di project properti belum berkategori pekerjaan.', lokasi: 'DOC-18_SRS-OPS (§9)' },
    'OPS-VAL-056': { kat: 'Validasi Sistem', arti: 'Tarif potongan berbeda dari sertifikat tanpa alasan, atau potongan melebihi nilai yang dibayar.', lokasi: 'DOC-18_SRS-OPS (§9)' },
    'OPS-VAL-057': { kat: 'Validasi Sistem', arti: 'File saldo awal memuat akun yang wajib dirinci, atau baris rinci tanpa pihak, nomor faktur, atau jatuh tempo.', lokasi: 'DOC-18_SRS-OPS (§9)' },
    'SOD-13': { kat: 'Pemisahan Tugas', arti: 'Pengaju pembatalan, addendum, RAB, dan biaya awal unit tidak boleh menyetujui pengajuannya.', lokasi: 'DOC-09_FSD (§3.3)' },
    '146x': { kat: 'Akun COA', arti: 'Persediaan real estat: 1461 bahan, 1462 upah, 1463 subkontraktor, 1464 alat dan overhead. Menunggu Accounting (K45).', lokasi: 'DOC-18_SRS-OPS (§8)' },
    '1461': { kat: 'Akun COA', arti: 'Persediaan real estat, bahan bangunan (K45, K98).', lokasi: 'DOC-18_SRS-OPS (§8)' },
    '1462': { kat: 'Akun COA', arti: 'Persediaan real estat, upah. Menunggu Accounting (K45).', lokasi: 'DOC-10_CFG (§2.D)' },
    '1463': { kat: 'Akun COA', arti: 'Persediaan real estat, subkontraktor. Menunggu Accounting (K45).', lokasi: 'DOC-10_CFG (§2.D)' },
    '2130': { kat: 'Akun COA', arti: 'Utang pajak, PPN keluaran.', lokasi: 'DOC-10_CFG (§2.D)' },
    '2135': { kat: 'Akun COA', arti: 'Utang PPh jasa konstruksi. Kode masih usulan (K48).', lokasi: 'DOC-18_SRS-OPS (§8)' },
    '2165': { kat: 'Akun COA', arti: 'Retensi kontraktor yang ditahan sampai masa pemeliharaan selesai.', lokasi: 'DOC-18_SRS-OPS (§8)' },
    '2156': { kat: 'Akun COA', arti: 'Pekerjaan kontraktor yang selesai tetapi belum ditagih. Hanya untuk saldo awal, dan harus menjadi nol.', lokasi: 'DOC-10_CFG (§2.D.1)' },
    '5110': { kat: 'Akun COA', arti: 'Beban pokok proyek yang tidak menghasilkan unit untuk dijual.', lokasi: 'DOC-10_CFG (§2.D)' },
    '5120': { kat: 'Akun COA', arti: 'Harga pokok penjualan barang.', lokasi: 'DOC-10_CFG (§2.D)' },
    '1120': { kat: 'Akun COA', arti: 'Piutang pelanggan.', lokasi: 'DOC-18_SRS-OPS (§8)' },
    '1160': { kat: 'Akun COA', arti: 'Uang muka vendor.', lokasi: 'DOC-18_SRS-OPS (§8)' },
    '2110': { kat: 'Akun COA', arti: 'Utang usaha ke vendor dan kontraktor.', lokasi: 'DOC-18_SRS-OPS (§8)' },
    '1161': { kat: 'Akun COA', arti: 'Uang muka kontraktor.', lokasi: 'DOC-18_SRS-OPS (§8)' },
    'TA-26': { kat: 'Pertanyaan Terbuka', arti: 'Pajak saat membayar kontraktor, ke Accounting, tim pajak, dan Procurement.', lokasi: 'DOC-25_REG (§7)' },
    'TA-29': { kat: 'Pertanyaan Terbuka', arti: 'Tanggal saldo awal.', lokasi: 'DOC-25_REG (§7)' },
    'TA-32': { kat: 'Pertanyaan Terbuka', arti: 'Aturan pembayaran tunai di lokasi.', lokasi: 'DOC-25_REG (§7)' },
    'TA-52': { kat: 'Pertanyaan Terbuka', arti: 'Akun dan cara hitung utang kontraktor di saldo awal, serta koreksi biaya proyek di buku lama.', lokasi: 'DOC-25_REG (§7)' },
    'D-OPS-07': { kat: 'Keputusan Arsitektur', arti: 'Sales Invoice, Purchase Invoice, dan Payment Entry berada di bawah kepemilikan modul Accounting.', lokasi: 'DOC-19_MDC (§D-OPS-07) & DOC-18 §2.2' },
    'D-OPS-08': { kat: 'Keputusan Arsitektur', arti: 'Prinsip satu dokumen satu PT (Company); transaksi lintas PT dicatat lewat mekanisme antar-PT berpasangan.', lokasi: 'DOC-19_MDC (§D-OPS-08) & DOC-18 §1' },
    'FR-044': { kat: 'Kebutuhan Fungsional', arti: 'Pembatasan tampilan rekening koran bersama: baris milik project di luar scope pengguna disamarkan.', lokasi: 'DOC-02_SRS & DOC-22_MAP (§D.5)' },
    'FR-056': { kat: 'Kebutuhan Fungsional', arti: 'Pembuatan jurnal antar-PT berpasangan (1130/2140) dalam satu transaksi atomik.', lokasi: 'DOC-02_SRS & DOC-05 §6B.2' },
    'FR-MD-003': { kat: 'Kebutuhan Fungsional', arti: 'Resolusi akun default otomatis bertingkat: Item Default (PT) → Item Group Default (PT) → Akun Default PT (SCR-58).', lokasi: 'DOC-18_SRS-OPS (§6, FR-MD-003) & DOC-09 R-34.4' },
    'FR-SL-006': { kat: 'Kebutuhan Fungsional', arti: 'Pencatatan uang muka pelanggan ke akun titipan 2123 dan alokasinya saat Sales Invoice diterbitkan.', lokasi: 'DOC-18_SRS-OPS (§6 & §8)' },
    'CL-07': { kat: 'Checklist Tutup Buku', arti: 'Syarat blocking tutup periode: rekonsiliasi seluruh rekening bank PT wajib sudah ditandatangani di sistem.', lokasi: 'DOC-11_SOP (baris 588) & DOC-10 §2.I' },
    'CL-08': { kat: 'Checklist Tutup Buku', arti: 'Pemeriksaan tidak ada saldo project negatif di rekening bersama tanpa penjelasan/pemindahan dana.', lokasi: 'DOC-11_SOP (baris 589) & DOC-10 §2.I' },
    'MC-06': { kat: 'Kontrol Akuntansi', arti: 'Immutability GL: baris GL_ENTRY bersifat append-only (dilarang UPDATE/DELETE di database maupun aplikasi).', lokasi: 'DOC-06_ERD & DOC-22_MAP (§D.4)' },
    'VN-002': { kat: 'Kontrol Penomoran', arti: 'Nomor resmi voucher diambil di dalam transaksi database saat posting agar berurutan tanpa celah.', lokasi: 'DOC-09_FSD (§FD-10) & DOC-22_MAP (§D.4)' },
    'SWL-15': { kat: 'Diagram Swimlane', arti: 'Alur pemindahan dana antar-project pada rekening bersama dan pemantauan saldo project.', lokasi: 'Diagram-Sistem-Lengkap_DOC-07.md (§3.15, SWL-15)' },
    'SWL-16': { kat: 'Diagram Swimlane', arti: 'Alur pembuatan jurnal antar-PT berpasangan (1130/2140).', lokasi: 'Diagram-Sistem-Lengkap_DOC-07.md (§3.16, SWL-16)' },
    'SOP-22': { kat: 'SOP Pengguna', arti: 'Prosedur pemindahan dana antar-project pada rekening bersama oleh Treasury Grup.', lokasi: 'SOP-dan-Panduan-Pengguna_DOC-11.md (SOP-22)' },
    'SOP-24': { kat: 'SOP Pengguna', arti: 'Prosedur alokasi biaya bersama bulanan dari project penampung "Umum – PT x" ke project aktif.', lokasi: 'SOP-dan-Panduan-Pengguna_DOC-11.md (SOP-24)' },
    'SOP-36': { kat: 'SOP Pengguna', arti: 'Penerimaan yang pengirimnya belum diketahui: dicatat di akun penampung sampai pembelinya jelas.', lokasi: 'SOP-dan-Panduan-Pengguna_DOC-11.md (SOP-36)' },
    'OQ-FIN-07': { kat: 'Pertanyaan Terbuka', arti: 'Konfirmasi pemicu pengakuan pendapatan properti/PPJB (kapan uang muka 2122 diakui menjadi pendapatan).', lokasi: 'Review-Proses-Finance_DOC-23.md (§7, OQ-FIN-07)' },
    'FIN-AS-81': { kat: 'Fakta Discovery Finance', arti: 'Finance HO merekonsiliasi data penerimaan kasir sistem Gym terhadap mutasi rekening PT Gym.', lokasi: 'Review-Proses-Finance_DOC-23.md (§3.8)' },
    'FIN-AS-83': { kat: 'Fakta Discovery Finance', arti: 'Transaksi pribadi di lokasi Gym (mis. jual vitamin pribadi) bukan pendapatan PT A1.', lokasi: 'Review-Proses-Finance_DOC-23.md (§3.8)' },

    // === Kode Akun COA Utama ===
    '1111': { kat: 'Akun COA', arti: 'Kas Kecil PT — dipakai sebagai akun kredit Belanja Langsung bersumber kas kecil.', lokasi: 'DOC-19_MDC (§6) & DOC-10_CFG (§2.D.1)' },
    '1112.nn': { kat: 'Akun COA', arti: 'Rekening Bank PT (satu sub-akun per rekening bank milik PT terkait).', lokasi: 'DOC-19_MDC (§6) & DOC-09 (§FD-04)' },
    '1130': { kat: 'Akun COA', arti: 'Piutang Antar-PT (Intercompany Receivable) — dicatat di PT pengirim/penalang.', lokasi: 'DOC-19_MDC (§6) & DOC-18 §8' },
    '1150': { kat: 'Akun COA', arti: 'Persediaan Barang — akun kontrol persediaan perpetual yang wajib sama dengan Buku Stok saat tutup buku.', lokasi: 'DOC-19_MDC (§6) & DOC-18 §8' },
    '1190': { kat: 'Akun COA', arti: 'Rekening Perantara Antar-Project (dalam 1 PT) — menjaga setiap jurnal tetap seimbang per Project.', lokasi: 'DOC-19_MDC (§6) & DOC-18 §8' },
    '2120': { kat: 'Akun COA', arti: 'Akun grup uang muka pelanggan. Berisi 2121, 2122, 2123, dan 2124, jadi tidak dapat dijurnal (K98).', lokasi: 'DOC-10_CFG (§2.D.1)' },
    '2123': { kat: 'Akun COA', arti: 'Uang muka pelanggan selain pembeli unit, termasuk kelebihan bayar (K98). Unit properti memakai 2121 dan 2122.', lokasi: 'DOC-10_CFG (§2.D.1) & DOC-19_MDC (§6)' },
    '2121': { kat: 'Akun COA', arti: 'Titipan booking fee: uang keep, booking, dan DP dari pembeli unit sebelum PPJB ditandatangani. Kode masih usulan.', lokasi: 'DOC-10_CFG (§2.D)' },
    '2122': { kat: 'Akun COA', arti: 'Uang muka pelanggan (PPJB): saldo dari 2121 dan semua pembayaran setelah PPJB, sebelum pendapatan diakui. Kode masih usulan.', lokasi: 'DOC-10_CFG (§2.D)' },
    '2170': { kat: 'Akun COA', arti: 'Penerimaan yang belum diketahui pengirim atau tujuannya. Kode masih usulan.', lokasi: 'DOC-10_CFG (§2.D)' },
    '2140': { kat: 'Akun COA', arti: 'Utang Antar-PT (Intercompany Payable) — dicatat di PT penerima/tertalang.', lokasi: 'DOC-19_MDC (§6) & DOC-18 §8' },
    '2150': { kat: 'Akun COA', arti: 'Barang Diterima Belum Ditagih (GR/IR) — akun penampung saat PR sampai dinihilkan oleh PI.', lokasi: 'DOC-19_MDC (§6) & DOC-18 §8' },
    '2150/2155': { kat: 'Akun COA', arti: 'Akun penampung penerimaan: 2150 untuk Barang/Non-Stok (GR/IR) dan 2155 untuk Aset Tetap diterima belum ditagih.', lokasi: 'DOC-19_MDC (§6) & DOC-18 §8' },
    '2160': { kat: 'Akun COA', arti: 'Utang Penggantian Karyawan (Reimbursement) — untuk Belanja Langsung memakai uang pribadi staf.', lokasi: 'DOC-19_MDC (§6) & DOC-18 §8' },
    '3900': { kat: 'Akun COA', arti: 'Saldo Awal Sementara (Opening Balance Equity) — wajib bernilai nol setelah cut-over selesai.', lokasi: 'DOC-19_MDC (§6) & DOC-11_SOP (baris 548)' },
    '5230': { kat: 'Akun COA', arti: 'Akun Selisih Persediaan / Penyesuaian Stock Opname & akun lawan default penerimaan lain.', lokasi: 'DOC-19_MDC (§6) & DOC-18 §8' },

    // === Role & Entitas Sistem ===
    'PURCHASE_USER': { kat: 'Role Pengguna', arti: 'Staf Purchasing — membuat SQ, PO, dan menginput draft Purchase Invoice (scope Company).', lokasi: 'DOC-18_SRS-OPS (§3.1) & DOC-22_MAP (§E.2)' },
    'PURCHASE_MANAGER': { kat: 'Role Pengguna', arti: 'Kepala Procurement — menyetujui PO tingkat 2 (mulai CFG-PU10) dan SPK, serta mengetahui belanja langsung dan Voucher Pengeluaran (scope Company).', lokasi: 'DOC-18_SRS-OPS (§3.1) & DOC-22_MAP (§E.2)' },
    'STOCK_USER': { kat: 'Role Pengguna', arti: 'Staf Gudang — membuat Purchase Receipt, Delivery Note, Stock Entry, dan hitung fisik opname.', lokasi: 'DOC-18_SRS-OPS (§3.1) & DOC-22_MAP (§E.2)' },
    'STOCK_MANAGER': { kat: 'Role Pengguna', arti: 'Kepala Gudang — mengelola gudang, memverifikasi hitung opname (tanpa posting), transfer antar-PT, backdate, & repost.', lokasi: 'DOC-18_SRS-OPS (§3.1) & DOC-22_MAP (§E.2)' },
    'SALES_USER': { kat: 'Role Pengguna', arti: 'Staf Penjualan — membuat Quotation dan Sales Order (scope Company).', lokasi: 'DOC-18_SRS-OPS (§3.1) & DOC-22_MAP (§E.2)' },
    'SALES_MANAGER': { kat: 'Role Pengguna', arti: 'Supervisor Lokasi (Sales Manager) — menyetujui override harga sampai batas CFG-SL08, retur penjualan, & penutupan SO.', lokasi: 'DOC-18_SRS-OPS (§3.1) & DOC-22_MAP (§E.2)' },
    'ACCOUNTANT': { kat: 'Role Pengguna', arti: 'Accountant — menerbitkan SI, verifikasi 3-Way Match PI, membuat voucher manual & jurnal bank.', lokasi: 'DOC-09_FSD (§3.1) & DOC-22_MAP (§E.2)' },
    'APPROVER': { kat: 'Role Pengguna', arti: 'Finance Manager / Approver — mengotorisasi Voucher Pengeluaran, menyetujui voucher FD-09 dan Payment Entry. Cakupannya PT. DBO memakai role lain, BU_APPROVER.', lokasi: 'DOC-09_FSD (§3.1) & DOC-22_MAP (§E.2)' },
    'BU_APPROVER': { kat: 'Role Pengguna', arti: 'DBO. Menyetujui dan mengajukan untuk unit bisnis atau project yang dipegangnya. Tidak dapat diberikan untuk PT, dan tidak mengotorisasi pembayaran (kode role Usulan).', lokasi: 'DOC-09_FSD (§3.1) & DOC-25_REG (K77)' },
    'CONTROLLER': { kat: 'Role Pengguna', arti: 'Controller — mengawasi rekonsiliasi 1150 vs GL, approve COA baru, serta menutup/reopen periode.', lokasi: 'DOC-09_FSD (§3.1) & DOC-22_MAP (§E.2)' },
    'FIN_ADMIN': { kat: 'Role Pengguna', arti: 'Finance Administrator — mengelola Template COA Grup, akun default (SCR-58), pajak, & parameter CFG.', lokasi: 'DOC-09_FSD (§3.1) & DOC-22_MAP (§E.2)' },
    'GROUP_TREASURY': { kat: 'Role Pengguna', arti: 'Treasury Grup (scope Organisasi) — impor rekening koran, rekonsiliasi bank, dan menyiapkan draft jurnal biaya bank.', lokasi: 'DOC-09_FSD (§3.1) & DOC-22_MAP (§E.2)' },
    'GL_ENTRY': { kat: 'Entitas Data', arti: 'Tabel buku besar (General Ledger) yang bersifat immutable (append-only, tanpa UPDATE/DELETE).', lokasi: 'Model-Data-Accounting_DOC-06.md' },
    'STOCK_LEDGER_ENTRY': { kat: 'Entitas Data', arti: 'Tabel buku stok perpetual yang mencatat setiap mutasi qty & nilai valuasi per Item + Gudang + Project.', lokasi: 'Model-Data-Operasional_DOC-20.md' },
    'AUDIT_EVENT': { kat: 'Entitas Data', arti: 'Log audit permanen untuk seluruh aksi sensitif (approval, override, tutup/reopen periode, perubahan CFG).', lokasi: 'DOC-06_ERD & DOC-22_MAP (§E.1)' },
    'JOURNAL_TEMPLATE': { kat: 'Entitas Data', arti: 'Master template jurnal berulang (alokasi biaya bersama & mutasi kas antar-PT).', lokasi: 'DOC-06_ERD & DOC-09 (§FD-32)' },
    'DAMAGED': { kat: 'Tipe Gudang', arti: 'Gudang khusus penampung barang rusak/tidak layak jual hasil retur penjualan.', lokasi: 'DOC-18_SRS-OPS (§5.2) & DOC-19_MDC' },
    'on_hold': { kat: 'Status Pemasok', arti: 'Status blokir pemasok sehingga sistem menolak PO baru dan/atau pembayaran ke pemasok tersebut.', lokasi: 'DOC-18_SRS-OPS (§9, OPS-VAL-035)' },
    'UNMATCHED': { kat: 'Status Rekonsiliasi', arti: 'Baris rekening koran yang belum tercocokkan ke Payment Entry/voucher; memblokir pengesahan rekonsiliasi.', lokasi: 'DOC-09_FSD (§FD-27) & DOC-22_MAP (§D.5)' }
  };

  // Daftar kode yang selalu dianggap "Umum" jika muncul di file ini (karena merupakan fondasi lintas modul)
  const SELALU_UMUM = new Set(['FD-17', 'FD-09', 'BR-017', 'D-ORG-13', 'D-OPS-07', '1150', '1112.nn', 'GL_ENTRY', 'STOCK_LEDGER_ENTRY']);

  // Suntikkan CSS untuk glosarium kecil, tooltip, & penyeragaman rasio lebar kartu
  const style = document.createElement('style');
  style.textContent = `
    .k-bingkai { width: min(1440px, calc(100vw - 48px)) !important; height: auto !important; }
    .k-bingkai .kartu { width: 100% !important; transform: none !important; }
    .k-diagram .alur-gulir { width: 100% !important; overflow-x: auto; overflow-y: hidden; border-radius: 8px; }
    .k-diagram .alur { transform-origin: top left; }
    .k-glos { margin-top: 26px; padding-top: 20px; border-top: 1px dashed #d5dce6; }
    .k-glos-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(390px, 1fr)); gap: 10px 14px; }
    .k-glos-item { display: flex; gap: 12px; align-items: flex-start; padding: 10px 13px; border-radius: 10px; background: #f8fafc; border: 1px solid #e2e8f0; font-size: 13px; line-height: 1.45; }
    .k-glos-item .g-kode { flex: none; min-width: 118px; }
    .k-glos-item .g-kode code { display: inline-block; background: #e7effc; color: #123f8c; font-weight: 600; padding: 2px 7px; border-radius: 5px; font-size: 11.5px; }
    .k-glos-item .g-kat { display: block; margin-top: 4px; font: 600 10px var(--font-mono); text-transform: uppercase; letter-spacing: .04em; color: #64748b; }
    .k-glos-item .g-isi { color: #2b3540; }
    .k-glos-item .g-lok { display: block; margin-top: 3px; font: 500 11px var(--font-mono); color: #0f766e; }
    code.has-tip { cursor: help; border-bottom: 1px dotted #1557c0; transition: background .15s; }
    code.has-tip:hover { background: #dbeafe; color: #123f8c; }
    #glos-tip { position: fixed; z-index: 9999; max-width: 360px; padding: 11px 14px; border-radius: 10px; background: #0f172a; color: #f1f5f9; font: 12.5px/1.5 var(--font-body); box-shadow: 0 12px 32px rgba(15,23,42,.35); pointer-events: none; opacity: 0; transition: opacity .12s; }
    #glos-tip.tampil { opacity: 1; }
    #glos-tip b { color: #93c5fd; font-family: var(--font-mono); font-size: 12px; }
    #glos-tip .gt-kat { display: inline-block; margin-left: 6px; padding: 1px 6px; border-radius: 99px; background: rgba(255,255,255,.12); font: 600 10px var(--font-mono); color: #cbd5e1; }
    #glos-tip .gt-lok { display: block; margin-top: 6px; font: 500 11px var(--font-mono); color: #5eead4; }
    .k-kepala.glos-head { background: linear-gradient(120deg, #1e293b 0%, #334155 55%, #0f766e 100%); }
    .k-glos-toggle { margin-left: auto; font: 600 12px var(--font-body); color: #fff; background: rgba(255,255,255,.16); border: 1px solid rgba(255,255,255,.3); border-radius: 999px; padding: 5px 14px; cursor: pointer; }
    .k-glos-toggle:hover { background: rgba(255,255,255,.26); }
    #glosarium-umum.ringkas .k-isi, #glosarium-umum.ringkas .k-kaki { display: none; }
    @media print { .k-bingkai { width: 100% !important; } .k-glos-toggle { display: none; } #glosarium-umum.ringkas .k-isi, #glosarium-umum.ringkas .k-kaki { display: block; } }
  `;
  document.head.appendChild(style);

  // Buat elemen tooltip melayang
  const tip = document.createElement('div');
  tip.id = 'glos-tip';
  document.body.appendChild(tip);

  const keysSorted = Object.keys(KAMUS).sort((a, b) => b.length - a.length);
  const escRegex = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  function ekstrakKodeDariElemen(root) {
    const found = new Set();
    const teks = root.textContent || '';
    for (const k of keysSorted) {
      const re = new RegExp('(^|[^A-Za-z0-9_.-])' + escRegex(k) + '($|[^A-Za-z0-9_.-])');
      if (re.test(teks)) found.add(k);
    }
    return found;
  }

  function buatItemGlos(k) {
    const d = KAMUS[k];
    return `<div class="k-glos-item"><div class="g-kode"><code>${k}</code><span class="g-kat">${d.kat}</span></div><div class="g-isi">${d.arti}<span class="g-lok">📍 ${d.lokasi}</span></div></div>`;
  }

  function pasangTooltip() {
    document.querySelectorAll('code').forEach(c => {
      const raw = c.textContent.trim();
      let hit = KAMUS[raw] ? raw : null;
      if (!hit) {
        for (const k of keysSorted) {
          if (raw.includes(k)) { hit = k; break; }
        }
      }
      if (!hit) return;
      c.classList.add('has-tip');
      c.addEventListener('mouseenter', e => {
        const d = KAMUS[hit];
        tip.innerHTML = `<b>${hit}</b><span class="gt-kat">${d.kat}</span><div style="margin-top:4px">${d.arti}</div><span class="gt-lok">📍 ${d.lokasi}</span>`;
        tip.classList.add('tampil');
        posisikanTip(e);
      });
      c.addEventListener('mousemove', posisikanTip);
      c.addEventListener('mouseleave', () => tip.classList.remove('tampil'));
    });
  }

  function posisikanTip(e) {
    const pad = 14;
    let x = e.clientX + pad, y = e.clientY + pad;
    const r = tip.getBoundingClientRect();
    if (x + r.width > window.innerWidth - 10) x = e.clientX - r.width - pad;
    if (y + r.height > window.innerHeight - 10) y = e.clientY - r.height - pad;
    tip.style.left = Math.max(8, x) + 'px';
    tip.style.top = Math.max(8, y) + 'px';
  }

  function jalankan() {
    const bingkaiList = Array.from(document.querySelectorAll('main.k-daftar > .k-bingkai'));
    if (!bingkaiList.length) return;

    // Hitung kemunculan setiap kode per kartu
    const perKartu = bingkaiList.map(b => ekstrakKodeDariElemen(b));
    const hitung = new Map();
    perKartu.forEach(set => set.forEach(k => hitung.set(k, (hitung.get(k) || 0) + 1)));

    const umum = [];
    for (const [k, cnt] of hitung.entries()) {
      if (cnt >= 2 || (bingkaiList.length >= 2 && SELALU_UMUM.has(k))) umum.push(k);
    }
    umum.sort();
    const umumSet = new Set(umum);

    // Kategori 2: Glosarium Khusus pada masing-masing kartu (hanya kode yang unik di kartu tersebut)
    bingkaiList.forEach((b, idx) => {
      const khusus = Array.from(perKartu[idx]).filter(k => !umumSet.has(k)).sort();
      if (!khusus.length) return;
      const isi = b.querySelector('.k-isi');
      const sec = document.createElement('section');
      sec.className = 'k-glos';
      sec.innerHTML = `<p class="k-label">Glosarium kode khusus kartu ini (${khusus.length} kode · hanya di kartu ini)</p><div class="k-glos-grid">${khusus.map(buatItemGlos).join('')}</div>`;
      isi.appendChild(sec);
    });

    // Kategori 1: Kartu Glosarium Umum ditaruh di AWAL (paling atas sebelum Kartu A)
    if (umum.length) {
      const main = document.querySelector('main.k-daftar');
      const wrap = document.createElement('div');
      wrap.className = 'k-bingkai';
      wrap.id = 'glosarium-umum';
      wrap.innerHTML = `
        <div class="kartu">
          <header class="k-kepala glos-head">
            <p class="k-alis">GLOSARIUM KODE RUJUKAN · KATEGORI 1 (LINTAS KARTU)</p>
            <div class="k-judul"><div class="k-huruf">G</div><h1>Glosarium Kode Umum (Dipakai di Semua / Banyak Kartu)</h1><button type="button" class="k-glos-toggle" id="btn-glos">Sembunyikan</button></div>
            <div class="k-meta"><span class="tanda ok">${umum.length} KODE UMUM</span><span>Kode yang khusus dipakai di 1 kartu tampil di bagian bawah masing-masing kartu · Arahkan kursor ke kode mana pun untuk tooltip cepat</span></div>
          </header>
          <div class="k-isi">
            <p class="k-label">Daftar kode rujukan lintas kartu &amp; lokasi dokumen detailnya</p>
            <div class="k-glos-grid">${umum.map(buatItemGlos).join('')}</div>
          </div>
          <footer class="k-kaki">
            <span>ERP Isykariman Group · Glosarium Kode Rujukan Otomatis</span>
            <span>Dokumen ada di folder DOC/ repositori ERP_Architectures, di subfolder 00 sampai 07. Letak tiap nomor DOC tertulis di DOC/README.md</span>
          </footer>
        </div>`;
      main.insertBefore(wrap, main.firstChild);

      const btn = wrap.querySelector('#btn-glos');
      btn.addEventListener('click', () => {
        const hidden = wrap.classList.toggle('ringkas');
        btn.textContent = hidden ? 'Tampilkan (' + umum.length + ' kode)' : 'Sembunyikan';
      });

      // Tambah tombol cepat di awal daftar tautan kartu pada navbar
      const nav = document.querySelector('nav.k-navbar');
      const firstLink = nav?.querySelector('a');
      if (nav && firstLink) {
        const a = document.createElement('a');
        a.href = '#glosarium-umum';
        a.textContent = '📖 Glosarium Umum';
        a.style.background = '#e3f6e8';
        a.style.color = '#15803d';
        nav.insertBefore(a, firstLink);
      }
    }

    pasangTooltip();

    // Skalakan HANYA diagram (.alur) di dalam .alur-gulir agar lebar & ukuran teks semua kartu seragam!
    const asli = document.getElementById('asli');
    function pasDiagram() {
      document.querySelectorAll('.k-diagram .alur-gulir').forEach(gulir => {
        const alur = gulir.querySelector('.alur');
        if (!alur) return;
        alur.style.transform = '';
        gulir.style.height = '';
        const wAlur = alur.scrollWidth;
        const hAlur = alur.offsetHeight;
        const wBox = gulir.clientWidth - 2;
        const s = (asli && asli.checked) ? 1 : Math.min(1, wBox / wAlur);
        if (s < 1) {
          alur.style.transform = 'scale(' + s + ')';
          gulir.style.height = Math.ceil(hAlur * s + 2) + 'px';
          gulir.style.overflowX = 'hidden';
        } else {
          gulir.style.overflowX = 'auto';
        }
      });
    }

    const resetAlur = () => document.querySelectorAll('.k-diagram .alur').forEach(a => { a.style.transform = ''; });
    const sinkron = () => {
      resetAlur();
      window.dispatchEvent(new Event('resize'));
      pasDiagram();
    };

    if (asli) asli.addEventListener('change', () => setTimeout(sinkron, 10));
    let resizeT;
    window.addEventListener('resize', (e) => {
      if (!e.isTrusted) return; // abaikan dispatch sintetis dari sinkron() agar tidak loop
      clearTimeout(resizeT);
      resetAlur();
      resizeT = setTimeout(sinkron, 40);
    }, true);
    window.addEventListener('beforeprint', () => { if (asli) asli.checked = false; sinkron(); }, true);

    // Tunggu font selesai dimuat dulu baru gambar ulang panah 1:1 lalu skalakan diagram
    (document.fonts?.ready || Promise.resolve()).then(() => {
      sinkron();
      setTimeout(sinkron, 150);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(jalankan, 60));
  } else {
    setTimeout(jalankan, 60);
  }
})();
