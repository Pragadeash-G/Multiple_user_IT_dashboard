import { Outlet, useNavigate } from "react-router-dom";

export default function Admin_layout() {

  const navigate = useNavigate();

  return (

    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white flex">

      {/* ================= SIDEBAR ================= */}
      <aside className="w-72 bg-white/5 backdrop-blur-xl border-r border-white/10 p-6 hidden md:flex flex-col justify-between">

        <div>

          {/* Logo */}
          <div className="mb-10">

            <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent">
              Admin Panel
            </h1>

            <p className="text-slate-400 text-sm mt-2">
              IT Management Dashboard
            </p>

          </div>

          {/* Navigation */}
          <nav className="space-y-3">

            <button
              className="w-full text-left px-4 py-3 rounded-2xl hover:bg-white/10 transition"
              onClick={() => navigate("/dashboard")}
            >
              Dashboard
            </button>

            <button
              className="w-full text-left px-4 py-3 rounded-2xl hover:bg-white/10 transition"
              onClick={() => navigate("/team_management")}
            >
              Team Management
            </button>

            <button
              className="w-full text-left px-4 py-3 rounded-2xl hover:bg-white/10 transition"
              onClick={() => navigate("/Admin_attendance")}
            >
              Attendance
            </button>

            <button
              className="w-full text-left px-4 py-3 rounded-2xl hover:bg-white/10 transition"
              onClick={() => navigate("/Project_task")}
            >
              Project Tasks
            </button>

            <button
              className="w-full text-left px-4 py-3 rounded-2xl hover:bg-white/10 transition"
              onClick={() => navigate("/report_admin")}
            >
              Reports
            </button>

            <button
              className="w-full text-left px-4 py-3 rounded-2xl hover:bg-white/10 transition"
              onClick={() => navigate("/communication_admin")}
            >
              Communication
            </button>

          </nav>

        </div>

        {/* Logout */}
        <button className="w-full py-3 rounded-2xl bg-red-500/20 hover:bg-red-500/30 border border-red-500/20 transition"
          onClick={() => navigate("/login")}
        >
          Logout
        </button>

      </aside>

      {/* ================= MAIN CONTENT ================= */}
      <main className="flex-1 p-6 md:p-8 overflow-y-auto">

        {/* Dynamic Pages */}
        <Outlet />

      </main>

    </div>
  );
}