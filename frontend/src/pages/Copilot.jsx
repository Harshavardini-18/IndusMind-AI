import { useState } from "react";
import API from "../services/api";

function Copilot() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const context =
    "Industrial Knowledge Intelligence platform for maintenance, compliance, safety procedures, engineering documents, and industrial assets.";

  const suggestions = [
    "Summarize the uploaded document",
    "List all maintenance activities",
    "Find compliance requirements",
    "Explain safety procedures",
    "What equipment is mentioned?",
    "Generate a quick report"
  ];

  const askAI = async () => {
    if (!question.trim()) {
      alert("Please enter a question.");
      return;
    }

    setLoading(true);

    try {
      const response = await API.post("/chat", {
        question,
        context,
      });

      setAnswer(response.data.answer);
    } catch (error) {
      console.error(error);
      alert("Failed to get AI response.");
    }

    setLoading(false);
  };

  return (
    <div className="bg-slate-100 min-h-screen p-8">

      {/* Hero Section */}

      <div className="bg-gradient-to-r from-blue-700 to-indigo-700 rounded-2xl shadow-lg text-white p-8 mb-8">

        <h1 className="text-4xl font-bold">
          🤖 AI Industrial Copilot
        </h1>

        <p className="mt-3 text-blue-100 text-lg">
          Ask intelligent questions about your uploaded industrial documents.
        </p>

      </div>

      {/* Suggested Questions */}

      <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">

        <h2 className="text-xl font-bold mb-4">
          💡 Suggested Questions
        </h2>

        <div className="flex flex-wrap gap-3">

          {suggestions.map((item, index) => (

            <button
              key={index}
              onClick={() => setQuestion(item)}
              className="bg-slate-100 hover:bg-blue-100 hover:text-blue-700 transition px-4 py-2 rounded-full text-sm font-medium"
            >
              {item}
            </button>

          ))}

        </div>

      </div>

      {/* Chat Section */}

      <div className="bg-white rounded-2xl shadow-xl p-8">

        <label className="text-lg font-semibold text-slate-700">
          Ask Your Question
        </label>

        <textarea
          rows="5"
          placeholder="Example: What are the maintenance procedures mentioned in the document?"
          className="mt-4 w-full border border-gray-300 rounded-xl p-4 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />

        <button
          onClick={askAI}
          disabled={loading}
          className="mt-6 bg-blue-700 hover:bg-blue-800 text-white px-8 py-3 rounded-xl font-semibold transition disabled:bg-gray-400"
        >
          {loading ? "🧠 AI is Thinking..." : "🚀 Ask AI"}
        </button>

      </div>

      {/* AI Response */}

      {answer && (

        <div className="mt-8 bg-white rounded-2xl shadow-xl p-8">

          <div className="flex items-center gap-3 mb-6">

            <div className="w-12 h-12 rounded-full bg-blue-700 text-white flex items-center justify-center text-xl">
              🤖
            </div>

            <div>

              <h2 className="text-2xl font-bold">
                AI Response
              </h2>

              <p className="text-gray-500">
                Generated using IndusMind AI
              </p>

            </div>

          </div>

          <div className="bg-slate-100 rounded-xl p-6">

            <p className="whitespace-pre-wrap leading-8 text-slate-700">
              {answer}
            </p>

          </div>

        </div>

      )}

    </div>
  );
}

export default Copilot;