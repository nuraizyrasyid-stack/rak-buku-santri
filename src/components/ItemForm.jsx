import { useState, useEffect } from "react";
import { validateBook } from "../utils/formatters";

export default function ItemForm({ initialData, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    title: "", author: "", genre: "Fiksi", year: new Date().getFullYear(), status: "ingin"
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) setFormData(initialData);
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: null }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateBook(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onSave({ ...formData, year: Number(formData.year) });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
      <h2 className="text-xl font-bold mb-4">{initialData ? "Edit Buku" : "Tambah Buku Baru"}</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Judul</label>
          <input type="text" name="title" value={formData.title} onChange={handleChange}
            className={`w-full px-3 py-2 border rounded-md ${errors.title ? "border-red-500" : "border-gray-300"}`} />
          {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Penulis</label>
          <input type="text" name="author" value={formData.author} onChange={handleChange}
            className={`w-full px-3 py-2 border rounded-md ${errors.author ? "border-red-500" : "border-gray-300"}`} />
          {errors.author && <p className="text-red-500 text-xs mt-1">{errors.author}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Genre</label>
          <select name="genre" value={formData.genre} onChange={handleChange} className="w-full px-3 py-2 border rounded-md">
            <option value="Fiksi">Fiksi</option>
            <option value="Fiksi Sejarah">Fiksi Sejarah</option>
            <option value="Non-Fiksi">Non-Fiksi</option>
            <option value="Sejarah">Sejarah</option>
            <option value="Fantasi">Fantasi</option>
            <option value="Pengembangan Diri">Pengembangan Diri</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Tahun Terbit</label>
          <input type="number" name="year" value={formData.year} onChange={handleChange}
            className={`w-full px-3 py-2 border rounded-md ${errors.year ? "border-red-500" : "border-gray-300"}`} />
          {errors.year && <p className="text-red-500 text-xs mt-1">{errors.year}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Status</label>
          <select name="status" value={formData.status} onChange={handleChange} className="w-full px-3 py-2 border rounded-md">
            <option value="ingin">Ingin Dibaca</option>
            <option value="sedang">Sedang Dibaca</option>
            <option value="selesai">Selesai</option>
          </select>
        </div>
      </div>

      <div className="mt-6 flex gap-3">
        <button type="submit" className="bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-700 font-medium">
          Simpan
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="bg-gray-200 text-gray-800 px-5 py-2 rounded-md hover:bg-gray-300 font-medium">
            Batal
          </button>
        )}
      </div>
    </form>
  );
}