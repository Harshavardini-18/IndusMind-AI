import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function KnowledgeGraph() {
  const [graph] = useState({
    equipment: ["Pump P-101", "Valve V-12", "Boiler B-03"],
    maintenance: ["Inspection", "Replacement", "Lubrication"],
    dates: ["03-07-2026"],
  });

  return (
    <div className="flex">
      <Sidebar />

      <div className="ml-64 w-full bg-slate-100 min-h-screen">
        <Navbar />

        <div className="p-8">
          <h1 className="text-4xl font-bold mb-8">
            🧠 Industrial Knowledge Graph
          </h1>

          <div className="grid grid-cols-3 gap-6">

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold mb-4">🏭 Equipment</h2>

              {graph.equipment.map((item, index) => (
                <div
                  key={index}
                  className="bg-blue-100 rounded-lg p-3 mb-2"
                >
                  {item}
                </div>
              ))}
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold mb-4">
                🛠 Maintenance
              </h2>

              {graph.maintenance.map((item, index) => (
                <div
                  key={index}
                  className="bg-green-100 rounded-lg p-3 mb-2"
                >
                  {item}
                </div>
              ))}
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold mb-4">📅 Dates</h2>

              {graph.dates.map((item, index) => (
                <div
                  key={index}
                  className="bg-yellow-100 rounded-lg p-3 mb-2"
                >
                  {item}
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default KnowledgeGraph;