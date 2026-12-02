import { Outlet, useNavigate, useLocation } from "react-router-dom";

export default function Management_layout() {

  const navigate = useNavigate();

  const location = useLocation();

  return (

    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white flex overflow-hidden">

      {/* ================= SIDEBAR ================= */}
      <aside className="hidden lg:flex w-80 flex-col justify-between bg-white/5 border-r border-white/10 backdrop-blur-2xl p-6 sticky top-0 h-screen">

        <div>

          {/* ================= LOGO ================= */}
          <div className="mb-10">

            <div className="flex items-center gap-4">

              <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center text-2xl font-bold shadow-lg">
                M
              </div>

              <div>

                <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  Management
                </h1>

                <p className="text-slate-400 text-sm mt-1">
                  Enterprise Control Center
                </p>

              </div>

            </div>

          </div>

          {/* ================= ENTERPRISE STATUS ================= */}
          <div className="mb-8 p-5 rounded-3xl bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20">

            <p className="text-slate-300 text-sm">
              Enterprise Status
            </p>

            <div className="flex items-center justify-between mt-4">

              <h2 className="text-2xl font-bold">
                Operational
              </h2>

              <span className="w-4 h-4 rounded-full bg-green-400 animate-pulse"></span>

            </div>

            <p className="text-slate-400 mt-3 text-sm leading-relaxed">
              All enterprise systems are active and secured.
            </p>

          </div>

          {/* ================= NAVIGATION ================= */}
          <nav className="space-y-3">

            {/* Dashboard */}
            <button
              onClick={() => navigate("/management_dashboard")}
              className={`w-full text-left px-5 py-4 rounded-2xl transition duration-300 font-medium border
              ${location.pathname === "/management_dashboard"
                  ? "bg-gradient-to-r from-cyan-500 to-blue-600 border-cyan-400 shadow-lg"
                  : "bg-white/5 border-white/5 hover:bg-white/10"
                }`}
            >
              Dashboard
            </button>

            {/* Employee */}
            <button
              onClick={() =>
                navigate("/management_dashboard/employee_management")
              }
              className={`w-full text-left px-5 py-4 rounded-2xl transition duration-300 font-medium border
              ${location.pathname ===
                  "/management_dashboard/employee_management"
                  ? "bg-gradient-to-r from-cyan-500 to-blue-600 border-cyan-400 shadow-lg"
                  : "bg-white/5 border-white/5 hover:bg-white/10"
                }`}
            >
              Employee Management
            </button>

            {/* Admin */}
            <button
              onClick={() =>
                navigate("/management_dashboard/admin_management")
              }
              className={`w-full text-left px-5 py-4 rounded-2xl transition duration-300 font-medium border
              ${location.pathname ===
                  "/management_dashboard/admin_management"
                  ? "bg-gradient-to-r from-cyan-500 to-blue-600 border-cyan-400 shadow-lg"
                  : "bg-white/5 border-white/5 hover:bg-white/10"
                }`}
            >
              Admin Management
            </button>

            {/* Company */}
            <button
              onClick={() =>
                navigate("/management_dashboard/company_analysis")
              }
              className={`w-full text-left px-5 py-4 rounded-2xl transition duration-300 font-medium border
              ${location.pathname ===
                  "/management_dashboard/company_analysis"
                  ? "bg-gradient-to-r from-cyan-500 to-blue-600 border-cyan-400 shadow-lg"
                  : "bg-white/5 border-white/5 hover:bg-white/10"
                }`}
            >
              Company Analysis
            </button>

            {/* Project */}
            <button
              onClick={() =>
                navigate("/management_dashboard/project_monitoring")
              }
              className={`w-full text-left px-5 py-4 rounded-2xl transition duration-300 font-medium border
              ${location.pathname ===
                  "/management_dashboard/project_monitoring"
                  ? "bg-gradient-to-r from-cyan-500 to-blue-600 border-cyan-400 shadow-lg"
                  : "bg-white/5 border-white/5 hover:bg-white/10"
                }`}
            >
              Project Monitoring
            </button>

            {/* Security */}
            <button
              onClick={() =>
                navigate("/management_dashboard/security_control")
              }
              className={`w-full text-left px-5 py-4 rounded-2xl transition duration-300 font-medium border
              ${location.pathname ===
                  "/management_dashboard/security_control"
                  ? "bg-gradient-to-r from-cyan-500 to-blue-600 border-cyan-400 shadow-lg"
                  : "bg-white/5 border-white/5 hover:bg-white/10"
                }`}
            >
              Security Control
            </button>

            {/* Reports */}
            <button
              onClick={() =>
                navigate("/management_dashboard/report_management")
              }
              className={`w-full text-left px-5 py-4 rounded-2xl transition duration-300 font-medium border
              ${location.pathname ===
                  "/management_dashboard/report_management"
                  ? "bg-gradient-to-r from-cyan-500 to-blue-600 border-cyan-400 shadow-lg"
                  : "bg-white/5 border-white/5 hover:bg-white/10"
                }`}
            >
              Reports
            </button>

            {/* Profile */}
            <button
              onClick={() =>
                navigate("/management_dashboard/profile_management")
              }
              className={`w-full text-left px-5 py-4 rounded-2xl transition duration-300 font-medium border
              ${location.pathname ===
                  "/management_dashboard/profile_management"
                  ? "bg-gradient-to-r from-cyan-500 to-blue-600 border-cyan-400 shadow-lg"
                  : "bg-white/5 border-white/5 hover:bg-white/10"
                }`}
            >
              My Profile
            </button>

          </nav>

        </div>

        {/* ================= LOGOUT ================= */}
        <div className="space-y-5">

          <div className="p-5 rounded-3xl bg-white/5 border border-white/10">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-slate-400 text-sm">
                  Security Status
                </p>

                <h2 className="text-xl font-bold mt-2 text-green-400">
                  Protected
                </h2>

              </div>

              <div className="w-12 h-12 rounded-2xl bg-green-500/20 flex items-center justify-center text-green-400">
                ✓
              </div>

            </div>

          </div>

          <button
            onClick={() => navigate("/login")}
            className="w-full py-4 rounded-2xl bg-red-500/20 border border-red-500/20 hover:bg-red-500/30 transition duration-300 font-semibold"
          >
            Logout
          </button>

        </div>

      </aside>

      {/* ================= MAIN CONTENT ================= */}
      <main className="flex-1 overflow-y-auto p-6 lg:p-8">

        {/* ================= TOP BAR ================= */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 mb-8">

          <div className="w-full lg:w-[420px]">

            <input
              type="text"
              placeholder="Search analytics, employees, projects..."
              className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 outline-none focus:border-cyan-500 transition"
            />

          </div>

          <div className="flex items-center gap-5">

            <button className="relative w-14 h-14 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition">

              🔔

              <span className="absolute top-2 right-2 w-3 h-3 rounded-full bg-red-500"></span>

            </button>

            <div className="flex items-center gap-4 bg-white/5 border border-white/10 px-5 py-3 rounded-2xl">

              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center font-bold text-lg">
                M
              </div>

              <div>

                <h3 className="font-semibold">
                  Management Admin
                </h3>

                <p className="text-slate-400 text-sm">
                  Executive Access
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* ================= PAGE CONTENT ================= */}
        <Outlet />

      </main>

    </div>

  );
}