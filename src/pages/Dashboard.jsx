
import StatCard from "../components/StatCard";
import GenreChart from "../components/GenreChart";

export default function Dashboard({ items }) {
    const total = items.length;
    const reading = items.filter((i) => i.status === "sedang").length;
    const finished = items.filter((i) => i.status === "selesai").length;

    return (
        <section>
            <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                <StatCard label="Total Buku" value={total} color="blue" />
                <StatCard label="Sedang Dibaca" value={reading} color="yellow" />
                <StatCard label="Selesai" value={finished} color="green" />
            </div>
            <GenreChart items={items} />
        </section>
    );
}