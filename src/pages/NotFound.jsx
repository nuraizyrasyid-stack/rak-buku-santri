import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="text-center py-20">
      <p className="text-8xl mb-6">🔍</p>
      <h1 className="text-3xl font-bold mb-4">404 - Halaman Tidak Ditemukan</h1>
      <p className="text-gray-600 mb-8">URL yang kamu tuju tidak tersedia atau sudah dipindahkan.</p>
      <Link to="/" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 font-medium">
        Kembali ke Dashboard
      </Link>
    </div>
  );
}