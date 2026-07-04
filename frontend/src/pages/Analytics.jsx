import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar, Pie } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
);

function Analytics() {

  const barData = {
    labels: ["Documents", "AI Queries", "Maintenance", "Compliance"],
    datasets: [
      {
        label: "Platform Statistics",
        data: [8, 25, 5, 12],
        backgroundColor: [
          "#2563EB",
          "#7C3AED",
          "#DC2626",
          "#16A34A",
        ],
        borderRadius: 8,
      },
    ],
  };

  const pieData = {
    labels: ["Safe", "Needs Review"],
    datasets: [
      {
        data: [80, 20],
        backgroundColor: [
          "#16A34A",
          "#F59E0B",
        ],
      },
    ],
  };

  return (
    <div className="flex">

      <Sidebar />

      <div className="ml-64 flex-1 bg-slate-100 min-h-screen">

        <Navbar />

        <div className="p-8">

          {/* Hero */}

          <div className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white rounded-2xl shadow-lg p-8 mb-8">

            <h1 className="text-4xl font-bold">
              📈 Analytics Dashboard
            </h1>

            <p className="mt-2 text-blue-100">
              Monitor AI insights, maintenance intelligence and compliance performance.
            </p>

          </div>

          {/* KPI Cards */}

          <div className="grid grid-cols-4 gap-6 mb-8">

            <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">

              <div className="text-5xl">📄</div>

              <h3 className="mt-4 text-gray-500">
                Documents
              </h3>

              <h1 className="text-4xl font-bold mt-2">
                8
              </h1>

            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">

              <div className="text-5xl">🤖</div>

              <h3 className="mt-4 text-gray-500">
                AI Queries
              </h3>

              <h1 className="text-4xl font-bold mt-2 text-blue-600">
                25
              </h1>

            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">

              <div className="text-5xl">🛠</div>

              <h3 className="mt-4 text-gray-500">
                Alerts
              </h3>

              <h1 className="text-4xl font-bold mt-2 text-red-600">
                5
              </h1>

            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">

              <div className="text-5xl">📋</div>

              <h3 className="mt-4 text-gray-500">
                Compliance
              </h3>

              <h1 className="text-4xl font-bold mt-2 text-green-600">
                92%
              </h1>

            </div>

          </div>

          {/* Charts */}

          <div className="grid grid-cols-2 gap-6 mb-8">

            <div className="bg-white rounded-2xl shadow-lg p-6">

              <h2 className="text-2xl font-bold mb-6">
                📊 AI Statistics
              </h2>

              <Bar data={barData} />

            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">

              <h2 className="text-2xl font-bold mb-6">
                🥧 Compliance Overview
              </h2>

              <Pie data={pieData} />

            </div>

          </div>

          {/* Progress + Health */}

          <div className="grid grid-cols-2 gap-6 mb-8">

            <div className="bg-white rounded-2xl shadow-lg p-6">

              <h2 className="text-2xl font-bold mb-6">
                📊 AI Processing Progress
              </h2>

              <div className="mb-5">

                <div className="flex justify-between mb-2">

                  <span>Knowledge Graph</span>
                  <span>100%</span>

                </div>

                <div className="w-full bg-gray-200 rounded-full h-3">

                  <div className="bg-blue-600 h-3 rounded-full w-full"></div>

                </div>

              </div>

              <div className="mb-5">

                <div className="flex justify-between mb-2">

                  <span>Maintenance AI</span>
                  <span>92%</span>

                </div>

                <div className="w-full bg-gray-200 rounded-full h-3">

                  <div className="bg-red-500 h-3 rounded-full w-11/12"></div>

                </div>

              </div>

              <div>

                <div className="flex justify-between mb-2">

                  <span>Compliance</span>
                  <span>95%</span>

                </div>

                <div className="w-full bg-gray-200 rounded-full h-3">

                  <div className="bg-green-600 h-3 rounded-full w-[95%]"></div>

                </div>

              </div>

            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">

              <h2 className="text-2xl font-bold mb-6">
                🟢 System Health
              </h2>

              <div className="space-y-4">

                <div className="flex justify-between">
                  <span>Flask Backend</span>
                  <span className="text-green-600 font-bold">● Online</span>
                </div>

                <div className="flex justify-between">
                  <span>OpenRouter AI</span>
                  <span className="text-green-600 font-bold">● Connected</span>
                </div>

                <div className="flex justify-between">
                  <span>ChromaDB</span>
                  <span className="text-green-600 font-bold">● Active</span>
                </div>

                <div className="flex justify-between">
                  <span>Knowledge Graph</span>
                  <span className="text-green-600 font-bold">● Ready</span>
                </div>

                <div className="flex justify-between">
                  <span>Maintenance AI</span>
                  <span className="text-green-600 font-bold">● Running</span>
                </div>

              </div>

            </div>

          </div>

          {/* Recent Activity */}

          <div className="bg-white rounded-2xl shadow-lg p-6">

            <h2 className="text-2xl font-bold mb-6">
              📋 Recent Activity
            </h2>

            <div className="space-y-4">

              <div className="flex justify-between border-b pb-3">
                <span>📄 Document Uploaded</span>
                <span className="text-green-600">Completed</span>
              </div>

              <div className="flex justify-between border-b pb-3">
                <span>🧠 Knowledge Graph Generated</span>
                <span className="text-green-600">Completed</span>
              </div>

              <div className="flex justify-between border-b pb-3">
                <span>🛠 Maintenance Analysis</span>
                <span className="text-green-600">Completed</span>
              </div>

              <div className="flex justify-between">
                <span>📋 Compliance Report</span>
                <span className="text-green-600">Completed</span>
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Analytics;