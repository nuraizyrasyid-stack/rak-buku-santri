import { useParams, Link } from "react-router-dom";

export default function Detail({ items }) {
    const { id } = useParams();
    const book = items.find((item) => item.id === id);

    if (!book) {
        return (
            <div className="text-center py-16">
                <h1 className="text-2xl font-bold mb-4">Buku Tidak Ditemukan</h1>
                <p className="text-gray-600 mb-6">ID buku "{id}" tidak ada di rak kamu.</p>
                <Link to="/explore" className="bg-blue-600 text-white px-4 py-2 rounded-md">Kembali ke Explore</Link>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md">
            <Link to="/explore" className="text-sm text-blue-600 hover:underline mb-4 inline-block">&larr; Kembali</Link>
            <h1 className="text-3xl font-bold mb-2">{book.title}</h1>
            <p className="text-lg text-gray-600 mb-6">{book.author}</p>

            <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-50 p-3 rounded">
                    <p className="text-xs text-gray-500 uppercase">Genre</p>
                    <p className="font-medium">{book.genre}</p>
                </div>
                <div className="bg-gray-50 p-3 rounded">
                    <p className="text-xs text-gray-500 uppercase">Tahun Terbit</p>
                    <p className="font-medium">{book.year}</p>
                </div>
                <div className="bg-gray-50 p-3 rounded">
                    <p className="text-xs text-gray-500 uppercase">Status</p>
                    <p className="font-medium capitalize">{book.status}</p>
                </div>
                <div className="bg-gray-50 p-3 rounded">
                    <p className="text-xs text-gray-500 uppercase">Favorit</p>
                    <p className="font-medium">{book.favorite ? "Ya ★" : "Tidak"}</p>
                </div>
            </div>
        </div>
    );
}