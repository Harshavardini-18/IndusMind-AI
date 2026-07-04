import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function Dashboard() {

  const navigate = useNavigate();

  const [activities, setActivities] = useState([]);

  useEffect(() => {
    fetchActivities();
  }, []);

  const fetchActivities = async () => {
    try {
      const response = await axios.get("http://127.0.0.1:5000/activity");
      setActivities(response.data);
    } catch (error) {
      console.error("Error fetching activities:", error);
    }
  };

  return (

    <div className="flex bg-slate-100 min-h-screen">

      <Sidebar />

      <div className="ml-72 flex-1">

        <Navbar />

        <div className="p-8">

          {/* Welcome Banner */}

          <div className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white rounded-2xl shadow-lg p-8 mb-8">

            <h1 className="text-4xl font-bold">
              🏭 Welcome to IndusMind AI
            </h1>

            <p className="mt-3 text-lg">
              Industrial Knowledge Intelligence Platform
            </p>

            <p className="mt-2 text-blue-100">
              Transform industrial documents into actionable AI insights.
            </p>

          </div>

          {/* KPI Cards */}

          <div className="grid grid-cols-4 gap-6 mb-8">

            <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6">

              <div className="text-5xl">
                📄
              </div>

              <h3 className="mt-4 text-gray-500">
                Documents Uploaded
              </h3>

              <h1 className="text-4xl font-bold mt-2">
                {activities.length > 0 ? 1 : 0}
              </h1>

            </div>

            <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6">

              <div className="text-5xl">
                🧠
              </div>

              <h3 className="mt-4 text-gray-500">
                AI Queries
              </h3>

              <h1 className="text-4xl font-bold mt-2 text-blue-600">
                {activities.length}
              </h1>

            </div>

            <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6">

              <div className="text-5xl">
                🛠
              </div>

              <h3 className="mt-4 text-gray-500">
                Maintenance Alerts
              </h3>

              <h1 className="text-4xl font-bold mt-2 text-red-600">
                2
              </h1>

            </div>

            <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6">

              <div className="text-5xl">
                📋
              </div>

              <h3 className="mt-4 text-gray-500">
                Compliance Score
              </h3>

              <h1 className="text-4xl font-bold mt-2 text-green-600">
                96%
              </h1>

            </div>

          </div>

          {/* Quick Actions */}

          <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">

            <h2 className="text-2xl font-bold mb-6">
              ⚡ Quick Actions
            </h2>

            <div className="flex gap-6">

              <button
                onClick={() => navigate("/upload")}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl"
              >
                📤 Upload Document
              </button>

              <button
                onClick={() => navigate("/analysis")}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl"
              >
                📊 View Analysis
              </button>

              <button
                onClick={() => navigate("/copilot")}
                className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl"
              >
                🤖 AI Copilot
              </button>

            </div>

          </div>

          {/* Bottom Section */}

          <div className="grid grid-cols-2 gap-6">
            {/* Recent Activity */}

            <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6">

              <h2 className="text-2xl font-bold mb-5">
                📂 Recent Activity
              </h2>

              {activities.length === 0 ? (

                <div className="text-center py-8">

                  <div className="text-5xl mb-3">
                    📄
                  </div>

                  <p className="text-gray-500">
                    No recent activity available.
                  </p>

                </div>

              ) : (

                <div className="space-y-4">

                  {activities.map((activity, index) => (

                    <div
                      key={index}
                      className="flex justify-between items-center border-b pb-3 last:border-none"
                    >

                      <div className="flex items-center gap-3">

                        <span className="text-xl">
                          {activity.icon}
                        </span>

                        <span className="font-medium">
                          {activity.title}
                        </span>

                      </div>

                      <span className="text-gray-500 text-sm">
                        {activity.time}
                      </span>

                    </div>

                  ))}

                </div>

              )}

            </div>

            {/* AI System Status */}

            <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6">

              <h2 className="text-2xl font-bold mb-5">
                🟢 AI System Status
              </h2>

              <div className="space-y-5">

                <div className="flex justify-between">

                  <span>Flask Backend</span>

                  <span className="text-green-600 font-bold">
                    ● Online
                  </span>

                </div>

                <div className="flex justify-between">

                  <span>OpenRouter AI</span>

                  <span className="text-green-600 font-bold">
                    ● Connected
                  </span>

                </div>

                <div className="flex justify-between">

                  <span>ChromaDB</span>

                  <span className="text-green-600 font-bold">
                    ● Active
                  </span>

                </div>

                <div className="flex justify-between">

                  <span>Knowledge Graph</span>

                  <span className="text-green-600 font-bold">
                    ● Ready
                  </span>

                </div>

                <div className="flex justify-between">

                  <span>Maintenance AI</span>

                  <span className="text-green-600 font-bold">
                    ● Running
                  </span>

                </div>

              </div>

            </div>

          </div>

          {/* Footer */}

          <div className="mt-10 bg-white rounded-2xl shadow-lg p-6 text-center">

            <h2 className="text-xl font-bold text-blue-700">
              🏭 IndusMind AI
            </h2>

            <p className="text-gray-600 mt-2">
              AI-Powered Industrial Knowledge Intelligence Platform
            </p>

            <div className="flex justify-center gap-10 mt-5 text-sm text-gray-500">

              <span>Version 1.0</span>

              <span>Developed by Harsha Vardini</span>

            </div>

          </div>

        </div>

      </div>

    </div>

  );
}

export default Dashboard;