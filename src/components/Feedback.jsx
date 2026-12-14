export function LoadingSpinner() {
  return (
    <div className="flex justify-center items-center py-10">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      <span className="ml-3 text-gray-600">Memuat data...</span>
    </div>
  );
}

export function ErrorMessage({ message }) {
  return (
    <div className="bg-red-50 text-red-700 p-4 rounded-md border border-red-200">
      <p className="font-semibold">Terjadi Kesalahan</p>
      <p className="text-sm">{message}</p>
    </div>
  );
}

export function EmptyState({ text = "Belum ada data." }) {
  return (
    <div className="text-center py-10 bg-white rounded-lg border border-dashed">
      <p className="text-gray-500">{text}</p>
    </div>
  );
}