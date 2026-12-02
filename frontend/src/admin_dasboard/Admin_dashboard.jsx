import { useNavigate } from "react-router-dom";

export default function Admin_dashboard() {

  const navigate = useNavigate();

  return (

    <>

      {/* ================= TOP NAVBAR ================= */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

        {/* Welcome */}
        <div>

          <h2 className="text-3xl font-bold">
            Welcome Back, Admin 👋
          </h2>

          <p className="text-slate-400 mt-1">
            Manage your company operations efficiently.
          </p>

        </div>

        {/* Search & Profile */}
        <div className="flex items-center gap-4">

          {/* Search */}
          <input
            type="text"
            placeholder="Search..."
            className="bg-white/10 border border-white/10 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-400 w-full md:w-72"
          />

          {/* Notification */}
          <button className="w-12 h-12 rounded-2xl bg-white/10 hover:bg-white/20 transition">
            🔔
          </button>

          {/* Profile */}
          <div
            className="w-12 h-12 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-600 flex items-center justify-center font-bold cursor-pointer"
            onClick={() => navigate("/profile_admin")}
          >
            P
          </div>

        </div>

      </div>

      {/* ================= DASHBOARD CARDS ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">

        {/* Card 1 */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 hover:scale-[1.02] transition">

          <h3 className="text-slate-400 text-sm">
            Total Employees
          </h3>

          <h1 className="text-4xl font-bold mt-3">
            120
          </h1>

          <p className="text-cyan-400 mt-2 text-sm">
            +12 this month
          </p>

        </div>

        {/* Card 2 */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 hover:scale-[1.02] transition">

          <h3 className="text-slate-400 text-sm">
            Present Today
          </h3>

          <h1 className="text-4xl font-bold mt-3">
            98
          </h1>

          <p className="text-green-400 mt-2 text-sm">
            Attendance Active
          </p>

        </div>

        {/* Card 3 */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 hover:scale-[1.02] transition">

          <h3 className="text-slate-400 text-sm">
            Running Projects
          </h3>

          <h1 className="text-4xl font-bold mt-3">
            16
          </h1>

          <p className="text-purple-400 mt-2 text-sm">
            Ongoing Tasks
          </p>

        </div>

        {/* Card 4 */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 hover:scale-[1.02] transition">

          <h3 className="text-slate-400 text-sm">
            Pending Reports
          </h3>

          <h1 className="text-4xl font-bold mt-3">
            08
          </h1>

          <p className="text-red-400 mt-2 text-sm">
            Needs Attention
          </p>

        </div>

      </div>

      {/* ================= QUICK ACTIONS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

        {/* Team */}
        <div
          onClick={() => navigate("/team_management")}
          className="cursor-pointer bg-gradient-to-br from-cyan-500/20 to-cyan-700/20 border border-cyan-500/20 rounded-3xl p-6 hover:scale-[1.02] transition duration-300"
        >

          <div className="flex items-center justify-between">

            <div>

              <h2 className="text-2xl font-bold">
                Team Management
              </h2>

              <p className="text-slate-300 mt-2">
                Manage employees and departments.
              </p>

            </div>

            <div className="text-5xl">
              👥
            </div>

          </div>

        </div>

        {/* Attendance */}
        <div
          onClick={() => navigate("/Admin_attendance")}
          className="cursor-pointer bg-gradient-to-br from-green-500/20 to-emerald-700/20 border border-green-500/20 rounded-3xl p-6 hover:scale-[1.02] transition duration-300"
        >

          <div className="flex items-center justify-between">

            <div>

              <h2 className="text-2xl font-bold">
                Attendance
              </h2>

              <p className="text-slate-300 mt-2">
                Track employee attendance reports.
              </p>

            </div>

            <div className="text-5xl">
              📅
            </div>

          </div>

        </div>

        {/* Project */}
        <div
          onClick={() => navigate("/project_task")}
          className="cursor-pointer bg-gradient-to-br from-purple-500/20 to-indigo-700/20 border border-purple-500/20 rounded-3xl p-6 hover:scale-[1.02] transition duration-300"
        >

          <div className="flex items-center justify-between">

            <div>

              <h2 className="text-2xl font-bold">
                Project Tasks
              </h2>

              <p className="text-slate-300 mt-2">
                Monitor projects and deadlines.
              </p>

            </div>

            <div className="text-5xl">
              🚀
            </div>

          </div>

        </div>

      </div>

      {/* ================= LOWER SECTION ================= */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* Team Section */}
        <div className="xl:col-span-2 bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6">

          <div className="flex items-center justify-between mb-6">

            <h2 className="text-2xl font-bold">
              Team Members
            </h2>

            <button
              className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 transition"
              onClick={() => navigate("/form")}
            >
              Add Member
            </button>

          </div>

          {/* Team List */}
          <div className="space-y-4">

            <div className="flex items-center justify-between bg-white/5 rounded-2xl p-4">

              <div>

                <h3 className="font-semibold">
                  John Doe
                </h3>

                <p className="text-slate-400 text-sm">
                  Frontend Developer
                </p>

              </div>

              <span className="text-green-400 text-sm">
                Active
              </span>

            </div>

            <div className="flex items-center justify-between bg-white/5 rounded-2xl p-4">

              <div>

                <h3 className="font-semibold">
                  Sarah Wilson
                </h3>

                <p className="text-slate-400 text-sm">
                  UI/UX Designer
                </p>

              </div>

              <span className="text-green-400 text-sm">
                Active
              </span>

            </div>

            <div className="flex items-center justify-between bg-white/5 rounded-2xl p-4">

              <div>

                <h3 className="font-semibold">
                  Michael Lee
                </h3>

                <p className="text-slate-400 text-sm">
                  Backend Developer
                </p>

              </div>

              <span className="text-yellow-400 text-sm">
                Busy
              </span>

            </div>

          </div>

        </div>

        {/* Activity Section */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6">

          <div className="flex items-center justify-between mb-6">

            <h2 className="text-2xl font-bold">
              Recent Activity
            </h2>

            <button
              className="px-4 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-400 transition"
              onClick={() => navigate("/report_admin")}
            >
              Reports
            </button>

          </div>

          <div className="space-y-5">

            <div className="bg-white/5 rounded-2xl p-4">

              <p className="font-medium">
                Attendance Updated
              </p>

              <p className="text-slate-400 text-sm mt-1">
                5 minutes ago
              </p>

            </div>

            <div className="bg-white/5 rounded-2xl p-4">

              <p className="font-medium">
                New Project Added
              </p>

              <p className="text-slate-400 text-sm mt-1">
                30 minutes ago
              </p>

            </div>

            <div className="bg-white/5 rounded-2xl p-4">

              <p className="font-medium">
                Team Meeting Scheduled
              </p>

              <p className="text-slate-400 text-sm mt-1">
                1 hour ago
              </p>

            </div>

            <div className="bg-white/5 rounded-2xl p-4">

              <p className="font-medium">
                Report Submitted
              </p>

              <p className="text-slate-400 text-sm mt-1">
                Today
              </p>

            </div>

          </div>

        </div>

      </div>

    </>

  );
}