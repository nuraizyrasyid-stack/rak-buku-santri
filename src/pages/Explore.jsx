import { useState, useEffect } from "react";
import SearchBar from "../components/SearchBar";
import ItemCard from "../components/ItemCard";
import { EmptyState, LoadingSpinner, ErrorMessage } from "../components/Feedback";

export default function Explore({ items, toggleFavorite }) {
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [onlyFav, setOnlyFav] = useState(false);

    // State untuk API Open Library
    const [apiBooks, setApiBooks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        setLoading(true);
        setError(null);
        fetch("https://openlibrary.org/search.json?q=react&limit=4")
            .then((res) => {
                if (!res.ok) throw new Error("Gagal mengambil data API");
                return res.json();
            })
            .then((data) => {
                setApiBooks(data.docs.slice(0, 4));
                setLoading(false);
            })
            .catch((err) => {
                setError(err.message);
                setLoading(false);
            });
    }, []);

    // Filter Logika
    const filteredItems = items.filter((item) => {
        const matchSearch = item.title.toLowerCase().includes(search.toLowerCase()) ||
            item.author.toLowerCase().includes(search.toLowerCase());
        const matchStatus = statusFilter === "all" || item.status === statusFilter;
        const matchFav = onlyFav ? item.favorite : true;
        return matchSearch && matchStatus && matchFav;
    });

    return (
        <section>
            <h1 className="text-3xl font-bold mb-6">Jelajah Buku</h1>

            <div className="bg-white p-4 rounded-lg shadow-sm border mb-6 flex flex-col md:flex-row gap-4 items-center">
                <div className="w-full md:w-1/2">
                    <SearchBar value={search} onChange={setSearch} placeholder="Cari judul atau penulis..." />
                </div>
                <div className="flex flex-wrap items-center gap-4 w-full md:w-1/2 md:justify-end">
                    <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-3 py-2 border rounded-md text-sm">
                        <option value="all">Semua Status</option>
                        <option value="ingin">Ingin Dibaca</option>
                        <option value="sedang">Sedang Dibaca</option>
                        <option value="selesai">Selesai</option>
                    </select>
                    <label className="flex items-center gap-2 text-sm font-medium cursor-pointer">
                        <input type="checkbox" checked={onlyFav} onChange={(e) => setOnlyFav(e.target.checked)} className="w-4 h-4 text-blue-600 rounded" />
                        Hanya Favorit ★
                    </label>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
                {filteredItems.length > 0 ? (
                    filteredItems.map((item) => (
                        <ItemCard key={item.id} item={item} onToggleFavorite={toggleFavorite} />
                    ))
                ) : (
                    <div className="col-span-full"><EmptyState text="Tidak ada buku yang cocok dengan pencarianmu." /></div>
                )}
            </div>

            <hr className="my-8" />
            <h2 className="text-xl font-bold mb-4">Rekomendasi dari Open Library API</h2>
            {loading && <LoadingSpinner />}
            {error && <ErrorMessage message={error} />}
            {!loading && !error && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {apiBooks.map((b, idx) => (
                        <div key={idx} className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                            <h3 className="font-bold text-blue-900 leading-tight mb-1">{b.title}</h3>
                            <p className="text-sm text-blue-700">{b.author_name ? b.author_name[0] : "Penulis tidak diketahui"}</p>
                            <p className="text-xs text-blue-500 mt-2">Tahun: {b.first_publish_year || "-"}</p>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}