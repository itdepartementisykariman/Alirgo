# 07 · Monitoring Finance & Accounting

[Indeks](README.md) · [ADR-001](../DOC/ADR-001_Database-per-Tenant.md) · [Monitoring Finance Accounting Go Lice 29 Maret](../Reference%20PM/Monitoring%20Finance%20Accounting%20Go%20Lice%2029%20Maret) · [DOC-10](../DOC/DOC-10_CFG_Configuration-Workbook.md) · [DOC-12](../DOC/DOC-12_EHG_Engineering-Handover-Guide.md) · [DOC-23](../DOC/DOC-23_FBR_Finance-Business-Process-Review.md)

**Target go-live Finance & Accounting pada 29 Maret 2027. Checkpoint pada 31 Maret 2027.** Jadwal Gantt terkunci. Perubahan tanggal memerlukan keputusan perubahan yang disetujui.

## Status berdasarkan laporan 11 Desember 2026 WIB

| Lingkup | Tugas | Checklist selesai | Interpretasi |
|---|---:|---:|---|
| Seluruh Space | 69 | 0/188 | Semua tugas yang terlihat berstatus TO DO saat pencatatan. |
| Finance sampai 31 Maret | 34 | 0/102 | Mencakup master pendukung dan hypercare. |
| Enam gerbang jalur kritis | 6 | 0/29 | Bagian dari Finance, mulai QA 16 Maret sampai go-live 29 Maret. |
| 7–13 Desember 2026, W2 | 2 | 0/5 | Kick-off 1.1.1 lewat target 9 Des, inventaris master 1.2.1 menunggu pada 11 Des. |

**Prioritas pemeriksaan 14–20 Desember 2026, W3.** PM memeriksa notulen kick-off, RACI dan bukti checklist 1.1.1, kemudian memastikan penanggung jawab COA, rekening, mitra, katalog, stok serta saldo awal untuk 1.2.1. Rencana kohor W3 sebanyak dua tugas dengan lima butir dan 31 jam. Status sesudah 11 Desember, jam aktual dan dampak terhadap go-live belum dikonfirmasi di sumber. Angka ini mengukur butir checklist, terpisah dari persentase effort maupun persetujuan rilis.

