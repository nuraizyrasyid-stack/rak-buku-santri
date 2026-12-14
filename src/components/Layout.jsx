import { Outlet } from "react-router-dom";
import Navbar from "./Navbar.jsx";

export default function Layout() {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1 w-full max-w-6xl mx-auto px-4 py-8">
                <Outlet />
            </main>
            <footer className="text-center text-sm text-gray-500 py-6 border-t mt-10">
                Rak Buku Santri — Proyek Tugas Akhir React
            </footer>
        </div>
    );
}