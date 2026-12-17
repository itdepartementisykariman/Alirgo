# Brief: Gap Analysis ERP Isykariman vs Rancangan Sistem Akuntansi Grup

**Disusun oleh:** Ahmad Maula S, Jr Functional · 3 Desember 2026
**Untuk:** AI yang punya akses ke test-erp.isykarimangroup.com (penyusun laporan "Isykariman ERP Report" dan "Profil Bisnis Isykariman")

> **Pembaruan 5 Des 2026: hierarki tanpa Sub BU; DBO & DBO Muda adalah peran.** Hierarki menjadi Grup › BU › Project. DBO (ketua BU) dan DBO Muda (wakil ketua BU) adalah peran di dalam BU yang membagi penanggung jawab Project. DBO tetap bisa mengakses semua Project di BU-nya; DBO Muda hanya Project yang dipegangnya. Butir K-2, K-6, K-7, struktur data, dan aturan proses di bawah sudah disesuaikan.

---

## 1. Tugas

Kamu sudah membuat dua laporan tentang ERP Isykariman (test environment). Sekarang **bandingkan ERP itu dengan rancangan sistem akuntansi grup di bawah**, lalu identifikasi **apa yang sudah ada, apa yang sebagian ada, dan apa yang belum ada**.

Aturan kerja:
- **Read-only.** Jangan membuat, mengubah, atau menghapus data apa pun.
- Buka **halaman detail dan form**, bukan hanya halaman daftar. Misalnya form jurnal, form Project, form PT, form akun COA, dan form kas/bank.
- Bedakan dengan jelas **fakta yang kamu lihat di ERP** dan **dugaan**.
- Tulis dalam Bahasa Indonesia.

---

## 2. Rancangan sistem grup (kondisi final, revisi 2026-12-02, diperbarui 2026-12-05)

### 2.1 Keputusan utama

| # | Keputusan |
|---|---|
| K-1 | Platform: custom di atas PostgreSQL. |
| K-2 | Hierarki: ~~**Grup › Business Unit (dipimpin DBO) › Sub Business Unit (dipimpin DBO Muda, opsional) › Project (PM/BM)**. Project boleh langsung di bawah BU.~~ **Grup › Business Unit (BU) › Project (PM/BM)**; Project selalu langsung di bawah BU. **DBO dan DBO Muda adalah peran di dalam BU** (DBO = ketua, DBO Muda = wakil ketua), bukan level; Project dalam satu BU dibagi penanggung jawabnya antara keduanya (contoh: 5 Project → 3 dipegang DBO, 2 dipegang DBO Muda). **PT adalah badan hukum, bukan level hierarki**, dan terhubung **many-to-many** dengan Project. |
| K-3 | PT yang dipakai lebih dari satu Project dipisah lewat **TAG**: setiap baris jurnal wajib punya Project. Alokasi persentase ditunda. |
| K-4 | Intercompany dan konsolidasi: **fondasi data dibuat sekarang**, proses eliminasi menyusul. |
| K-5 | Setiap PT punya **tepat 1 Project pemilik** (yang lebih dulu ada). |
| K-6 | Approval ke **penanggung jawab Project**: DBO Muda untuk Project yang dipegangnya, DBO untuk Project yang dipegangnya *(asumsi, perlu konfirmasi)*. DBO dapat mengakses semua Project di BU-nya. PT bersama hanya boleh dipakai Project dalam **BU yang sama**. |
| K-7 | Ada batas nominal approval DBO Muda. Nilainya dibuat sebagai **parameter**, menunggu keputusan Accounting. Di atas batas, approval naik ke DBO BU yang sama. |
| K-8 | TAG tetap melekat walau Project selesai. **Project CLOSED tidak menerima posting baru.** |
| K-9 | Tujuan PT bersama: menjaga omzet tiap PT **di bawah batas UMKM Rp 4,8 M/tahun**. Kalau PT penuh, Project membuat PT baru. |
| K-10 | **Project wajib punya PT.** |
| K-11 | **Pemilik** PT tidak pernah berubah. **Pengelola aktif** menerima biaya PT yang belum jelas milik Project mana, dan berpindah kalau pemilik selesai. PT tanpa pemakai aktif berstatus **DORMANT**. |