[Buka Gantt ALIRGO_ERP](https://wo.isykarimangroup.com/#/spaces/75?list=gantt) · [Buka daftar tugas Space](https://wo.isykarimangroup.com/#/spaces/75)

## Beban rencana dan progres per minggu

Nomor pekan dimulai ulang tiap bulan dan berbeda dengan tahap produk W0–W5. Seluruh angka PIC adalah **jam rencana**. Nol berarti tidak ada alokasi Finance pada pekan tersebut. Progres mengikuti kondisi kohor pada tanggal laporan. Hari kerja pendek, beban proyek lain dan jam aktual masih perlu diperhitungkan PM.

| Pekan | Tugas | Butir | Fajar | Hadi | Ahmad | Miftah | Isnaeni | Nazmi | Jam |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 7–13 Des 2026 · W2 | 2 | 0/5 | 0 | 0 | 10 | 12 | 8 | 3 | 33 |
| 14–20 Des 2026 · W3 | 2 | 0/5 | 0 | 0 | 4 | 8 | 13 | 6 | 31 |
| 21–27 Des 2026 · W4 | 1 | 0/3 | 0 | 4 | 12 | 14 | 0 | 0 | 30 |
| 28–31 Des 2026 · W5 | 2 | 0/5 | 4 | 8 | 20 | 17 | 0 | 0 | 49 |
| 1–3 Jan 2027 · W1 | 0 | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 4–10 Jan 2027 · W2 | 3 | 0/9 | 29 | 25 | 6 | 16 | 5 | 3 | 84 |
| 11–17 Jan 2027 · W3 | 2 | 0/4 | 8 | 8 | 0 | 5 | 11 | 6 | 38 |
| 18–24 Jan 2027 · W4 | 2 | 0/4 | 28 | 28 | 11 | 5 | 0 | 0 | 72 |
| 25–31 Jan 2027 · W5 | 2 | 0/6 | 28 | 28 | 11 | 7 | 0 | 0 | 74 |
| 1–7 Feb 2027 · W1 | 2 | 0/4 | 27 | 29 | 13 | 7 | 0 | 0 | 76 |
| 8–14 Feb 2027 · W2 | 2 | 0/4 | 28 | 29 | 12 | 7 | 0 | 0 | 76 |
| 15–21 Feb 2027 · W3 | 2 | 0/4 | 27 | 26 | 12 | 6 | 0 | 0 | 71 |
| 22–28 Feb 2027 · W4 | 2 | 0/6 | 28 | 27 | 13 | 8 | 0 | 0 | 76 |
| 1–7 Mar 2027 · W1 | 2 | 0/8 | 27 | 29 | 10 | 16 | 0 | 0 | 82 |
| 8–14 Mar 2027 · W2 | 0 | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 15–21 Mar 2027 · W3 | 2 | 0/9 | 21 | 21 | 21 | 17 | 0 | 0 | 80 |
| 22–28 Mar 2027 · W4 | 3 | 0/14 | 14 | 16 | 21 | 28 | 12 | 4 | 95 |
| 29–31 Mar 2027 · W5 | 3 | 0/12 | 12 | 12 | 11 | 13 | 9 | 3 | 60 |
| **Total** | **34** | **0/102** | **281** | **290** | **187** | **186** | **58** | **25** | **1.027** |

| PIC | Peran | Rencana jam | Puncak jam per pekan |
|---|---|---:|---:|
| Fajar Nuralamsyah | Frontend | 281 | 29 |
| Hadi Setiawan | Backend | 290 | 29 |
| Ahmad Maulana Shibghotulloh | Konsultan Junior | 187 | 21 |
| Miftahullafid | Konsultan Senior | 186 | 28 |
| Isnaeni Hidayat | PM | 58 | 13 |
| M. Nazmi Fahmi | IT Manager | 25 | 6 |

Puncak beban gabungan adalah **95 jam pada 22–28 Maret**. Pada pekan itu rencana Miftahullafid mencapai 28 jam dan UAT, sign-off serta dry run berada berdekatan. Verifikasi kapasitas sebelum memasuki UAT. Pekan 8–14 Maret tidak memiliki alokasi Finance dalam baseline.

## Jalur kritis dan bukti

| Tanggal 2027 | ID dan kegiatan | Butir pada laporan | Prasyarat dan bukti yang diperlukan |
|---|---|---|---|
| 5 Mar | 4.3.1 Integrasi dan 4.4.1 review posting/izin | Prasyarat | Rekap master dan saldo pembuka, transaksi uji → jurnal, hasil cek idempotensi dan akses. Keduanya diperlukan untuk QA. |
| 16 Mar | 5.1.1 QA Finance | 0/5 | Bukti tes, rekonsiliasi persediaan, AR/AP, kas dan GL. Catat defek dan PIC. |
| 19 Mar | 5.2.1 Perbaikan dan regresi | 0/4 | Perbaiki blocker, uji ulang dan rekam risiko tersisa. |
| 24 Mar | 5.3.1 UAT | 0/5 | Berita acara, hitung saldo dan laporan, validasi master serta akses cabang/role. |
| 26 Mar | 5.4.1 Sign-off | 0/4 | Sesudah UAT, catat persetujuan dan ruang lingkup build yang diterima. |
| 26 Mar | 6.1.1 Dry run | 0/5 | Paralel dengan sign-off sesudah UAT. Bukti backup/restore, checksum, rekonsiliasi pembukaan dan prosedur rollback. |
| 29 Mar | 6.2.1 Go-live | 0/6 | Wajib kedua hasil 26 Mar. Catat keputusan go/no-go, hasil smoke test dan pemicu rollback. |
| 31 Mar | 6.4.1 Checkpoint | 0/3 | Rekonsiliasi pertama, metrik, insiden dan pemilik penyelesaian. Di luar enam gerbang bertag. |

Filter tugas **Jalur Kritis Finance** mencakup 5 + 4 + 5 + 4 + 5 + 6 = 29 butir. Status Menunggu yang masih sesuai rencana dicatat sebagai prasyarat terbuka.

### Bukti tambahan yang diusulkan untuk ADR-001

| Saat | Referensi QA | Pemeriksaan |
|---|---|---|
| Sebelum QA | TEN-01–05, FIN-01–07 | Uji dua tenant, dua PT dalam satu tenant, saldo awal per project, perubahan izin dan kegagalan posting. Bukti integrasi mencocokkan sumber, kartu stok, voucher, GL dan audit. |
| Dry run | TEN-06–07 | Catat target versi, waktu dan checksum. Pulihkan tenant A di lingkungan terisolasi, cek transaksi B tetap utuh, verifikasi saldo, rute dan akses. Bandingkan RPO/RTO aktual dengan keputusan D-08. |
| Cutover | AL-24/25, AL-27, AL-30–35 | Bekukan impor lama, cocokkan total kendali per PT dan project, versi katalog, periode dan akses. Bila rute salah, data silang, posting ganda atau saldo tidak cocok, tahan pembukaan, hentikan job terkait dan eskalasi. |
| Pemulihan | D-08 | Simpan bukti dan daftar transaksi pascaperalihan. Jalankan rollback kompatibel yang disetujui. Rekonsiliasi atau terapkan ulang perubahan sah secara idempoten sebelum membuka akses. |
| Checkpoint | FIN-01–07 | Periksa saldo bank, stok, AR/AP, GL, antrean gagal dan transaksi duplikat. Catat selisih beserta pemilik dan tenggat. |

Kontrol tambahan di atas tidak mengubah hitungan checklist atau jadwal Gantt.

## Blocker dan risiko dari laporan PM

| ID | PIC | Kondisi dan tindakan |
|---|---|---|
| BL-01 | Isnaeni Hidayat | Konfirmasi bukti 1.1.1 dan dampak pada 1.2.1. Catat keputusan yang belum ada, RACI serta dampak aktual sebelum mengubah status. |
| R-01 | Miftahullafid dan Ahmad Maulana Shibghotulloh | Format, pemilik atau total master dan saldo berbeda. Kaitkan 1.2.1, 2.4.1 dan 4.3.1 ke dataset dan total kendali yang diterima Finance. |
| R-02 | Hadi Setiawan dan Fajar Nuralamsyah | Jika akses, posting ganda atau selisih jurnal belum selesai, lampirkan kasus, dampak, perbaikan dan jadwal uji ulang. Eskalasi sebelum UAT. |
| R-03 | Isnaeni Hidayat dan M. Nazmi Fahmi | Tahan keputusan rilis jika UAT, sign-off, dry run atau pemulihan belum terbukti. Rekam keputusan dan dampak pada target. |

## Pembaruan mingguan

Simpan satu rekaman untuk tiap pekan kerja WIB. Pada QA, UAT dan cutover lakukan tinjauan lebih sering. Centang butir hanya dengan bukti pada tugas operasional.

| Rekaman | Medan yang wajib diisi |
|---|---|
| Pekan | Periode, bulan, Wn, waktu pencatatan, checklist awal dan akhir, perubahan bersih, ID tugas sesuai target atau lewat, bukti dan keputusan. |
| Kapasitas tiap PIC | Nama, rencana, aktual atau “belum direkap”, sisa estimasi, jam tersedia dan selisih tersedia − sisa. PM menyeimbangkan beban bila hasil negatif. |
| Blocker | ID, tanggal mulai, umur, dampak, ketergantungan, gerbang yang terancam, tindakan, pemilik dan tenggat. Eskalasi pada hari yang sama ke IT Manager bila mengancam UAT, sign-off, cutover atau go-live. |
| Keputusan | Hijau jika bukti dan kapasitas memadai, Kuning jika risiko masih dapat dipulihkan, Merah jika gerbang gagal atau target terancam. Catat keputusan di laporan dan tugas terkait. |

---

[Sebelumnya](06-backlog-dan-qa.md) · [Indeks](README.md)
