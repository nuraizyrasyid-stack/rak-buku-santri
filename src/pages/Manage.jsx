import { useState } from "react";
import ItemForm from "../components/ItemForm";

export default function Manage({ items, addItem, updateItem, deleteItem }) {
  const [editingId, setEditingId] = useState(null);
  
  const handleSave = (data) => {
    if (editingId) {
      updateItem({ ...data, id: editingId });
      setEditingId(null);
    } else {
      addItem({ ...data, id: crypto.randomUUID(), favorite: false, source: "local" });
    }
  };

  const handleDelete = (id) => {
    if (window.confirm("Yakin ingin menghapus buku ini?")) {
      deleteItem(id);
    }
  };

  const editingData = items.find((i) => i.id === editingId);

  return (
    <section>
      <h1 className="text-3xl font-bold mb-6">Kelola Koleksi</h1>
      
      <div className="mb-8">
        <ItemForm 
          initialData={editingData} 
          onSave={handleSave} 
          onCancel={editingId ? () => setEditingId(null) : null} 
        />
      </div>

      <div className="bg-white rounded-lg shadow border overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="p-4 font-semibold border-b">Judul</th>
              <th className="p-4 font-semibold border-b">Status</th>
              <th className="p-4 font-semibold border-b text-right">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-b last:border-0 hover:bg-gray-50">
                <td className="p-4 font-medium">{item.title}</td>
                <td className="p-4 capitalize">{item.status}</td>
                <td className="p-4 text-right space-x-2">
                  <button onClick={() => setEditingId(item.id)} className="text-blue-600 hover:underline text-sm font-medium">Edit</button>
                  <button onClick={() => handleDelete(item.id)} className="text-red-600 hover:underline text-sm font-medium">Hapus</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {items.length === 0 && <p className="p-4 text-center text-gray-500">Belum ada buku.</p>}
      </div>
    </section>
  );
}