### 2.2 Struktur data yang dirancang

| Tabel / kolom | Isi |
|---|---|
| `ORG_UNIT` | Pohon Grup / BU / Project (tipe GROUP / BU / PROJECT; ~~Sub BU~~ dihapus), dengan `status` (ACTIVE/CLOSED), `valid_from`, `valid_to` |
| `UNIT_ASSIGNMENT` | Penugasan orang ke unit (DBO, DBO Muda, PM/BM). Penanggung jawab Project disimpan dengan peran DBO atau DBO_MUDA pada level Project. Menjadi dasar hak akses data. |
| `PROJECT_COMPANY` | Relasi many-to-many Project–PT: `is_owner`, `is_active_user`, `valid_from`, `valid_to` |
| `COMPANY` (PT) | `owner_project_id` (tidak pernah berubah), `active_manager_project_id`, `pt_status` (ACTIVE/DORMANT/CLOSED), `tax_regime`, `omzet_threshold` (default 4,8 M), `warn_pct` (default 80%), `umkm_valid_until` |
| `PT_OMZET_YTD` | Omzet berjalan per PT per tahun pajak, sisa ruang, status AMAN / PERINGATAN / PENUH |
| `GROUP_ACCOUNT` | COA standar grup |
| `ACCOUNT` | Akun per PT. `group_account_id` **wajib** diisi (mapping ke COA grup). |
| `GL_ENTRY` | Kolom tambahan: `project_id` (wajib), `bu_id` (terisi otomatis oleh trigger dari pohon saat posting; ~~`sub_bu_id`~~ dihapus), `ic_partner_company_id` |
| `BANK_ACCOUNT` | `default_project_id` untuk rekening yang khusus satu Project |

### 2.3 Kode validasi

| Kode | Kondisi yang ditolak |
|---|---|
| ACC-VAL-TAG-01 | Baris jurnal tanpa Project |
| ACC-VAL-TAG-02 | Project tidak terhubung ke PT pada tanggal posting |
| ACC-VAL-TAG-03 | PT tanpa Project pemilik |
| ACC-VAL-TAG-04 | Project dari BU lain dihubungkan ke PT |
| ACC-VAL-TAG-05 | Project diaktifkan tanpa PT |
| ACC-VAL-TAG-06 | Posting ke Project CLOSED atau yang bukan pemakai aktif |
| ACC-VAL-IC-01 | Akun intercompany tanpa PT lawan, atau PT lawan = PT sendiri |
| ACC-VAL-TAX-01 | Menghubungkan Project ke PT berstatus PENUH |

### 2.4 Aturan proses

- **Approval (asumsi, perlu konfirmasi):** ~~kalau semua Project di satu dokumen berada di Sub BU yang sama, approver = DBO Muda. Kalau beda Sub BU dalam satu BU, atau Project langsung di bawah BU, approver = DBO BU.~~ dokumen diajukan ke penanggung jawab Project (DBO Muda untuk Project-nya, DBO untuk Project-nya). Nominal di atas batas DBO Muda naik ke DBO. Pembuat dokumen tidak boleh menjadi penyetujunya.
- **Laporan:** angka Project, BU, dan Grup **selalu dijumlah dari baris jurnal ber-TAG**, tidak pernah dari saldo total PT (mencegah hitung dobel). Laporan dapat difilter per penanggung jawab (DBO / DBO Muda).
- **Hak akses data:** setiap user hanya melihat data unit yang ditugaskan kepadanya (`UNIT_ASSIGNMENT`): DBO = seluruh Project di BU-nya, DBO Muda = Project yang ditugaskan, PM/BM = Project-nya. Berlaku untuk semua laporan dan dokumen.
- **Koreksi:** jurnal yang sudah posted tidak diedit. Dikoreksi dengan reversal + jurnal baru.
- **Penutupan Project:** TAG lama tetap, pemakai aktif dinonaktifkan, pengelola aktif dipindah (dengan persetujuan DBO + audit) atau PT menjadi DORMANT.

