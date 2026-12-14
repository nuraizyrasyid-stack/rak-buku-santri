import { Link } from "react-router-dom";

export default function ItemCard({ item, onToggleFavorite }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow border border-gray-100 flex flex-col">
      <div className="flex justify-between items-start mb-2">
        <span className="text-xs font-semibold bg-gray-100 text-gray-600 px-2 py-1 rounded">
          {item.genre}
        </span>
        <button
          onClick={() => onToggleFavorite(item.id)}
          className={`text-xl transition-transform hover:scale-110 ${
            item.favorite ? "text-yellow-500" : "text-gray-300"
          }`}
          title="Tandai Favorit"
        >
          ★
        </button>
      </div>
      <Link to={`/explore/${item.id}`} className="hover:underline flex-1">
        <h3 className="font-bold text-lg leading-tight mb-1">{item.title}</h3>
        <p className="text-sm text-gray-500">{item.author} ({item.year})</p>
      </Link>
      <div className="mt-4 flex items-center justify-between">
        <span className={`text-xs px-2 py-1 rounded-full font-medium ${
          item.status === "selesai" ? "bg-green-100 text-green-700" :
          item.status === "sedang" ? "bg-yellow-100 text-yellow-700" :
          "bg-blue-100 text-blue-700"
        }`}>
          {item.status === "selesai" ? "Selesai" : item.status === "sedang" ? "Sedang Dibaca" : "Ingin Dibaca"}
        </span>
      </div>
    </div>
  );
}