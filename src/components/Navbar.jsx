import { NavLink } from "react-router-dom";

const links = [
    { to: "/", label: "Dashboard", end: true },
    { to: "/explore", label: "Jelajah" },
    { to: "/manage", label: "Kelola" },
    { to: "/about", label: "Tentang" },
];

export default function Navbar() {
    const linkClass = ({ isActive }) =>
        `px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive ? "bg-blue-600 text-white" : "text-gray-700 hover:bg-gray-200"
        }`;

    return (
        <header className="bg-white border-b sticky top-0 z-10 shadow-sm">
            <nav className="max-w-6xl mx-auto px-4 py-3 flex flex-col sm:flex-row sm:items-center gap-4">
                <NavLink to="/" className="text-xl font-bold text-gray-900">
                    📚 Rak Buku Santri
                </NavLink>
                <div className="flex flex-wrap gap-2 sm:ml-auto">
                    {links.map((l) => (
                        <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
                            {l.label}
                        </NavLink>
                    ))}
                </div>
            </nav>
        </header>
    );
}