### 2.5 Rencana integrasi Gym (GFC)

- GFC adalah aplikasi Gym terpisah. V1 (operasional) sudah live. V2 menambah buku besar double entry (40 tabel, PostgreSQL/Supabase), target live sekitar 1 minggu lagi.
- Tahapan:
  - **Tahap 1:** GFC V2 live sebagai buku besar Gym (aman selama masih 1 PT).
  - **Tahap 2:** jurnal GFC yang sudah posted disalin ke ERP grup lewat penghubung tipis, dengan mapping akun GFC → akun grup dan club + tanggal → PT.
  - **Tahap 3:** sebelum Gym punya PT kedua, GFC menjadi modul di ERP grup, karena tech stack diusahakan sama.

---

## 3. Yang sudah saya ketahui (tidak perlu diulang, cukup dikonfirmasi atau dikoreksi)

### 3.1 Dari dua laporanmu
- **Relasi:** 1 PT = 1 Project. DBO dicatat sebagai kolom di PT, belum ada unit BU.
- **Intercompany:** mutasi barang antar PT sudah memakai akun 1205/2114.
- **Rekening:** ada kontrol "dana proyek tidak boleh dipakai lintas proyek".
- **Hak akses:** semua 16 peran punya akses menu yang identik.
- **Approval:** level approval keuangan masih kosong dan akun DBO belum ditautkan.
- **COA:** 73 akun. Jurnal otomatis dari 16+ sumber transaksi.
- **Gym:** Granada Fitness Center sudah terdaftar sebagai Project/PT.
- **Modul operasional:** belum ada modul sewa, reservasi, atau membership, padahal kost, resort, dan gym mencakup sekitar 80% proyek.

### 3.2 Dari dokumen Peta Arsitektur ERP (lampiran 4, kode commit b02828d per 7 November 2026)
- **Tech stack:** PostgreSQL 18, logika bisnis di fungsi SQL/trigger/RLS, API Go dengan protokol PostgREST, frontend Vue 3. Satu tenant satu database. Anak perusahaan berupa baris di `branch_offices`.
- **Jurnal:** `journal_entry_lines.project_id` **sudah ada** (TAG per baris). `journal_entries` punya `project_id`, `reversal_of_id`, dan `source_id`. Jurnal otomatis lewat `create_posted_journal`, jurnal manual lewat `post_journal`. Frontend tidak bisa menulis jurnal langsung.
- **PT–Project:** `projects.branch_office_id` hanya satu FK, jadi satu Project hanya bisa punya satu PT. Tidak ada tabel BU.
- **DBO:** `branch_offices.senior_director_user_id` dan `director_user_id`, berupa **user**, bukan unit organisasi.
- **COA:** `accounts` satu daftar untuk semua PT, bertingkat (`parent_id`), tanpa kolom PT.
- **Periode:** `fiscal_periods` global (tahun + bulan), tidak per PT.
- **Kas/bank:** `cash_accounts.project_id` sudah ada.
- **Intercompany:** akun IC di `accounting_settings`. `stock_transfers` punya `from_company_id`, `to_company_id`, dan `is_intercompany`. Baris jurnal tidak punya kolom PT lawan.
- **Status Project:** hanya `is_active` (boolean).
- **Approval:** `approval_flow_steps` (jabatan, peran, user, `min_amount`) dan `project_approvers` (per proyek, per jenis dokumen, per level).
- **Integrasi:** dokumen menyebut tiga cara (berdampingan, satu database skema terpisah, modul di dalam ERP). Belum ada kunci API tanpa sesi, webhook keluar, atau sesi tanpa batas 12 jam. `journal_entries.source_id` merujuk ke `ap_invoices`.
- **Pemantauan omzet PT:** tidak ada tabel terkait.

