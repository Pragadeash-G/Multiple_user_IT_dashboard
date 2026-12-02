export default function Project_monitoring() {

  return (

    <div className="space-y-8">

      {/* ================= HERO SECTION ================= */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-orange-700 via-red-700 to-pink-800 p-10 shadow-2xl">

        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">

          <div>

            <p className="uppercase tracking-[4px] text-orange-200 text-sm">
              Enterprise Project Operations
            </p>

            <h1 className="text-5xl font-bold mt-4 leading-tight">
              Project Monitoring
              <br />
              & Workflow Tracking 🚀
            </h1>

            <p className="text-slate-200 mt-6 max-w-3xl text-lg leading-relaxed">
              Monitor enterprise project execution, team collaboration,
              sprint performance, deadlines, delivery timelines,
              and operational efficiency across all departments.
            </p>

          </div>

          {/* Project Overview */}
          <div className="grid grid-cols-2 gap-4">

            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/10">

              <p className="text-slate-300 text-sm">
                Active Projects
              </p>

              <h2 className="text-3xl font-bold mt-3">
                32
              </h2>

            </div>

            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/10">

              <p className="text-slate-300 text-sm">
                Team Members
              </p>

              <h2 className="text-3xl font-bold mt-3">
                148
              </h2>

            </div>

            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/10">

              <p className="text-slate-300 text-sm">
                Completed
              </p>

              <h2 className="text-3xl font-bold mt-3 text-green-300">
                24
              </h2>

            </div>

            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/10">

              <p className="text-slate-300 text-sm">
                Delayed
              </p>

              <h2 className="text-3xl font-bold mt-3 text-red-300">
                3
              </h2>

            </div>

          </div>

        </div>

      </div>

      {/* ================= PROJECT ANALYTICS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        {/* Completion */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-105 transition">

          <div className="flex items-center justify-between">

            <p className="text-slate-400">
              Completion Rate
            </p>

            <span className="text-green-400">
              Improved
            </span>

          </div>

          <h2 className="text-5xl font-bold mt-5 text-orange-400">
            89%
          </h2>

          <p className="text-slate-400 mt-4">
            Successful project delivery performance.
          </p>

        </div>

        {/* Sprint */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-105 transition">

          <div className="flex items-center justify-between">

            <p className="text-slate-400">
              Sprint Efficiency
            </p>

            <span className="text-green-400">
              Stable
            </span>

          </div>

          <h2 className="text-5xl font-bold mt-5 text-cyan-400">
            92%
          </h2>

          <p className="text-slate-400 mt-4">
            Team sprint execution and workflow speed.
          </p>

        </div>

        {/* Resource */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-105 transition">

          <div className="flex items-center justify-between">

            <p className="text-slate-400">
              Resource Usage
            </p>

            <span className="text-yellow-400">
              Optimized
            </span>

          </div>

          <h2 className="text-5xl font-bold mt-5 text-yellow-400">
            81%
          </h2>

          <p className="text-slate-400 mt-4">
            Enterprise infrastructure utilization rate.
          </p>

        </div>

        {/* Risk */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-105 transition">

          <div className="flex items-center justify-between">

            <p className="text-slate-400">
              Risk Monitoring
            </p>

            <span className="text-green-400">
              Controlled
            </span>

          </div>

          <h2 className="text-5xl font-bold mt-5 text-purple-400">
            Low
          </h2>

          <p className="text-slate-400 mt-4">
            Operational project risk management status.
          </p>

        </div>

      </div>

      {/* ================= MAIN GRID ================= */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* ================= PROJECTS ================= */}
        <div className="xl:col-span-2 bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 mb-8">

            <div>

              <h2 className="text-3xl font-bold">
                Active Enterprise Projects
              </h2>

              <p className="text-slate-400 mt-2">
                Track project execution, delivery, and collaboration.
              </p>

            </div>

            <button className="px-6 py-3 rounded-2xl bg-orange-500 hover:bg-orange-600 transition">
              + New Project
            </button>

          </div>

          <div className="space-y-6">

            {/* Project */}
            <div className="p-6 rounded-3xl bg-slate-900/60 border border-white/10">

              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

                <div>

                  <div className="flex gap-3 flex-wrap mb-4">

                    <span className="px-3 py-1 rounded-full bg-orange-500/10 text-orange-300 text-sm">
                      Enterprise AI
                    </span>

                    <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-300 text-sm">
                      Active
                    </span>

                  </div>

                  <h3 className="text-3xl font-semibold">
                    AI Workforce Automation Platform
                  </h3>

                  <p className="text-slate-400 mt-3 leading-relaxed">
                    Enterprise automation platform for workforce analytics,
                    attendance intelligence, project management,
                    and AI-driven employee productivity systems.
                  </p>

                </div>

                <div className="text-right">

                  <p className="text-slate-400">
                    Deadline
                  </p>

                  <h3 className="text-xl font-bold mt-2">
                    28 June 2026
                  </h3>

                </div>

              </div>

              {/* Progress */}
              <div className="mt-8">

                <div className="flex justify-between mb-3">

                  <span>
                    Project Progress
                  </span>

                  <span>
                    78%
                  </span>

                </div>

                <div className="w-full bg-slate-700 rounded-full h-5">

                  <div className="bg-orange-400 h-5 rounded-full w-[78%]"></div>

                </div>

              </div>

            </div>

            {/* Project */}
            <div className="p-6 rounded-3xl bg-slate-900/60 border border-white/10">

              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

                <div>

                  <div className="flex gap-3 flex-wrap mb-4">

                    <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 text-sm">
                      Cloud Infrastructure
                    </span>

                    <span className="px-3 py-1 rounded-full bg-yellow-500/10 text-yellow-300 text-sm">
                      Review Phase
                    </span>

                  </div>

                  <h3 className="text-3xl font-semibold">
                    Enterprise Cloud Migration
                  </h3>

                  <p className="text-slate-400 mt-3 leading-relaxed">
                    Migration of enterprise systems into secure cloud
                    infrastructure with high availability and monitoring.
                  </p>

                </div>

                <div className="text-right">

                  <p className="text-slate-400">
                    Deadline
                  </p>

                  <h3 className="text-xl font-bold mt-2">
                    12 July 2026
                  </h3>

                </div>

              </div>

              <div className="mt-8">

                <div className="flex justify-between mb-3">

                  <span>
                    Project Progress
                  </span>

                  <span>
                    62%
                  </span>

                </div>

                <div className="w-full bg-slate-700 rounded-full h-5">

                  <div className="bg-cyan-400 h-5 rounded-full w-[62%]"></div>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* ================= RIGHT SIDE ================= */}
        <div className="space-y-6">

          {/* Team Collaboration */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

            <h2 className="text-2xl font-bold mb-6">
              Team Collaboration
            </h2>

            <div className="space-y-5">

              <div>

                <div className="flex justify-between mb-2">

                  <span>
                    Development Team
                  </span>

                  <span>
                    95%
                  </span>

                </div>

                <div className="w-full bg-slate-700 h-3 rounded-full">

                  <div className="bg-orange-400 h-3 rounded-full w-[95%]"></div>

                </div>

              </div>

              <div>

                <div className="flex justify-between mb-2">

                  <span>
                    Security Team
                  </span>

                  <span>
                    84%
                  </span>

                </div>

                <div className="w-full bg-slate-700 h-3 rounded-full">

                  <div className="bg-cyan-400 h-3 rounded-full w-[84%]"></div>

                </div>

              </div>

              <div>

                <div className="flex justify-between mb-2">

                  <span>
                    AI Department
                  </span>

                  <span>
                    91%
                  </span>

                </div>

                <div className="w-full bg-slate-700 h-3 rounded-full">

                  <div className="bg-purple-400 h-3 rounded-full w-[91%]"></div>

                </div>

              </div>

            </div>

          </div>

          {/* Executive Alerts */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

            <h2 className="text-2xl font-bold mb-6">
              Project Alerts
            </h2>

            <div className="space-y-4">

              <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20">
                Cloud migration requires security audit approval.
              </div>

              <div className="p-4 rounded-2xl bg-green-500/10 border border-green-500/20">
                AI automation project ahead of delivery schedule.
              </div>

              <div className="p-4 rounded-2xl bg-yellow-500/10 border border-yellow-500/20">
                Additional development resources recommended.
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  );
}