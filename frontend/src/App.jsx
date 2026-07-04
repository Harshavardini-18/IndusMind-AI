import { Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Upload from "./pages/Upload";
import Documents from "./pages/Documents";
import KnowledgeGraph from "./pages/KnowledgeGraph";
import Analysis from "./pages/Analysis";
import Copilot from "./pages/Copilot";
import Maintenance from "./pages/Maintenance";
import Compliance from "./pages/Compliance";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";
import Login from "./pages/Login";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/upload" element={<Upload />} />
      <Route path="/documents" element={<Documents />} />
      <Route path="/knowledge" element={<KnowledgeGraph />} />
      <Route path="/analysis" element={<Analysis />} />
      <Route path="/copilot" element={<Copilot />} />
      <Route path="/maintenance" element={<Maintenance />} />
      <Route path="/compliance" element={<Compliance />} />
      <Route path="/analytics" element={<Analytics />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  );
}

export default App;