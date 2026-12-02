export default function Mytask_user() {

  return (

    <div className="space-y-8">

      {/* ================= HEADER ================= */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

        <div>

          <h1 className="text-4xl font-bold">
            My Tasks 📌
          </h1>

          <p className="text-slate-400 mt-2">
            Manage your assigned tasks, deadlines, and workflow progress.
          </p>

        </div>

      </div>

      {/* ================= SUMMARY CARDS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        {/* Total Tasks */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

          <p className="text-slate-400 mb-2">
            Total Tasks
          </p>

          <h2 className="text-5xl font-bold text-cyan-400">
            18
          </h2>

          <p className="text-slate-300 mt-3">
            Assigned This Month
          </p>

        </div>

        {/* Completed */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

          <p className="text-slate-400 mb-2">
            Completed
          </p>

          <h2 className="text-5xl font-bold text-green-400">
            12
          </h2>

          <p className="text-slate-300 mt-3">
            Successfully Finished
          </p>

        </div>

        {/* Pending */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

          <p className="text-slate-400 mb-2">
            Pending
          </p>

          <h2 className="text-5xl font-bold text-yellow-400">
            4
          </h2>

          <p className="text-slate-300 mt-3">
            Waiting Progress
          </p>

        </div>

        {/* Overdue */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

          <p className="text-slate-400 mb-2">
            Overdue
          </p>

          <h2 className="text-5xl font-bold text-red-400">
            2
          </h2>

          <p className="text-slate-300 mt-3">
            Need Immediate Action
          </p>

        </div>

      </div>

      {/* ================= TASK BOARD ================= */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* ================= TODO ================= */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

          <h2 className="text-2xl font-bold mb-6 text-cyan-400">
            To Do
          </h2>

          <div className="space-y-5">

            {/* Task */}
            <div className="p-5 rounded-2xl bg-slate-900/60 border border-white/10">

              <div className="flex items-center justify-between mb-3">

                <span className="px-3 py-1 rounded-full bg-red-500/20 text-red-300 text-sm">
                  High
                </span>

                <span className="text-slate-400 text-sm">
                  Due Tomorrow
                </span>

              </div>

              <h3 className="text-xl font-semibold">
                API Authentication
              </h3>

              <p className="text-slate-400 mt-3">
                Implement secure login authentication using Django REST API.
              </p>

              <div className="mt-5 flex justify-between items-center">

                <span className="text-cyan-400 text-sm">
                  Backend Team
                </span>

                <button className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-600 transition">
                  Start
                </button>

              </div>

            </div>

            {/* Task */}
            <div className="p-5 rounded-2xl bg-slate-900/60 border border-white/10">

              <div className="flex items-center justify-between mb-3">

                <span className="px-3 py-1 rounded-full bg-yellow-500/20 text-yellow-300 text-sm">
                  Medium
                </span>

                <span className="text-slate-400 text-sm">
                  3 Days Left
                </span>

              </div>

              <h3 className="text-xl font-semibold">
                Dashboard Optimization
              </h3>

              <p className="text-slate-400 mt-3">
                Improve dashboard performance and responsive UI.
              </p>

            </div>

          </div>

        </div>

        {/* ================= IN PROGRESS ================= */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

          <h2 className="text-2xl font-bold mb-6 text-yellow-400">
            In Progress
          </h2>

          <div className="space-y-5">

            {/* Task */}
            <div className="p-5 rounded-2xl bg-slate-900/60 border border-white/10">

              <div className="flex items-center justify-between mb-3">

                <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-300 text-sm">
                  Active
                </span>

                <span className="text-slate-400 text-sm">
                  70%
                </span>

              </div>

              <h3 className="text-xl font-semibold">
                User Dashboard UI
              </h3>

              <p className="text-slate-400 mt-3">
                Create modern dashboard pages with analytics and reports.
              </p>

              {/* Progress */}
              <div className="mt-5">

                <div className="w-full bg-slate-700 rounded-full h-3">

                  <div className="bg-cyan-400 h-3 rounded-full w-[70%]"></div>

                </div>

              </div>

            </div>

            {/* Task */}
            <div className="p-5 rounded-2xl bg-slate-900/60 border border-white/10">

              <div className="flex items-center justify-between mb-3">

                <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-sm">
                  Review
                </span>

                <span className="text-slate-400 text-sm">
                  85%
                </span>

              </div>

              <h3 className="text-xl font-semibold">
                Attendance Module
              </h3>

              <p className="text-slate-400 mt-3">
                Connect attendance system with backend database.
              </p>

              <div className="mt-5">

                <div className="w-full bg-slate-700 rounded-full h-3">

                  <div className="bg-green-400 h-3 rounded-full w-[85%]"></div>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* ================= COMPLETED ================= */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

          <h2 className="text-2xl font-bold mb-6 text-green-400">
            Completed
          </h2>

          <div className="space-y-5">

            {/* Completed Task */}
            <div className="p-5 rounded-2xl bg-slate-900/60 border border-white/10">

              <div className="flex items-center justify-between mb-3">

                <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-300 text-sm">
                  Done
                </span>

                <span className="text-slate-400 text-sm">
                  Completed
                </span>

              </div>

              <h3 className="text-xl font-semibold">
                Login System
              </h3>

              <p className="text-slate-400 mt-3">
                Role-based login authentication completed successfully.
              </p>

            </div>

            {/* Completed */}
            <div className="p-5 rounded-2xl bg-slate-900/60 border border-white/10">

              <div className="flex items-center justify-between mb-3">

                <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-300 text-sm">
                  Done
                </span>

                <span className="text-slate-400 text-sm">
                  Completed
                </span>

              </div>

              <h3 className="text-xl font-semibold">
                MySQL Integration
              </h3>

              <p className="text-slate-400 mt-3">
                Connected Django backend with MySQL database.
              </p>

            </div>

          </div>

        </div>

      </div>

      {/* ================= PRODUCTIVITY ================= */}
      <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">

        <div className="flex items-center justify-between mb-8">

          <h2 className="text-3xl font-bold">
            Productivity Overview
          </h2>

          <span className="px-5 py-2 rounded-full bg-cyan-500/20 text-cyan-300">
            This Month
          </span>

        </div>

        <div className="space-y-6">

          {/* Task Completion */}
          <div>

            <div className="flex justify-between mb-2">

              <span>
                Task Completion
              </span>

              <span>
                82%
              </span>

            </div>

            <div className="w-full bg-slate-700 rounded-full h-4">

              <div className="bg-cyan-400 h-4 rounded-full w-[82%]"></div>

            </div>

          </div>

          {/* Team Collaboration */}
          <div>

            <div className="flex justify-between mb-2">

              <span>
                Team Collaboration
              </span>

              <span>
                90%
              </span>

            </div>

            <div className="w-full bg-slate-700 rounded-full h-4">

              <div className="bg-green-400 h-4 rounded-full w-[90%]"></div>

            </div>

          </div>

          {/* Performance */}
          <div>

            <div className="flex justify-between mb-2">

              <span>
                Overall Performance
              </span>

              <span>
                88%
              </span>

            </div>

            <div className="w-full bg-slate-700 rounded-full h-4">

              <div className="bg-yellow-400 h-4 rounded-full w-[88%]"></div>

            </div>

          </div>

        </div>

      </div>

    </div>

  );
}