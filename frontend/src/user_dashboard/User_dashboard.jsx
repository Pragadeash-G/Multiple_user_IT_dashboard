export default function User_dashboard() {

  return (

    <div className="space-y-8">

      {/* ================= HERO SECTION ================= */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-700 p-8 shadow-2xl">

        <div className="absolute top-0 right-0 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>

        <div className="relative z-10">

          <h1 className="text-4xl font-bold mb-3">
            Welcome Back 👋
          </h1>

          <p className="text-lg text-slate-200 max-w-2xl">
            Track your tasks, monitor attendance, explore opportunities,
            and manage your work efficiently from one smart dashboard.
          </p>

        </div>

      </div>

      {/* ================= STATISTICS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        {/* Attendance */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-105 transition duration-300">

          <p className="text-slate-400 mb-2">
            Attendance
          </p>

          <h2 className="text-4xl font-bold text-cyan-400">
            96%
          </h2>

          <p className="text-green-400 mt-3 text-sm">
            Excellent Performance
          </p>

        </div>

        {/* Tasks */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-105 transition duration-300">

          <p className="text-slate-400 mb-2">
            Active Tasks
          </p>

          <h2 className="text-4xl font-bold text-yellow-400">
            12
          </h2>

          <p className="text-slate-300 mt-3 text-sm">
            4 Pending Deadlines
          </p>

        </div>

        {/* Projects */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-105 transition duration-300">

          <p className="text-slate-400 mb-2">
            Projects
          </p>

          <h2 className="text-4xl font-bold text-purple-400">
            5
          </h2>

          <p className="text-slate-300 mt-3 text-sm">
            2 Ongoing Projects
          </p>

        </div>

        {/* Performance */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-105 transition duration-300">

          <p className="text-slate-400 mb-2">
            Performance
          </p>

          <h2 className="text-4xl font-bold text-green-400">
            A+
          </h2>

          <p className="text-slate-300 mt-3 text-sm">
            Top Employee Rating
          </p>

        </div>

      </div>

      {/* ================= MAIN CONTENT ================= */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* ================= TASK SECTION ================= */}
        <div className="xl:col-span-2 bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

          <div className="flex items-center justify-between mb-6">

            <h2 className="text-2xl font-bold">
              Current Tasks
            </h2>

            <button className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-600 transition">
              View All
            </button>

          </div>

          <div className="space-y-5">

            {/* Task 1 */}
            <div className="p-5 rounded-2xl bg-slate-900/60 border border-white/10">

              <div className="flex items-center justify-between">

                <div>

                  <h3 className="text-xl font-semibold">
                    Frontend Dashboard UI
                  </h3>

                  <p className="text-slate-400 mt-1">
                    Design responsive employee dashboard interface
                  </p>

                </div>

                <span className="px-4 py-2 rounded-full bg-yellow-500/20 text-yellow-300 text-sm">
                  In Progress
                </span>

              </div>

              <div className="mt-4">

                <div className="w-full bg-slate-700 rounded-full h-3">

                  <div className="bg-cyan-400 h-3 rounded-full w-[70%]"></div>

                </div>

                <p className="text-right text-sm text-slate-400 mt-2">
                  70% Completed
                </p>

              </div>

            </div>

            {/* Task 2 */}
            <div className="p-5 rounded-2xl bg-slate-900/60 border border-white/10">

              <div className="flex items-center justify-between">

                <div>

                  <h3 className="text-xl font-semibold">
                    Backend API Integration
                  </h3>

                  <p className="text-slate-400 mt-1">
                    Connect React frontend with Django backend
                  </p>

                </div>

                <span className="px-4 py-2 rounded-full bg-green-500/20 text-green-300 text-sm">
                  Completed
                </span>

              </div>

            </div>

          </div>

        </div>

        {/* ================= RIGHT SIDEBAR ================= */}
        <div className="space-y-6">

          {/* Notifications */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

            <h2 className="text-2xl font-bold mb-5">
              Notifications
            </h2>

            <div className="space-y-4">

              <div className="p-4 rounded-2xl bg-cyan-500/10 border border-cyan-500/20">
                Team Meeting at 3:00 PM
              </div>

              <div className="p-4 rounded-2xl bg-purple-500/10 border border-purple-500/20">
                New Project Assigned
              </div>

              <div className="p-4 rounded-2xl bg-green-500/10 border border-green-500/20">
                Attendance Approved
              </div>

            </div>

          </div>

          {/* Quick Actions */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

            <h2 className="text-2xl font-bold mb-5">
              Quick Actions
            </h2>

            <div className="space-y-4">

              <button className="w-full py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:scale-105 transition duration-300">
                Apply Leave
              </button>

              <button className="w-full py-3 rounded-2xl bg-gradient-to-r from-purple-500 to-indigo-600 hover:scale-105 transition duration-300">
                Upload Report
              </button>

              <button className="w-full py-3 rounded-2xl bg-gradient-to-r from-pink-500 to-red-500 hover:scale-105 transition duration-300">
                View Salary
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>

  );
}