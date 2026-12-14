export function validateBook(data) {
    const errors = {};
    if (!data.title.trim()) errors.title = "Judul wajib diisi";
    if (!data.author.trim()) errors.author = "Penulis wajib diisi";
    if (!data.genre) errors.genre = "Genre wajib dipilih";

    const yearNum = Number(data.year);
    if (!data.year || isNaN(yearNum) || yearNum < 1900 || yearNum > new Date().getFullYear()) {
        errors.year = "Tahun harus valid (1900 - sekarang)";
    }
    return errors;
}