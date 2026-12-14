import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function GenreChart({ items }) {
  const genreCounts = items.reduce((acc, item) => {
    acc[item.genre] = (acc[item.genre] || 0) + 1;
    return acc;
  }, {});

  const data = {
    labels: Object.keys(genreCounts),
    datasets: [
      {
        label: "Jumlah Buku",
        data: Object.values(genreCounts),
        backgroundColor: "rgba(37, 99, 235, 0.7)",
        borderRadius: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: "Distribusi Buku per Genre" },
    },
  };

  if (items.length === 0) return null;

  return (
    <div className="bg-white p-6 rounded-lg shadow border border-gray-100">
      <Bar data={data} options={options} />
    </div>
  );
}