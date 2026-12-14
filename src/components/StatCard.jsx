export default function StatCard({ label, value, color = "blue" }) {
    const colorMap = {
        blue: "bg-blue-100 text-blue-800 border-blue-200",
        green: "bg-green-100 text-green-800 border-green-200",
        yellow: "bg-yellow-100 text-yellow-800 border-yellow-200",
    };
    return (
        <div className={`p-4 rounded-lg border shadow-sm ${colorMap[color]}`}>
            <p className="text-sm font-medium opacity-80">{label}</p>
            <p className="text-3xl font-bold mt-1">{value}</p>
        </div>
    );
}