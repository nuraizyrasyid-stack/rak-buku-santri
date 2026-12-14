export default function About() {
  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-sm border">
      <h1 className="text-3xl font-bold mb-4">Tentang Aplikasi</h1>
      <p className="text-gray-700 mb-4 leading-relaxed">
        <strong>Rak Buku Santri</strong> adalah aplikasi sederhana yang dirancang untuk membantu kamu mencatat dan melacak buku bacaan. Kamu bisa menandai buku yang ingin dibaca, sedang dibaca, hingga yang sudah selesai.
      </p>
      <p className="text-gray-700 mb-4 leading-relaxed">
        Aplikasi ini dibuat sebagai proyek Tugas Akhir kelas React. Semua data koleksi buku disimpan secara lokal di dalam browser kamu menggunakan <code>localStorage</code>, sehingga privasimu tetap terjaga.
      </p>
      <div className="mt-8 p-4 bg-blue-50 text-blue-800 rounded-md">
        <p className="font-semibold">Dibuat oleh:</p>
        <p>Santri React Vibe Coding Challenge</p>
      </div>
    </div>
  );
}