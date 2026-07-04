import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function Analysis() {

  const navigate = useNavigate();

  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalysis();
  }, []);

  const fetchAnalysis = async () => {
    try {
      const response = await axios.get("http://127.0.0.1:5000/analysis");
      setAnalysis(response.data);
    } catch (error) {
      console.error("Error fetching analysis:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex">

        <Sidebar />

        <div className="ml-64 flex-1 bg-slate-100 min-h-screen">

          <Navbar />

          <div className="p-10 flex justify-center items-center">

            <div className="bg-white rounded-2xl shadow-xl p-12 text-center">

              <div className="text-6xl mb-5">
                🤖
              </div>

              <h1 className="text-4xl font-bold">
                AI is Analyzing...
              </h1>

              <p className="mt-4 text-gray-500">
                Please wait while IndusMind AI generates insights.
              </p>

            </div>

          </div>

        </div>

      </div>
    );
  }

  if (!analysis || Object.keys(analysis).length === 0) {

    return (

      <div className="flex">

        <Sidebar />

        <div className="ml-64 flex-1 bg-slate-100 min-h-screen">

          <Navbar />

          <div className="p-8">

            <div className="bg-white rounded-2xl shadow-xl p-10 text-center">

              <div className="text-7xl">
                📄
              </div>

              <h1 className="text-3xl font-bold mt-5">
                No Analysis Available
              </h1>

              <p className="text-gray-500 mt-3">
                Upload an industrial document to begin AI analysis.
              </p>

              <button
                onClick={() => navigate("/upload")}
                className="mt-8 bg-blue-700 hover:bg-blue-800 text-white px-8 py-3 rounded-xl"
              >
                📤 Upload Document
              </button>

            </div>

          </div>

        </div>

      </div>

    );

  }

  return (

    <div className="flex">

      <Sidebar />

      <div className="ml-64 flex-1 bg-slate-100 min-h-screen">

        <Navbar />

        <div className="p-8">

          {/* Hero */}

          <div className="bg-gradient-to-r from-blue-700 to-indigo-700 rounded-2xl shadow-xl text-white p-8 mb-8">

            <div className="flex justify-between items-center">

              <div>

                <h1 className="text-4xl font-bold">
                  📊 AI Analysis Dashboard
                </h1>

                <p className="mt-3 text-blue-100 text-lg">
                  AI-generated insights from your uploaded industrial documents.
                </p>

              </div>

              <div className="flex gap-4">

                <a
                  href="http://127.0.0.1:5000/report"
                  className="bg-white text-blue-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100"
                >
                  📄 Download Report
                </a>

                <button
                  onClick={() => navigate("/copilot")}
                  className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-xl font-semibold"
                >
                  🤖 Ask AI
                </button>

              </div>

            </div>

          </div>

          {/* Document Information */}

          <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">

            <h2 className="text-2xl font-bold mb-6">

              📄 Document Information

            </h2>

            <div className="grid grid-cols-3 gap-6">

              <div className="bg-slate-50 rounded-xl p-5">

                <p className="text-gray-500">
                  Filename
                </p>

                <h3 className="font-bold mt-3 break-all">
                  {analysis.filename}
                </h3>

              </div>

              <div className="bg-slate-50 rounded-xl p-5">

                <p className="text-gray-500">
                  Characters
                </p>

                <h3 className="font-bold mt-3">
                  {analysis.characters}
                </h3>

              </div>

              <div className="bg-slate-50 rounded-xl p-5">

                <p className="text-gray-500">
                  Status
                </p>

                <h3 className="font-bold text-green-600 mt-3">
                  ✅ Processed Successfully
                </h3>

              </div>

            </div>

          </div>

          <div className="grid grid-cols-2 gap-6">

            {/* Summary */}

            <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6">

              <h2 className="text-2xl font-bold mb-5">

                📄 Executive Summary

              </h2>

              <p className="text-gray-700 leading-8 text-justify whitespace-pre-wrap">

                {analysis.summary}

              </p>

            </div>

            {/* Knowledge Graph */}

            <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6">

              <h2 className="text-2xl font-bold mb-5">

                🧠 Knowledge Graph

              </h2>

              <h3 className="font-semibold mb-3">

                Equipment

              </h3>

              <div className="flex flex-wrap gap-2 mb-6">

                {analysis.knowledge_graph?.equipment?.length > 0 ? (

                  analysis.knowledge_graph.equipment.map((item, index) => (

                    <span
                      key={index}
                      className="bg-blue-100 text-blue-700 px-3 py-2 rounded-full text-sm font-medium"
                    >
                      {item}
                    </span>

                  ))

                ) : (

                  <span className="text-gray-500">
                    No equipment detected.
                  </span>

                )}

              </div>

              <h3 className="font-semibold mb-3">

                Maintenance Keywords

              </h3>

              <div className="flex flex-wrap gap-2">
                {analysis.knowledge_graph?.maintenance?.length > 0 ? (

                  analysis.knowledge_graph.maintenance.map((item, index) => (

                    <span
                      key={index}
                      className="bg-green-100 text-green-700 px-3 py-2 rounded-full text-sm font-medium"
                    >
                      {item}
                    </span>

                  ))

                ) : (

                  <span className="text-gray-500">
                    No maintenance keywords found.
                  </span>

                )}

              </div>

            </div>

            {/* Maintenance Intelligence */}

            <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6">

              <h2 className="text-2xl font-bold mb-5">

                🛠 Maintenance Intelligence

              </h2>

              {analysis.maintenance?.length > 0 ? (

                analysis.maintenance.map((item, index) => (

                  <div
                    key={index}
                    className="border border-gray-200 rounded-xl p-5 bg-slate-50 mb-5"
                  >

                    <div className="flex justify-between items-center mb-4">

                      <h3 className="font-bold text-lg">

                        {item.issue}

                      </h3>

                      <span
                        className={`px-4 py-1 rounded-full text-white text-sm font-semibold ${
                          item.priority === "High"
                            ? "bg-red-600"
                            : item.priority === "Medium"
                            ? "bg-yellow-500"
                            : "bg-green-600"
                        }`}
                      >
                        {item.priority}
                      </span>

                    </div>

                    <p className="text-gray-600">

                      <strong>Recommendation:</strong>

                    </p>

                    <p className="mt-2 text-gray-700 leading-7">

                      {item.recommendation}

                    </p>

                  </div>

                ))

              ) : (

                <div className="text-center py-10">

                  <div className="text-5xl mb-3">
                    ✅
                  </div>

                  <p className="text-gray-500">

                    No maintenance recommendations available.

                  </p>

                </div>

              )}

            </div>

            {/* Compliance */}

            <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6">

              <h2 className="text-2xl font-bold mb-5">

                📋 Compliance Intelligence

              </h2>

              {analysis.compliance?.length > 0 ? (

                analysis.compliance.map((item, index) => (

                  <div
                    key={index}
                    className="flex justify-between items-center border rounded-xl p-4 bg-slate-50 mb-4"
                  >

                    <div>

                      <h3 className="font-semibold">

                        {item.rule}

                      </h3>

                    </div>

                    <span
                      className={`px-4 py-1 rounded-full text-white font-semibold ${
                        item.status === "Found"
                          ? "bg-green-600"
                          : "bg-red-600"
                      }`}
                    >
                      {item.status}
                    </span>

                  </div>

                ))

              ) : (

                <div className="text-center py-10">

                  <div className="text-5xl mb-3">

                    📋

                  </div>

                  <p className="text-gray-500">

                    No compliance report available.

                  </p>

                </div>

              )}

            </div>

          </div>

          {/* Footer */}

          <div className="mt-10 text-center text-gray-500">

            <p className="font-semibold text-lg">

              🏭 IndusMind AI

            </p>

            <p className="mt-2">

              AI Powered Industrial Knowledge Intelligence Platform

            </p>

            <p className="text-sm mt-1">

              Version 1.0 • Developed by Harsha Vardini

            </p>

          </div>

        </div>

      </div>

    </div>

  );
}

export default Analysis;