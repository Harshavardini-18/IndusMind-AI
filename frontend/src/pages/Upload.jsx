import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Upload() {
  const navigate = useNavigate();

  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [pdfText, setPdfText] = useState("");
  const [loading, setLoading] = useState(false);

  const uploadFile = async () => {
    if (!file) {
      alert("Please select a PDF file first.");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await API.post("/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setMessage(response.data.message);
      setPdfText(response.data.text);
    } catch (error) {
      console.error(error);
      setMessage("❌ Upload Failed!");
      setPdfText("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 bg-slate-100 min-h-screen">

      {/* Hero */}

      <div className="bg-gradient-to-r from-blue-700 to-indigo-700 rounded-2xl text-white p-8 shadow-lg mb-8">

        <h1 className="text-4xl font-bold">
          📤 Upload Industrial Documents
        </h1>

        <p className="mt-3 text-blue-100 text-lg">
          Upload manuals, SOPs, maintenance guides and industrial documents
          for AI-powered analysis.
        </p>

      </div>

      {/* Upload Card */}

      <div className="bg-white rounded-2xl shadow-xl p-8">

        <div className="border-2 border-dashed border-blue-400 rounded-2xl p-12 text-center hover:bg-blue-50 transition">

          <div className="text-7xl mb-4">
            📄
          </div>

          <h2 className="text-2xl font-bold">
            Upload PDF Document
          </h2>

          <p className="text-gray-500 mt-2">
            Choose your industrial PDF for AI analysis
          </p>

          <input
            type="file"
            accept=".pdf"
            onChange={(e) => setFile(e.target.files[0])}
            className="mt-8 block mx-auto"
          />

          {file && (
            <div className="mt-6 bg-slate-100 rounded-xl p-4">

              <h3 className="font-semibold text-lg">
                Selected File
              </h3>

              <p className="mt-2">
                📄 {file.name}
              </p>

              <p className="text-gray-500">
                {(file.size / 1024).toFixed(2)} KB
              </p>

            </div>
          )}

          <button
            onClick={uploadFile}
            disabled={loading}
            className="mt-8 bg-blue-700 hover:bg-blue-800 text-white px-8 py-3 rounded-xl font-semibold transition"
          >
            {loading ? "⏳ Processing..." : "🚀 Upload & Analyze"}
          </button>

        </div>

      </div>

      {/* Success */}

      {message && (

        <div className="mt-8 bg-green-50 border border-green-300 rounded-xl p-6 shadow">

          <h2 className="text-green-700 text-xl font-bold">
            ✅ {message}
          </h2>

          <p className="mt-2">
            Your document has been processed successfully.
          </p>

          <button
            onClick={() => navigate("/analysis")}
            className="mt-5 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg"
          >
            📊 View AI Analysis
          </button>

        </div>

      )}

      {/* Preview */}

      {pdfText && (

        <div className="mt-8 bg-white rounded-2xl shadow-xl p-8">

          <h2 className="text-2xl font-bold mb-6">
            📄 Document Preview
          </h2>

          <div className="bg-slate-100 rounded-xl p-5 max-h-[500px] overflow-y-auto">

            <pre className="whitespace-pre-wrap text-sm">
              {pdfText}
            </pre>

          </div>

        </div>

      )}

    </div>
  );
}

export default Upload;