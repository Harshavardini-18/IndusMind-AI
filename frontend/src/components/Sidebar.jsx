import { NavLink } from "react-router-dom";

function Sidebar() {
  const menuClass = ({ isActive }) =>
    `flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 font-medium ${
      isActive
        ? "bg-blue-600 text-white shadow-lg"
        : "text-gray-300 hover:bg-slate-800 hover:text-white"
    }`;

  return (
    <aside
      className="
        fixed
        left-0
        top-0
        w-72
        h-screen
        bg-slate-900
        flex
        flex-col
        shadow-2xl
        overflow-y-auto
        sidebar-scroll
      "
    >
      {/* Logo */}

      <div className="px-6 py-7 border-b border-slate-800">

        <div className="flex items-center gap-4">

          <div className="text-5xl">
            🏭
          </div>

          <div>

            <h1 className="text-3xl font-bold text-white">
              IndusMind AI
            </h1>

            <p className="text-sm text-slate-400 mt-1">
              Industrial Intelligence Platform
            </p>

          </div>

        </div>

      </div>

      {/* Navigation */}

      <nav className="flex-1 px-4 py-6">

        <div className="space-y-3">

          <NavLink to="/" className={menuClass}>
            <span className="text-xl">🏠</span>
            Dashboard
          </NavLink>

          <NavLink to="/upload" className={menuClass}>
            <span className="text-xl">📤</span>
            Upload Documents
          </NavLink>

          <NavLink to="/documents" className={menuClass}>
            <span className="text-xl">📂</span>
            Document Library
          </NavLink>

          <NavLink to="/knowledge" className={menuClass}>
            <span className="text-xl">🧠</span>
            Knowledge Graph
          </NavLink>

          <NavLink to="/analysis" className={menuClass}>
            <span className="text-xl">📊</span>
            AI Analysis
          </NavLink>

          <NavLink to="/copilot" className={menuClass}>
            <span className="text-xl">🤖</span>
            AI Copilot
          </NavLink>

          <NavLink to="/maintenance" className={menuClass}>
            <span className="text-xl">🛠</span>
            Maintenance
          </NavLink>

          <NavLink to="/compliance" className={menuClass}>
            <span className="text-xl">📋</span>
            Compliance
          </NavLink>

          <NavLink to="/analytics" className={menuClass}>
            <span className="text-xl">📈</span>
            Analytics
          </NavLink>

          <NavLink to="/settings" className={menuClass}>
            <span className="text-xl">⚙️</span>
            Settings
          </NavLink>

        </div>

      </nav>

      {/* Footer */}

      <div className="border-t border-slate-800 p-5">

        <div className="flex justify-between items-center">

          <div>

            <p className="text-green-400 font-semibold">
              ● Online
            </p>

            <p className="text-xs text-slate-500">
              System Healthy
            </p>

          </div>

          <div className="text-right">

            <p className="text-white font-bold">
              v1.0
            </p>

            <p className="text-xs text-slate-500">
              2026
            </p>

          </div>

        </div>

      </div>

    </aside>
  );
}

export default Sidebar;