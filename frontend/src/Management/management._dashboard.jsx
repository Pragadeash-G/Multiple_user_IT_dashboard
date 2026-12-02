import {useNavigate } from "react-router-dom";
export default function Management_dashboard() {
  const navigate = useNavigate();

  return (

    <div className="space-y-8">

      {/* ================= HERO SECTION ================= */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-700 via-cyan-700 to-blue-800 p-10 shadow-2xl">

        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">

          <div>

            <p className="uppercase tracking-[4px] text-cyan-200 text-sm">
              Enterprise Management System
            </p>

            <h1 className="text-5xl font-bold mt-4 leading-tight">
              Welcome Back,
              <br />
              Executive Team 👋
            </h1>

            <p className="text-slate-200 mt-6 max-w-3xl text-lg leading-relaxed">
              Monitor company growth, employee performance,
              project delivery, security infrastructure,
              and enterprise operations from one centralized platform.
            </p>

          </div>

          {/* Quick Overview */}
          <div className="grid grid-cols-2 gap-4">

            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/10">

              <p className="text-slate-300 text-sm">
                Revenue
              </p>

              <h2 className="text-3xl font-bold mt-3">
                ₹12.5L
              </h2>

            </div>

            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/10">

              <p className="text-slate-300 text-sm">
                Employees
              </p>

              <h2 className="text-3xl font-bold mt-3">
                248
              </h2>

            </div>

            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/10">

              <p className="text-slate-300 text-sm">
                Projects
              </p>

              <h2 className="text-3xl font-bold mt-3">
                32
              </h2>

            </div>

            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/10">

              <p className="text-slate-300 text-sm">
                Security
              </p>

              <h2 className="text-3xl font-bold mt-3 text-green-300">
                Secure
              </h2>

            </div>

          </div>

        </div>

      </div>

      {/* ================= COMPANY ANALYTICS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        {/* Growth */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-105 transition duration-300">

          <div className="flex items-center justify-between">

            <p className="text-slate-400">
              Company Growth
            </p>

            <span className="text-green-400">
              +18%
            </span>

          </div>

          <h2 className="text-5xl font-bold mt-5 text-cyan-400">
            92%
          </h2>

          <p className="text-slate-400 mt-4">
            Business growth compared to last quarter.
          </p>

        </div>

        {/* Productivity */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-105 transition duration-300">

          <div className="flex items-center justify-between">

            <p className="text-slate-400">
              Productivity
            </p>

            <span className="text-green-400">
              Excellent
            </span>

          </div>

          <h2 className="text-5xl font-bold mt-5 text-yellow-400">
            88%
          </h2>

          <p className="text-slate-400 mt-4">
            Employee productivity performance rate.
          </p>

        </div>

        {/* Project Success */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-105 transition duration-300">

          <div className="flex items-center justify-between">

            <p className="text-slate-400">
              Project Success
            </p>

            <span className="text-green-400">
              Stable
            </span>

          </div>

          <h2 className="text-5xl font-bold mt-5 text-green-400">
            95%
          </h2>

          <p className="text-slate-400 mt-4">
            Successfully delivered enterprise projects.
          </p>

        </div>

        {/* Security */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-105 transition duration-300">

          <div className="flex items-center justify-between">

            <p className="text-slate-400">
              Security Status
            </p>

            <span className="text-green-400">
              Protected
            </span>

          </div>

          <h2 className="text-5xl font-bold mt-5 text-purple-400">
            99%
          </h2>

          <p className="text-slate-400 mt-4">
            Enterprise infrastructure security level.
          </p>

        </div>

      </div>

      {/* ================= MAIN GRID ================= */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* ================= PROJECT MONITORING ================= */}
        <div className="xl:col-span-2 bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">

          <div className="flex items-center justify-between mb-8">

            <div>

              <h2 className="text-3xl font-bold">
                Active Project Monitoring
              </h2>

              <p className="text-slate-400 mt-2">
                Enterprise project tracking and delivery status.
              </p>

            </div>

            <button className="px-5 py-3 rounded-2xl bg-cyan-500 hover:bg-cyan-600 transition"
              onClick={() =>
                navigate("/management_dashboard/project_monitoring")
              }
            >
              View All
            </button>

          </div>

          <div className="space-y-6">

            {/* Project */}
            <div className="p-6 rounded-3xl bg-slate-900/60 border border-white/10">

              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

                <div>

                  <h3 className="text-2xl font-semibold">
                    AI Employee Automation System
                  </h3>

                  <p className="text-slate-400 mt-2">
                    Enterprise AI platform for employee workflow automation,
                    analytics, and smart monitoring systems.
                  </p>

                </div>

                <span className="px-5 py-2 rounded-full bg-green-500/20 text-green-300">
                  Active
                </span>

              </div>

              {/* Progress */}
              <div className="mt-6">

                <div className="flex justify-between mb-2">

                  <span>
                    Progress
                  </span>

                  <span>
                    78%
                  </span>

                </div>

                <div className="w-full bg-slate-700 h-4 rounded-full">

                  <div className="bg-cyan-400 h-4 rounded-full w-[78%]"></div>

                </div>

              </div>

            </div>

            {/* Project */}
            <div className="p-6 rounded-3xl bg-slate-900/60 border border-white/10">

              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

                <div>

                  <h3 className="text-2xl font-semibold">
                    Cloud Security Infrastructure
                  </h3>

                  <p className="text-slate-400 mt-2">
                    Company-wide cloud migration and enterprise security enhancement.
                  </p>

                </div>

                <span className="px-5 py-2 rounded-full bg-yellow-500/20 text-yellow-300">
                  Pending Review
                </span>

              </div>

              <div className="mt-6">

                <div className="flex justify-between mb-2">

                  <span>
                    Progress
                  </span>

                  <span>
                    62%
                  </span>

                </div>

                <div className="w-full bg-slate-700 h-4 rounded-full">

                  <div className="bg-yellow-400 h-4 rounded-full w-[62%]"></div>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* ================= RIGHT SIDE ================= */}
        <div className="space-y-6">

          {/* Notifications */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

            <h2 className="text-2xl font-bold mb-6">
              Executive Alerts
            </h2>

            <div className="space-y-4">

              <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20">
                Security scan detected 2 unusual login attempts.
              </div>

              <div className="p-4 rounded-2xl bg-cyan-500/10 border border-cyan-500/20">
                Monthly revenue target exceeded by 18%.
              </div>

              <div className="p-4 rounded-2xl bg-green-500/10 border border-green-500/20">
                Employee productivity improved this quarter.
              </div>

            </div>

          </div>

          {/* Department Performance */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

            <h2 className="text-2xl font-bold mb-6">
              Department Performance
            </h2>

            <div className="space-y-5">

              {/* Development */}
              <div>

                <div className="flex justify-between mb-2">

                  <span>
                    Development
                  </span>

                  <span>
                    95%
                  </span>

                </div>

                <div className="w-full bg-slate-700 h-3 rounded-full">

                  <div className="bg-cyan-400 h-3 rounded-full w-[95%]"></div>

                </div>

              </div>

              {/* Security */}
              <div>

                <div className="flex justify-between mb-2">

                  <span>
                    Security
                  </span>

                  <span>
                    88%
                  </span>

                </div>

                <div className="w-full bg-slate-700 h-3 rounded-full">

                  <div className="bg-green-400 h-3 rounded-full w-[88%]"></div>

                </div>

              </div>

              {/* HR */}
              <div>

                <div className="flex justify-between mb-2">

                  <span>
                    HR Department
                  </span>

                  <span>
                    82%
                  </span>

                </div>

                <div className="w-full bg-slate-700 h-3 rounded-full">

                  <div className="bg-yellow-400 h-3 rounded-full w-[82%]"></div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  );
}