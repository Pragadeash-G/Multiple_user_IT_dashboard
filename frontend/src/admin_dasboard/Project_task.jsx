export default function Project_task() {

  return (

    <>

      {/* ================= HEADER ================= */}
      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6 mb-8">

        <div>

          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent">
            Project Task Management
          </h1>

          <p className="text-slate-400 mt-3 text-base">
            Monitor projects, assign tasks, track deadlines, and manage team productivity.
          </p>

        </div>

        {/* Actions */}
        <div className="flex items-center gap-4 flex-wrap">

          <input
            type="text"
            placeholder="Search project or task..."
            className="px-5 py-3 w-full md:w-80 rounded-2xl bg-white/10 border border-white/10 outline-none focus:ring-2 focus:ring-cyan-400"
          />

          <button className="px-6 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:scale-[1.03] transition duration-300 shadow-lg shadow-cyan-500/20">
            + Create Task
          </button>

        </div>

      </div>

      {/* ================= TOP ANALYTICS ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">

        {/* Active Projects */}
        <div className="relative overflow-hidden bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-lg hover:scale-[1.02] transition duration-300">

          <div className="absolute -top-6 -right-6 w-28 h-28 bg-cyan-500/20 rounded-full blur-2xl"></div>

          <p className="text-slate-400 text-sm">
            Active Projects
          </p>

          <h1 className="text-5xl font-bold mt-4">
            24
          </h1>

          <p className="text-cyan-400 mt-3 text-sm">
            8 New This Month
          </p>

        </div>

        {/* Pending Tasks */}
        <div className="relative overflow-hidden bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-lg hover:scale-[1.02] transition duration-300">

          <div className="absolute -bottom-6 -left-6 w-28 h-28 bg-yellow-500/20 rounded-full blur-2xl"></div>

          <p className="text-slate-400 text-sm">
            Pending Tasks
          </p>

          <h1 className="text-5xl font-bold mt-4">
            38
          </h1>

          <p className="text-yellow-400 mt-3 text-sm">
            Requires Attention
          </p>

        </div>

        {/* Completed */}
        <div className="relative overflow-hidden bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-lg hover:scale-[1.02] transition duration-300">

          <div className="absolute -top-5 -left-5 w-28 h-28 bg-green-500/20 rounded-full blur-2xl"></div>

          <p className="text-slate-400 text-sm">
            Completed Tasks
          </p>

          <h1 className="text-5xl font-bold mt-4">
            142
          </h1>

          <p className="text-green-400 mt-3 text-sm">
            Productivity Increased
          </p>

        </div>

        {/* Efficiency */}
        <div className="relative overflow-hidden bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-lg hover:scale-[1.02] transition duration-300">

          <div className="absolute -bottom-5 -right-5 w-28 h-28 bg-purple-500/20 rounded-full blur-2xl"></div>

          <p className="text-slate-400 text-sm">
            Team Efficiency
          </p>

          <h1 className="text-5xl font-bold mt-4">
            94%
          </h1>

          <p className="text-purple-400 mt-3 text-sm">
            Excellent Performance
          </p>

        </div>

      </div>

      {/* ================= PROJECT BOARD ================= */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">

        {/* TO DO */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-5 shadow-lg">

          <div className="flex items-center justify-between mb-6">

            <h2 className="text-2xl font-bold text-cyan-400">
              To Do
            </h2>

            <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-400 text-sm">
              12 Tasks
            </span>

          </div>

          <div className="space-y-5">

            <div className="bg-white/5 rounded-2xl p-5 hover:bg-white/10 transition duration-300 border border-white/5">

              <div className="flex items-start justify-between">

                <div>

                  <h3 className="font-semibold text-lg">
                    Design Authentication UI
                  </h3>

                  <p className="text-slate-400 text-sm mt-2">
                    Create modern login and signup interface.
                  </p>

                </div>

                <span className="text-xs px-3 py-1 rounded-full bg-red-500/20 text-red-400">
                  High
                </span>

              </div>

            </div>

            <div className="bg-white/5 rounded-2xl p-5 hover:bg-white/10 transition duration-300 border border-white/5">

              <div className="flex items-start justify-between">

                <div>

                  <h3 className="font-semibold text-lg">
                    API Documentation
                  </h3>

                  <p className="text-slate-400 text-sm mt-2">
                    Prepare backend API structure document.
                  </p>

                </div>

                <span className="text-xs px-3 py-1 rounded-full bg-yellow-500/20 text-yellow-400">
                  Medium
                </span>

              </div>

            </div>

          </div>

        </div>

        {/* IN PROGRESS */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-5 shadow-lg">

          <div className="flex items-center justify-between mb-6">

            <h2 className="text-2xl font-bold text-yellow-400">
              In Progress
            </h2>

            <span className="px-3 py-1 rounded-full bg-yellow-500/20 text-yellow-400 text-sm">
              08 Tasks
            </span>

          </div>

          <div className="space-y-5">

            <div className="bg-white/5 rounded-2xl p-5 hover:bg-white/10 transition duration-300 border border-white/5">

              <div className="flex items-start justify-between">

                <div>

                  <h3 className="font-semibold text-lg">
                    Admin Dashboard Development
                  </h3>

                  <p className="text-slate-400 text-sm mt-2">
                    Building analytics and management modules.
                  </p>

                </div>

                <span className="text-xs px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-400">
                  Active
                </span>

              </div>

              {/* Progress */}
              <div className="mt-5">

                <div className="flex items-center justify-between mb-2">

                  <p className="text-sm text-slate-400">
                    Progress
                  </p>

                  <p className="text-sm text-cyan-400">
                    72%
                  </p>

                </div>

                <div className="w-full bg-slate-700 rounded-full h-3">

                  <div className="bg-cyan-400 h-3 rounded-full w-[72%]"></div>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* COMPLETED */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-5 shadow-lg">

          <div className="flex items-center justify-between mb-6">

            <h2 className="text-2xl font-bold text-green-400">
              Completed
            </h2>

            <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-sm">
              16 Tasks
            </span>

          </div>

          <div className="space-y-5">

            <div className="bg-white/5 rounded-2xl p-5 border border-green-500/10 hover:bg-white/10 transition duration-300">

              <div className="flex items-start justify-between">

                <div>

                  <h3 className="font-semibold text-lg">
                    User Authentication Setup
                  </h3>

                  <p className="text-slate-400 text-sm mt-2">
                    Login routing and dashboard navigation completed.
                  </p>

                </div>

                <span className="text-xs px-3 py-1 rounded-full bg-green-500/20 text-green-400">
                  Done
                </span>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* ================= LOWER SECTION ================= */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* TEAM PRODUCTIVITY */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-lg">

          <div className="flex items-center justify-between mb-6">

            <h2 className="text-2xl font-bold">
              Team Productivity
            </h2>

            <button className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 transition duration-300">
              Analytics
            </button>

          </div>

          <div className="space-y-6">

            <div>

              <div className="flex items-center justify-between mb-2">

                <h3 className="font-semibold">
                  Frontend Team
                </h3>

                <span className="text-cyan-400">
                  88%
                </span>

              </div>

              <div className="w-full bg-slate-700 rounded-full h-3">

                <div className="bg-cyan-400 h-3 rounded-full w-[88%]"></div>

              </div>

            </div>

          </div>

        </div>

        {/* DEADLINES */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-lg">

          <div className="flex items-center justify-between mb-6">

            <h2 className="text-2xl font-bold">
              Upcoming Deadlines
            </h2>

            <button className="px-4 py-2 rounded-xl bg-red-500 hover:bg-red-400 transition duration-300">
              Urgent
            </button>

          </div>

          <div className="space-y-5">

            <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-5">

              <h3 className="font-semibold text-lg">
                HR Management Portal
              </h3>

              <p className="text-slate-400 mt-2 text-sm">
                Deadline: Tomorrow • Backend Team
              </p>

            </div>

            <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-2xl p-5">

              <h3 className="font-semibold text-lg">
                Cloud API Integration
              </h3>

              <p className="text-slate-400 mt-2 text-sm">
                Deadline: 3 Days • DevOps Team
              </p>

            </div>

          </div>

        </div>

      </div>

    </>

  );
}