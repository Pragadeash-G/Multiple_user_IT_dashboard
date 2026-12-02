export default function Report_user() {

  return (

    <div className="space-y-8">

      {/* ================= HEADER ================= */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

        <div>

          <h1 className="text-4xl font-bold">
            Reports & Analytics 📊
          </h1>

          <p className="text-slate-400 mt-2">
            Monitor performance, attendance, tasks, and productivity reports.
          </p>

        </div>

        <button className="px-6 py-3 rounded-2xl bg-cyan-500 hover:bg-cyan-600 transition duration-300 shadow-lg">
          Download Report
        </button>

      </div>

      {/* ================= REPORT STATS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        {/* Performance */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

          <p className="text-slate-400 mb-2">
            Performance Score
          </p>

          <h2 className="text-5xl font-bold text-cyan-400">
            92%
          </h2>

          <p className="text-green-400 mt-3">
            Excellent Growth
          </p>

        </div>

        {/* Attendance */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

          <p className="text-slate-400 mb-2">
            Attendance
          </p>

          <h2 className="text-5xl font-bold text-green-400">
            96%
          </h2>

          <p className="text-slate-300 mt-3">
            Monthly Attendance
          </p>

        </div>

        {/* Tasks */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

          <p className="text-slate-400 mb-2">
            Tasks Completed
          </p>

          <h2 className="text-5xl font-bold text-yellow-400">
            18
          </h2>

          <p className="text-slate-300 mt-3">
            Successfully Delivered
          </p>

        </div>

        {/* Rating */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

          <p className="text-slate-400 mb-2">
            Employee Rating
          </p>

          <h2 className="text-5xl font-bold text-purple-400">
            A+
          </h2>

          <p className="text-slate-300 mt-3">
            Top Performer
          </p>

        </div>

      </div>

      {/* ================= MAIN GRID ================= */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* ================= PERFORMANCE ANALYTICS ================= */}
        <div className="xl:col-span-2 bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">

          <div className="flex items-center justify-between mb-8">

            <h2 className="text-3xl font-bold">
              Performance Analytics
            </h2>

            <span className="px-5 py-2 rounded-full bg-cyan-500/20 text-cyan-300">
              Last 30 Days
            </span>

          </div>

          <div className="space-y-8">

            {/* Productivity */}
            <div>

              <div className="flex justify-between mb-3">

                <span className="text-lg">
                  Productivity
                </span>

                <span className="text-cyan-400">
                  92%
                </span>

              </div>

              <div className="w-full bg-slate-700 rounded-full h-5">

                <div className="bg-cyan-400 h-5 rounded-full w-[92%]"></div>

              </div>

            </div>

            {/* Task Completion */}
            <div>

              <div className="flex justify-between mb-3">

                <span className="text-lg">
                  Task Completion
                </span>

                <span className="text-green-400">
                  88%
                </span>

              </div>

              <div className="w-full bg-slate-700 rounded-full h-5">

                <div className="bg-green-400 h-5 rounded-full w-[88%]"></div>

              </div>

            </div>

            {/* Team Collaboration */}
            <div>

              <div className="flex justify-between mb-3">

                <span className="text-lg">
                  Team Collaboration
                </span>

                <span className="text-yellow-400">
                  95%
                </span>

              </div>

              <div className="w-full bg-slate-700 rounded-full h-5">

                <div className="bg-yellow-400 h-5 rounded-full w-[95%]"></div>

              </div>

            </div>

            {/* Attendance */}
            <div>

              <div className="flex justify-between mb-3">

                <span className="text-lg">
                  Attendance Consistency
                </span>

                <span className="text-purple-400">
                  96%
                </span>

              </div>

              <div className="w-full bg-slate-700 rounded-full h-5">

                <div className="bg-purple-400 h-5 rounded-full w-[96%]"></div>

              </div>

            </div>

          </div>

        </div>

        {/* ================= RIGHT SIDE ================= */}
        <div className="space-y-6">

          {/* Achievement */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

            <h2 className="text-2xl font-bold mb-6">
              Achievements 🏆
            </h2>

            <div className="space-y-4">

              <div className="p-4 rounded-2xl bg-cyan-500/10 border border-cyan-500/20">
                Employee of the Month
              </div>

              <div className="p-4 rounded-2xl bg-green-500/10 border border-green-500/20">
                100% Project Delivery
              </div>

              <div className="p-4 rounded-2xl bg-purple-500/10 border border-purple-500/20">
                Best Team Collaboration
              </div>

            </div>

          </div>

          {/* Quick Report */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

            <h2 className="text-2xl font-bold mb-6">
              Report Summary
            </h2>

            <div className="space-y-5">

              <div className="flex justify-between">

                <span className="text-slate-400">
                  Completed Projects
                </span>

                <span className="font-bold">
                  24
                </span>

              </div>

              <div className="flex justify-between">

                <span className="text-slate-400">
                  Working Hours
                </span>

                <span className="font-bold">
                  168h
                </span>

              </div>

              <div className="flex justify-between">

                <span className="text-slate-400">
                  Team Meetings
                </span>

                <span className="font-bold">
                  14
                </span>

              </div>

              <div className="flex justify-between">

                <span className="text-slate-400">
                  Pending Tasks
                </span>

                <span className="font-bold text-yellow-400">
                  4
                </span>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* ================= ACTIVITY TIMELINE ================= */}
      <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">

        <h2 className="text-3xl font-bold mb-8">
          Activity Timeline
        </h2>

        <div className="space-y-6">

          {/* Activity */}
          <div className="border-l-4 border-cyan-500 pl-6">

            <h3 className="text-xl font-semibold">
              Dashboard Project Completed
            </h3>

            <p className="text-cyan-400 mt-1">
              Today • 10:30 AM
            </p>

            <p className="text-slate-400 mt-3">
              Successfully completed enterprise dashboard UI implementation.
            </p>

          </div>

          {/* Activity */}
          <div className="border-l-4 border-green-500 pl-6">

            <h3 className="text-xl font-semibold">
              Attendance Approved
            </h3>

            <p className="text-green-400 mt-1">
              Yesterday • 6:00 PM
            </p>

            <p className="text-slate-400 mt-3">
              Monthly attendance report approved by admin department.
            </p>

          </div>

          {/* Activity */}
          <div className="border-l-4 border-purple-500 pl-6">

            <h3 className="text-xl font-semibold">
              New Skill Certification
            </h3>

            <p className="text-purple-400 mt-1">
              Last Week
            </p>

            <p className="text-slate-400 mt-3">
              Completed advanced React and Django certification training.
            </p>

          </div>

        </div>

      </div>

    </div>

  );
}