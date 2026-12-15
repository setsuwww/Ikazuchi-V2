# Vue 3 + Vite

This template should help get you started developing with Vue 3 in Vite. The template uses Vue 3 <script setup>` SFCs, check out the [script setup docs](https://v3.vuejs.org/api/sfc-script-setup.html#sfc-script-setup) to learn more.

Learn more about IDE Support for Vue in the [Vue Docs Scaling up Guide](https://vuejs.org/guide/scaling-up/tooling.html#ide-support).
# Ikazuchi-V2

5. Satu hal yang perlu kita rancang dari awal
Gue ingin Ikazuchi punya tiga prinsip:

1. Offline-first

Aplikasi tetap bisa digunakan tanpa koneksi internet.

2. Privacy-first

File pengguna tidak dikirim ke server mana pun. Semua pemrosesan berlangsung lokal.

3. Resource-efficient

Penggunaan RAM, CPU, dan penyimpanan harus diperhatikan sejak awal.

### 3. Prinsip wajib Ikazuchi 
- Bisa berjalan offline tanpa koneksi Internet
- File pengguna tidak dikirim ke server mana pun, semuanya lokal
- Penggunaan RAM, CPU & Storage harus minimal dengan performa maksimal

## Fitur fitur Ikazuchi
- Optimizer & Minify untuk meminimalisir file(s) agar berukuran kecil
- Simplify untuk meringkas code tanpa mengurangi fungsinya
- Components untuk menganalisa kebutuhan komponen dalam sebuah file
- History untuk menampilkan riwayat file input dan file output di waktu ke waktu
- Settings untuk mengatur penggunaan ram, tema terang / gelap, serta ukurang font
- Fitur drag'n drop file(s), write / overwrite, download

## Fitur fitur Ikazuchi V.0.1
- Extensi yang diterima HTML, CSS, JS, TS
- Optimizer & Minify :
- - mengurangi ukuran file 30%
- - membuat ratusan baris menjadi 1 baris dengan code yang bersatu
- Simplify :
- - meringkas code-code panjang yang berlebihan tanpa mengubah arti dan fungsi
- - memberikan code-code singkat yang fungsinya sama saja dibanding code-code panjang
- Components :
- - membaca files(s), track, jika lebih dari 500 baris maka kasih WANRING untuk dijadikan komponen
- History : 
- - menampilkan file(s) before'n after, di waktu kapan
- 
## Fitur fitur Ikazuchi V.0.2
- Extensi yang diterima Javascript Framework (Vue, Svelte, Astro) & JSX serta TSX
- Optimizer & Minify :
- - mengurangi ukuran file 50%
- - membuat ratusan baris menjadi 1 baris dengan code rumit acak
- Simplify :
- - meringkas code-code panjang yang berlebihan tanpa mengubah arti dan fungsi
- - memberikan code-code singkat sebagai solusi yang fungsinya sama saja dibanding code-code panjang
- - membandingkan code before dan code after dari segi fungsi serta ukuran
- Components :
- - membaca files(s), track, jika lebih dari 700 / {disesuaikan} baris maka kasih WANRING untuk dijadikan komponen

## Fitur fitur Ikazuchi V.0.3
- Update UI/UX
- Extensi yang diterima PHP, Golang, Rust, C++ dan Python
- Memperkecil size aplikasi serta penggunaan RAM, CPU, dan Storage
- Mempercepat proses dengan mengoptimalkan code Rust
- Responsive all-device

## Fitur fitur Ikazuchi V.0.4
- Update all-device dan all-platform (.dmg, .exe, .AppImage)
- Menambahkan Theme, membaca file plain text seperti TXT, dan MD

## Fitur fitur Ikazuchi V.1.0
- Tersedia dalam versi CLI
- `npm install ikazuchi`, `npx ikazuchi init`
- Memiliki file `ikazuchi.config.js` untuk menyesuaikan output
- `ikazuchi minify::{nama_folder}` menghasilkan output folder sesuai arah ikazuchi.json yang sudah diminify
- `ikazuchi simplify::{nama_folder}` menghasilkan output folder sesuai arah ikazuchi.json yang sudah diminify
- `ikazuchi components::{nama_folder}` melacak file(s) apa saja didalam folder yang perlu dipecah
