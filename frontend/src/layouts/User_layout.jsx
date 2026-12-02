import { Outlet, useNavigate } from "react-router-dom";

export default function User_layout() {

  const navigate = useNavigate();

  return (

    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white flex overflow-hidden">

      {/* ================= SIDEBAR ================= */}
      <aside className="hidden md:flex w-72 flex-col justify-between bg-white/5 backdrop-blur-xl border-r border-white/10 p-6 sticky top-0 h-screen">

        <div>

          {/* ================= LOGO ================= */}
          <div className="mb-10">

            <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent">
              User Portal
            </h1>

            <p className="text-slate-400 mt-2 text-sm">
              Employee Management System
            </p>

          </div>

          {/* ================= NAVIGATION ================= */}
          <nav className="space-y-3">

            <button
              onClick={() => navigate("/user_dashboard")}
              className="w-full text-left px-5 py-3 rounded-2xl bg-cyan-500/20 border border-cyan-500/20 hover:bg-cyan-500/30 transition duration-300"
            >
              Dashboard
            </button>

            <button
              onClick={() => navigate("/user_dashboard/job_opening")}
              className="w-full text-left px-5 py-3 rounded-2xl hover:bg-white/10 transition duration-300"
            >
              Job Opening
            </button>

            <button
              onClick={() => navigate("/user_dashboard/profile_user")}
              className="w-full text-left px-5 py-3 rounded-2xl hover:bg-white/10 transition duration-300"
            >
              Profile
            </button>

            <button
              onClick={() => navigate("/user_dashboard/attendance_user")}
              className="w-full text-left px-5 py-3 rounded-2xl hover:bg-white/10 transition duration-300"
            >
              Attendance
            </button>

            <button
              onClick={() => navigate("/user_dashboard/my_task")}
              className="w-full text-left px-5 py-3 rounded-2xl hover:bg-white/10 transition duration-300"
            >
              My Task
            </button>

            <button
              onClick={() => navigate("/user_dashboard/report_user")}
              className="w-full text-left px-5 py-3 rounded-2xl hover:bg-white/10 transition duration-300"
            >
              Reports
            </button>

          </nav>

        </div>

        {/* ================= LOGOUT ================= */}
        <button
          onClick={() => navigate("/")}
          className="w-full py-3 rounded-2xl bg-red-500/20 border border-red-500/20 hover:bg-red-500/30 transition duration-300"
        >
          Logout
        </button>

      </aside>

      {/* ================= CONTENT ================= */}
      <main className="flex-1 overflow-y-auto p-6">

        <Outlet />

      </main>

    </div>
  );
}