> Dokumen arsitektur ini sudah hampir sebulan. Kalau kamu menemukan perbedaan antara dokumen ini dan ERP yang berjalan sekarang, **yang berlaku adalah ERP yang berjalan**, dan tolong catat perbedaannya.

---

## 4. Pertanyaan yang masih harus dijawab

**Verifikasi temuan arsitektur di ERP yang berjalan:**
1. **Form jurnal manual:** apakah kolom Project per baris tampil? Wajib atau boleh kosong? Apakah jurnal otomatis yang sudah ada mengisi Project di setiap baris?
2. **Form Project:** apakah tetap hanya bisa memilih satu PT? Apakah ada perubahan sejak 7 November (BU, parent, status selain aktif/nonaktif)?
3. **Project nonaktif:** apa yang terjadi kalau jurnal atau dokumen dibuat untuk Project yang `is_active = false`? Ditolak atau tetap bisa?
4. **Jurnal intercompany:** saat mutasi barang antar PT diproses, seperti apa baris jurnalnya? Apakah PT lawan bisa ditelusuri dari Project di baris lawannya?

**Belum terjawab dari dokumen:**
5. **Laporan keuangan:** bisa difilter per PT, per Project, per DBO / DBO Muda (penanggung jawab Project)? Apakah ada laporan gabungan atau konsolidasi?
6. **Approval:** apakah ada cara mengarahkan persetujuan otomatis ke penanggung jawab Project (DBO atau DBO Muda) dari Project di dokumen, atau approver harus diisi manual per proyek di `project_approvers`?
7. **COA:** apakah 73 akun ini memang dimaksudkan sebagai COA standar untuk semua PT? Apakah ada akun yang hanya relevan untuk lini bisnis tertentu (properti, kost, resort, gym)?
8. **Gym:** apa saja yang tercatat untuk Granada Fitness Center (PT, Project, karyawan, akun, approver)?
9. **Integrasi:** apakah sudah ada isi di Konfigurasi Sistem (`integration_apps`) yang menunjukkan rencana integrasi dengan sistem lain?

**Keputusan desain yang perlu pendapatmu (berdasarkan pola ERP):**
10. Apakah lebih cocok mempertahankan **satu COA untuk semua PT** (pola ERP sekarang) dibanding rancangan COA grup + akun per PT dengan mapping (R-03)?
11. Apakah **periode akuntansi global** cukup, atau perlu periode per PT?
12. Untuk relasi PT–Project many-to-many, cara paling sedikit mengubah ERP: tabel relasi baru + menjadikan `branch_office_id` sebagai "PT pemilik"? Sebutkan fungsi dan laporan yang ikut terdampak.

---

## 5. Format jawaban

### A. Tabel gap per butir rancangan
Untuk setiap butir di bagian 2 (K-1 s/d K-11, setiap tabel/kolom di 2.2, setiap kode di 2.3, setiap aturan di 2.4):

| Butir rancangan | Kondisi di ERP (fakta + halaman/route) | Status | Usulan perubahan |
|---|---|---|---|

Status: **Sudah ada** / **Sebagian** / **Belum ada** / **Bertentangan** (ERP melakukan hal yang berlawanan dengan rancangan).

### B. Jawaban 12 pertanyaan di bagian 4
Satu paragraf pendek per pertanyaan. Sebutkan halaman tempat kamu melihatnya, atau tulis "pendapat" untuk pertanyaan 10–12.

### C. Hal di ERP yang tidak ada di rancangan tapi harus dipertahankan
Contohnya kontrol syariah, belanja langsung, dan 3-way match.

### D. Risiko terbesar
Lima risiko teratas kalau rancangan grup diterapkan di atas ERP ini, beserta urutan pengerjaan yang kamu sarankan.

### E. Batasan
Apa yang tidak bisa kamu periksa dan kenapa.
