# aripurwantosp.github.io

Situs pribadi Ari Purwanto Sarwo Prasojo, dibangun dengan [Quarto](https://quarto.org) dan tayang lewat GitHub Pages.

## Cara kerja singkat

| Tempat | Isi |
|---|---|
| Folder ini, cabang `main` | Sumber situs. Hanya ini yang Anda ubah. |
| Cabang `gh-pages` di GitHub | Hasil render. Diisi otomatis, jangan diubah manual. |
| `.github/workflows/publish.yml` | Merender dan memublikasikan situs setiap kali ada push ke `main`. |

Semua perintah di bawah dijalankan di Terminal dari folder proyek ini.

## Deploy pertama kali

Bagian ini untuk repositori yang baru dan kosong. Cukup dilakukan sekali.

### 1. Siapkan komputer

Aktifkan Quarto bawaan RStudio (berlaku sampai Terminal ditutup), lalu periksa versinya:

```bash
export PATH="$PATH:/usr/lib/rstudio/resources/app/bin/quarto/bin"
quarto --version
```

Minta Git mengingat token selama satu jam, supaya tidak ditanyakan berulang kali:

```bash
git config --global credential.helper 'cache --timeout=3600'
```

GitHub tidak menerima kata sandi akun untuk push. Buat token di **Settings akun > Developer settings > Personal access tokens > Tokens (classic)**, lalu centang cakupan **`repo`** dan **`workflow`**. Tanpa `workflow`, push ditolak karena proyek ini memuat berkas workflow. Saat Git meminta login, isi *Username* dengan `aripurwantosp` dan *Password* dengan token tersebut. Jangan simpan token di dalam folder proyek.

### 2. Buat repositori kosong di GitHub

Buka <https://github.com/new>:

- Nama: `aripurwantosp.github.io` (harus persis).
- Visibilitas: **Public**.
- Jangan menambahkan README, .gitignore, atau lisensi.

### 3. Kirim sumber situs

```bash
git init -b main
git add .
git status
```

Baca daftar berkasnya. Semua yang tercantum akan bisa dilihat publik, jadi pastikan tidak ada dokumen pribadi. Setelah yakin:

```bash
git commit -m "Situs baru berbasis Quarto [skip ci]"
git remote add origin https://github.com/aripurwantosp/aripurwantosp.github.io.git
git push -u origin main
```

`[skip ci]` hanya dipakai pada commit pertama ini. Tanpa itu, workflow langsung berjalan dan gagal karena cabang `gh-pages` belum ada.

### 4. Buat cabang `gh-pages`

Cabang `main` berisi sumber situs (`.qmd`, `.yml`), sedangkan `gh-pages` berisi halaman HTML jadi yang dibaca pengunjung. **Anda tidak perlu membuat cabang ini dengan `git branch` atau `git checkout`.** Satu perintah Quarto akan membuatnya, merender situs, lalu mengirim hasilnya ke GitHub.

**4a. Pastikan syaratnya terpenuhi.** Jalankan satu per satu:

```bash
quarto --version
```

```bash
git status
```

```bash
git push --dry-run origin main
```

| Perintah | Hasil yang benar | Bila berbeda |
|---|---|---|
| `quarto --version` | Nomor versi, misalnya `1.10.19` | Ulangi `export PATH=...` di langkah 1. |
| `git status` | `On branch main` dan `nothing to commit, working tree clean` | Bila bukan di `main`, jalankan `git checkout main`. Bila ada perubahan, simpan dengan `git add .`, `git commit -m "Simpan perubahan [skip ci]"`, lalu `git push`. |
| `git push --dry-run origin main` | `Everything up-to-date` | Bila login ditolak, periksa token di langkah 1. |

**4b. Jalankan perintah pembuatnya:**

```bash
quarto publish gh-pages --no-browser
```

Akan muncul pertanyaan berikut. Tekan `y` (atau Enter bila `Yes` sudah terpilih):

```text
? Publish site to https://aripurwantosp.github.io using gh-pages? (Y/n)
```

Tunggu sampai selesai dan jangan tutup Terminal. Quarto sempat berpindah ke `gh-pages` lalu kembali sendiri ke `main`, jadi berkas di folder bisa tampak hilang sesaat. Pesan `fatal: pathspec '.' did not match any files` di tengah proses juga wajar pada publikasi pertama. Prosesnya berhasil bila di bagian akhir muncul:

```text
[✓] Published to https://aripurwantosp.github.io
```

**4c. Pastikan cabangnya sudah ada di GitHub:**

```bash
git ls-remote --heads origin
```

Harus ada dua baris, berakhiran `refs/heads/gh-pages` dan `refs/heads/main`. Situs mungkin belum berubah sampai langkah 5 selesai.

**Bila 4b gagal**, perbaiki penyebabnya lalu jalankan lagi perintah yang sama. Bila tetap gagal, buat cabangnya lewat browser:

1. Buka <https://github.com/aripurwantosp/aripurwantosp.github.io/branches>, lalu klik **New branch**.
2. Isi nama `gh-pages`, pilih sumber `main`, lalu klik **Create new branch**.
3. Kerjakan langkah 6 lebih dulu supaya isi cabang diganti dengan hasil render, baru kemudian langkah 5.

Langkah 4 cukup dilakukan sekali. Setelah itu, workflow memperbarui `gh-pages` setiap kali Anda push ke `main`.

### 5. Arahkan GitHub Pages ke `gh-pages`

GitHub biasanya langsung menayangkan cabang `main`, sehingga yang tampil adalah isi README, bukan situs Anda. Ubah sumbernya:

1. Buka <https://github.com/aripurwantosp/aripurwantosp.github.io/settings/pages>.
2. Pada **Build and deployment > Source**, pilih **Deploy from a branch**.
3. Pada **Branch**, ganti `main` menjadi **`gh-pages`**, dan biarkan foldernya **`/ (root)`**.
4. Klik **Save**, tunggu beberapa menit, lalu buka <https://aripurwantosp.github.io>. Bila masih tampilan lama, tekan `Ctrl+Shift+R`.

Bila `gh-pages` tidak ada dalam pilihan, langkah 4 belum berhasil. Periksa lagi dengan 4c.

### 6. Uji publikasi otomatis

1. Buka <https://github.com/aripurwantosp/aripurwantosp.github.io/actions>.
2. Di sisi kiri, pilih **Render dan publikasi situs**.
3. Klik **Run workflow**, biarkan cabangnya `main`, lalu klik tombol hijau **Run workflow**.
4. Tunggu sampai muncul centang hijau. Setelah itu, setiap `git push` ke `main` akan memperbarui situs dengan sendirinya.

## Memperbarui situs

1. Ubah konten (lihat [Panduan konten](#panduan-konten)).
2. Lihat hasilnya di browser. Tekan `Ctrl+C` untuk berhenti.

   ```bash
   quarto preview
   ```

3. Hanya bila artikel memuat kode R yang baru atau berubah, jalankan render penuh. Hasilnya tersimpan di `_freeze/` dan wajib ikut di-commit, karena server GitHub tidak memasang R.

   ```bash
   quarto render
   ```

4. Kirim perubahan:

   ```bash
   git add .
   git status
   git commit -m "Update: deskripsi singkat"
   git push
   ```

5. Pantau tab **Actions**. Setelah centang hijau, situs berubah dalam beberapa menit. Bila belum terlihat, muat ulang dengan `Ctrl+Shift+R`.

Bila Anda pernah mengubah berkas langsung di GitHub atau dari komputer lain, jalankan `git pull` sebelum mulai bekerja.

Untuk membatalkan commit terakhir yang sudah telanjur tayang:

```bash
git revert --no-edit HEAD
git push
```

## Mengganti seluruh isi situs tanpa menghapus repositori

Pilih salah satu. Cara A cukup untuk hampir semua keadaan. Untuk keduanya, salin dulu folder proyek ini ke tempat lain sebagai cadangan, dan pastikan `git status` menunjukkan tidak ada perubahan yang belum di-commit.

### Cara A: ganti isi, riwayat lama tetap ada

Contoh ini menganggap situs baru berada di `/lokasi/situs-baru`.

1. Tandai versi lama agar mudah dipulihkan:

   ```bash
   git tag arsip-situs-lama
   git push origin arsip-situs-lama
   ```

2. Hapus berkas lama yang dilacak Git, lalu salin situs baru:

   ```bash
   git rm -r .
   rsync -a --exclude .git --exclude .quarto --exclude _site /lokasi/situs-baru/ ./
   ```

   Garis miring di akhir `/lokasi/situs-baru/` harus ada.

3. Pastikan situs baru punya `_quarto.yml`, `.gitignore`, dan `.github/workflows/publish.yml`. Bila belum ada, ambil dari versi lama, misalnya:

   ```bash
   git checkout arsip-situs-lama -- .github/workflows/publish.yml .gitignore
   ```

4. Periksa dengan `quarto preview`, lalu kirim:

   ```bash
   git add -A
   git status
   git commit -m "Ganti seluruh isi situs"
   git push
   ```

Cabang `gh-pages` dan pengaturan Pages tidak perlu disentuh. Berkas lama di situs tayang ikut hilang. Bila berubah pikiran, `git revert --no-edit HEAD` lalu `git push` mengembalikan situs lama.

Bila situs baru tidak memakai Quarto, `publish.yml` harus diganti dengan workflow yang sesuai.

### Cara B: ganti isi sekaligus hapus riwayat

Pakai cara ini hanya bila riwayat lama tidak boleh terlihat lagi, misalnya memuat data pribadi. **Riwayat di GitHub tidak bisa dikembalikan, kecuali dari cadangan Anda.**

1. Ganti isi folder seperti Cara A langkah 2 dan 3, tetapi lewati pembuatan tag. Ambil berkas lama yang masih diperlukan dari folder cadangan.
2. Buat riwayat baru dan timpa `main`:

   ```bash
   git checkout --orphan bersih
   git add -A
   git status
   git commit -m "Awal baru [skip ci]"
   git branch -M bersih main
   git push --force -u origin main
   ```

3. Hapus cabang hasil render beserta riwayatnya, lalu buat ulang. Situs tidak dapat dibuka selama proses ini.

   ```bash
   git push origin --delete gh-pages
   git branch -D gh-pages
   quarto publish gh-pages --no-browser
   ```

   Bila `git branch -D` menjawab bahwa cabang tidak ditemukan, lanjutkan saja.

4. Hapus tag dan cabang lain yang masih memuat riwayat lama, lalu ulangi langkah 5 dan 6 pada [Deploy pertama kali](#deploy-pertama-kali).

Commit lama mungkin masih bisa dibuka untuk sementara lewat tautan langsungnya, dan salinan orang lain (fork atau clone) tidak ikut terhapus. Untuk data yang benar-benar sensitif, hubungi GitHub Support atau hapus repositorinya.

## Bila ada masalah

| Gejala | Penyebab dan solusi |
|---|---|
| `quarto: command not found` | Jalankan lagi perintah `export PATH=...` di langkah 1, atau pasang Quarto dari situs resminya. |
| Push ditolak dengan pesan tentang `workflow` scope | Token belum mencakup `workflow`. Perbarui token. |
| Push ditolak dengan pesan `fetch first` | Ada perubahan di GitHub yang belum ada di sini. Jalankan `git pull --rebase`, lalu `git push`. |
| Actions gagal: `does not have a branch named "gh-pages"` | Jalankan langkah 4 pada Deploy pertama kali. |
| Actions gagal karena R tidak ditemukan | `_freeze/` belum diperbarui. Jalankan `quarto render`, lalu commit dan push. |
| Actions gagal dengan galat 403 saat push | Buka **Settings > Actions > General > Workflow permissions**, pilih **Read and write permissions**. |
| Actions hijau, tetapi situs 404 atau menampilkan README | Kerjakan langkah 5: sumbernya harus `gh-pages`, `/ (root)`. |

Jangan membuat folder di akar proyek yang namanya sama dengan repositori lain yang memakai GitHub Pages (`abmcovid-19seir`, `survei2-covid19-mudik`, `vawp-id-study-location`), karena alamatnya akan bentrok.

## Panduan konten

### A. Artikel blog

Buat `blog/posts/YYYY-MM-DD-judul-singkat/index.qmd`:

```yaml
---
title: "Judul Artikel"
description: "Ringkasan 1-2 kalimat."
date: "2026-12-28"
categories: [R, Demography]
image: "thumbnail.png"   # opsional
draft: false             # true = belum ditayangkan
---
```

Untuk artikel berbahasa Indonesia, tambahkan dua baris ini di bawah `title`:

```yaml
subtitle: "[In Indonesian]"
lang: id
```

### B. Buku

Simpan sampul di `publications/covers/` (huruf kecil tanpa spasi, rasio 2:3, lebar 400-600 px, di bawah 200 KB), lalu tambahkan entri di bagian atas `publications/books.yml`:

```yaml
- title: "Judul Buku"
  authors: "<strong>Ari Purwanto Sarwo Prasojo</strong>, Nama Rekan"
  year: 2026
  categories: [Book, Demographic Change & Inequality]   # Book, lalu topik
  date: "2026-08-17"               # opsional, posisi di Updates (boleh "2026-08")
  publisher: "Nama Penerbit"
  isbn: "978-..."                  # opsional
  image: "covers/nama-berkas.jpg"
  url: "https://..."               # opsional, dibuka saat kartu buku diklik
  pdf: "https://..."               # opsional, dipakai bila url kosong
  summary: "Short description."    # opsional
  chapter: "Judul Bab"             # opsional, bila kontribusi Anda berupa bab
  editors: "Nama Editor"           # opsional, untuk buku suntingan
  indonesian: true                 # opsional, menampilkan [In Indonesian]
```

Bila `chapter` diisi, `authors` memuat penulis bab, bukan penulis buku.

### C. Papers (artikel jurnal, prosiding, bab buku, working paper, policy paper, dll.)

Tambahkan entri di **bagian paling atas** `publications/papers.yml`. Untuk tahun yang sama, urutan di berkas menentukan urutan tampil di halaman Publications. Contoh lengkap ada pada entri pertama berkas itu.

- `categories`: jenis lebih dulu (Journal Article, Proceedings, Book Chapter, Working Paper, Policy Paper, Preprint, Thesis), lalu [topik](#topik). Contoh: `[Journal Article, Population Health & Mortality]`.
- `doi`, `url`, `pdf`, `code`, `abstract`, dan `bibtex` opsional; tombolnya hanya muncul bila field diisi.
- `date` opsional (`"2026-06-30"` atau `"2026-06"`): posisi di Updates, yang menampilkan bulan dan tahunnya.
- `indonesian: true` menampilkan penanda [In Indonesian].

### Topik

Buku, papers, dan proyek riset memakai lima topik yang sama. Tulis persis seperti ini:

| Topik | Untuk karya tentang |
|---|---|
| `Demographic Change & Inequality` | Perubahan penduduk, keluarga, kerja, migrasi, pendidikan, kesejahteraan |
| `Population Health & Mortality` | Kesehatan penduduk dan kematian |
| `Vulnerability & Disaster Resilience` | Kerentanan, bencana, pesisir, perubahan lingkungan |
| `Methods & Population Data` | Metode statistik dan komputasi, data penduduk, jejak digital |
| `Gender & Civil Society` | Politik perempuan dan organisasi masyarakat sipil |

Satu karya boleh punya lebih dari satu topik. Tulis topik utama lebih dulu, dan usahakan paling banyak dua. Menu **Type** dan **Topic** di sisi kanan terisi otomatis dari `categories`. Urutan menunya diatur di `assets/category-filter.js`.

### D. Software

Simpan gambar di `assets/img/software/`, lalu tambahkan entri di `software/software.yml`. Field `image-alt`, `cran`, `github`, `docs`, dan `demo` opsional.

### E. Proyek riset

Tambahkan entri di **bagian paling atas** `research/projects.yml`. Urutan tampil mengikuti urutan berkas.

```yaml
- title: "Project title in English"
  original-title: "Judul asli"     # opsional
  period: "2026–2028"
  status: ongoing                  # ongoing atau completed
  role: "Member"
  funding: "LPDP"                  # opsional
  partners: "..."                  # opsional
  tasks: "..."                     # opsional
  summary: "..."                   # opsional
  categories: [Demographic Change & Inequality]   # topik saja
  outputs:                         # opsional
    - type: "Article"
      title: "Judul luaran"
      url: "https://doi.org/..."
      indonesian: true             # opsional
```

Field opsional muncul di dalam tombol Details. Mengubah `status` memindahkan proyek ke bagian yang sesuai secara otomatis.

### F. In the Media

Tambahkan entri di `media/media.yml`. Entri tampil di halaman About dengan format "Judul, nama media (tanggal bulan tahun)" dan otomatis masuk ke Updates.

```yaml
- title: "Judul berita"
  outlet: "Nama Media"
  date: "2026-11-13"
  url: "https://..."
  indonesian: true                 # opsional, menampilkan [In Indonesian]
```

### G. Updates di beranda

Updates terisi otomatis dari artikel blog, `papers.yml`, `books.yml`, dan `media.yml`: tujuh item terbaru dengan penanda Blog, Paper, Book, atau Media. Buku dan paper tanpa `date` dianggap terbit pada awal tahunnya, jadi isi `date` agar posisinya tepat. Jumlah item diatur lewat `MAX_ITEMS` di `updates/updates-listing.ejs`.

### H. Beranda, menu, dan warna

- Foto: ganti `assets/img/profile.jpg` dengan nama yang sama.
- Bio dan tautan profil: `index.qmd`.
- URL CV: di `index.qmd`, ganti `href: "#"` di bawah `text: CV`.
- About Me, Address (termasuk peta), dan Education: `about.qmd`.
- Menu dan footer: `_quarto.yml`.
- Warna: `assets/styles-light.scss` dan `assets/styles-dark.scss`. Tata letak: `assets/styles-base.scss`.

### Aturan YAML

- Pakai spasi, bukan Tab.
- Apit teks yang mengandung titik dua dengan tanda kutip ganda.
- Nama berkas harus sama persis, termasuk huruf besar dan kecil.

## Yang masih perlu dilengkapi

- [ ] URL CV di `index.qmd`.
- [ ] Sampul asli tujuh buku (sekarang memakai sampul sementara). ISBN, tautan penerbit, dan deskripsi sebagian buku.
- [ ] Ringkasan (`summary`) tiap proyek riset di `research/projects.yml`, bila ingin ditampilkan.
- [ ] Tautan demo Shiny, bila ada.
- [ ] Dua artikel blog bertanggal Desember 2026 adalah draf awal. Baca dan sesuaikan sebelum tayang, atau ubah menjadi `draft: true`.
