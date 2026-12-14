# Rak Buku Santri

Aplikasi pelacak buku bacaan untuk membantu pembaca mencatat buku yang ingin dibaca, sedang dibaca, dan sudah selesai.

## Fitur
- **Dashboard:** Menampilkan 3 kartu statistik (Total, Sedang Dibaca, Selesai) dan grafik distribusi genre (Chart.js).
- **Jelajah (Explore):** Pencarian judul/penulis, filter status, dan panel rekomendasi dari API Open Library.
- **Fitur Unik:** Tombol Favorit (★) & Filter "Hanya Favorit" untuk mempermudah mencari buku kesayangan.
- **Kelola (Manage):** Form CRUD (Tambah, Edit, Hapus) dengan validasi input.
- **Penyimpanan Lokal:** Data tersimpan di `localStorage` melalui custom hook `useLocalStorage` (data tidak hilang saat di-refresh).

## Tech Stack
- React (JavaScript/JSX) + Vite
- Tailwind CSS
- React Router DOM
- Chart.js & react-chartjs-2
- Native Fetch API

## Cara Menjalankan
1. Clone repo ini.
2. Jalankan `npm install`.
3. Jalankan `npm run dev`.
4. Buka `http://localhost:5173`.

## Link Demo
*(Ganti tulisan di bawah ini dengan link Vercel milikmu)*
[Buka Rak Buku Santri](https://rak-buku-santri.vercel.app/)

## Dokumen
- [Rancangan proyek](DESIGN.md)
- [Catatan penggunaan AI](AI-LOG.md)

## Self-Assessment
- [x] Pengguna dapat menambah, melihat, mengedit, dan menghapus item.
- [x] Perubahan tetap ada setelah refresh.
- [x] Search, filter, detail, statistik, dan fitur unik berfungsi.
- [x] Loading/error API, input invalid, dan rute tidak valid bisa didemokan.
- [x] Tampilan ponsel dan desktop sudah diuji.