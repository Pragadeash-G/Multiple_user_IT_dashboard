import { useNavigate } from "react-router-dom";
export default function Employee_management() {
  const navigate = useNavigate();

  return (

    <div className="space-y-8">

      {/* ================= HERO SECTION ================= */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-cyan-700 via-blue-700 to-indigo-800 p-10 shadow-2xl">

        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">

          <div>

            <p className="uppercase tracking-[4px] text-cyan-200 text-sm">
              Workforce Management
            </p>

            <h1 className="text-5xl font-bold mt-4 leading-tight">
              Employee Management
              <br />
              & Workforce Analytics 👨‍💼
            </h1>

            <p className="text-slate-200 mt-6 max-w-3xl text-lg leading-relaxed">
              Manage employees, departments, attendance,
              promotions, productivity, hiring operations,
              and workforce performance across the organization.
            </p>

          </div>

          {/* Employee Overview */}
          <div className="grid grid-cols-2 gap-4">

            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/10">

              <p className="text-slate-300 text-sm">
                Total Employees
              </p>

              <h2 className="text-3xl font-bold mt-3">
                248
              </h2>

            </div>

            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/10">

              <p className="text-slate-300 text-sm">
                New Hiring
              </p>

              <h2 className="text-3xl font-bold mt-3">
                18
              </h2>

            </div>

            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/10">

              <p className="text-slate-300 text-sm">
                Departments
              </p>

              <h2 className="text-3xl font-bold mt-3">
                12
              </h2>

            </div>

            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/10">

              <p className="text-slate-300 text-sm">
                Productivity
              </p>

              <h2 className="text-3xl font-bold mt-3 text-green-300">
                91%
              </h2>

            </div>

          </div>

        </div>

      </div>

      {/* ================= ANALYTICS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        {/* Active Employees */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-105 transition">

          <div className="flex items-center justify-between">

            <p className="text-slate-400">
              Active Employees
            </p>

            <span className="text-green-400">
              +12%
            </span>

          </div>

          <h2 className="text-5xl font-bold mt-5 text-cyan-400">
            230
          </h2>

          <p className="text-slate-400 mt-4">
            Employees currently active in the organization.
          </p>

        </div>

        {/* Attendance */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-105 transition">

          <div className="flex items-center justify-between">

            <p className="text-slate-400">
              Attendance Rate
            </p>

            <span className="text-green-400">
              Stable
            </span>

          </div>

          <h2 className="text-5xl font-bold mt-5 text-green-400">
            96%
          </h2>

          <p className="text-slate-400 mt-4">
            Monthly workforce attendance consistency.
          </p>

        </div>

        {/* Hiring */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-105 transition">

          <div className="flex items-center justify-between">

            <p className="text-slate-400">
              Hiring Success
            </p>

            <span className="text-green-400">
              Improved
            </span>

          </div>

          <h2 className="text-5xl font-bold mt-5 text-yellow-400">
            84%
          </h2>

          <p className="text-slate-400 mt-4">
            Successful recruitment and onboarding rate.
          </p>

        </div>

        {/* Performance */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-105 transition">

          <div className="flex items-center justify-between">

            <p className="text-slate-400">
              Performance Score
            </p>

            <span className="text-green-400">
              Excellent
            </span>

          </div>

          <h2 className="text-5xl font-bold mt-5 text-purple-400">
            92%
          </h2>

          <p className="text-slate-400 mt-4">
            Overall employee productivity and performance.
          </p>

        </div>

      </div>

      {/* ================= MAIN GRID ================= */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* ================= EMPLOYEE DIRECTORY ================= */}
        <div className="xl:col-span-2 bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 mb-8">

            <div>

              <h2 className="text-3xl font-bold">
                Employee Directory
              </h2>

              <p className="text-slate-400 mt-2">
                Monitor employee activity, departments, and status.
              </p>

            </div>

            <div className="flex gap-4">

              <input
                type="text"
                placeholder="Search employee..."
                className="px-5 py-3 rounded-2xl bg-slate-900/60 border border-white/10 outline-none"
              />

              <button className="px-5 py-3 rounded-2xl bg-cyan-500 hover:bg-cyan-600 transition"
                onClick={() =>
                  navigate("/form")
                }
              >
                + Add Employee
              </button>

            </div>

          </div>

          <div className="space-y-5">

            {/* Employee */}
            <div className="p-6 rounded-3xl bg-slate-900/60 border border-white/10">

              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

                <div className="flex items-center gap-5">

                  {/* Avatar */}
                  <div className="w-16 h-16 rounded-full bg-cyan-500 flex items-center justify-center text-2xl font-bold">
                    J
                  </div>

                  <div>

                    <h3 className="text-2xl font-semibold">
                      John Doe
                    </h3>

                    <p className="text-slate-400 mt-1">
                      Senior Full Stack Developer
                    </p>

                    <div className="flex gap-3 mt-3 flex-wrap">

                      <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 text-sm">
                        Development
                      </span>

                      <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-300 text-sm">
                        Active
                      </span>

                    </div>

                  </div>

                </div>

                {/* Actions */}
                <div className="flex gap-3">

                  <button className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-600 transition">
                    View
                  </button>

                  <button className="px-5 py-2 rounded-xl bg-yellow-500 hover:bg-yellow-600 transition">
                    Promote
                  </button>

                  <button className="px-5 py-2 rounded-xl bg-red-500 hover:bg-red-600 transition">
                    Remove
                  </button>

                </div>

              </div>

            </div>

            {/* Employee */}
            <div className="p-6 rounded-3xl bg-slate-900/60 border border-white/10">

              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

                <div className="flex items-center gap-5">

                  <div className="w-16 h-16 rounded-full bg-purple-500 flex items-center justify-center text-2xl font-bold">
                    S
                  </div>

                  <div>

                    <h3 className="text-2xl font-semibold">
                      Sarah Wilson
                    </h3>

                    <p className="text-slate-400 mt-1">
                      AI Research Engineer
                    </p>

                    <div className="flex gap-3 mt-3 flex-wrap">

                      <span className="px-3 py-1 rounded-full bg-purple-500/10 text-purple-300 text-sm">
                        AI Department
                      </span>

                      <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-300 text-sm">
                        Active
                      </span>

                    </div>

                  </div>

                </div>

                <div className="flex gap-3">

                  <button className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-600 transition">
                    View
                  </button>

                  <button className="px-5 py-2 rounded-xl bg-yellow-500 hover:bg-yellow-600 transition">
                    Promote
                  </button>

                  <button className="px-5 py-2 rounded-xl bg-red-500 hover:bg-red-600 transition">
                    Remove
                  </button>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* ================= RIGHT SIDE ================= */}
        <div className="space-y-6">

          {/* Department Distribution */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

            <h2 className="text-2xl font-bold mb-6">
              Department Distribution
            </h2>

            <div className="space-y-5">

              {/* Development */}
              <div>

                <div className="flex justify-between mb-2">

                  <span>
                    Development
                  </span>

                  <span>
                    40%
                  </span>

                </div>

                <div className="w-full bg-slate-700 h-3 rounded-full">

                  <div className="bg-cyan-400 h-3 rounded-full w-[40%]"></div>

                </div>

              </div>

              {/* AI */}
              <div>

                <div className="flex justify-between mb-2">

                  <span>
                    AI Department
                  </span>

                  <span>
                    25%
                  </span>

                </div>

                <div className="w-full bg-slate-700 h-3 rounded-full">

                  <div className="bg-purple-400 h-3 rounded-full w-[25%]"></div>

                </div>

              </div>

              {/* HR */}
              <div>

                <div className="flex justify-between mb-2">

                  <span>
                    HR Team
                  </span>

                  <span>
                    18%
                  </span>

                </div>

                <div className="w-full bg-slate-700 h-3 rounded-full">

                  <div className="bg-yellow-400 h-3 rounded-full w-[18%]"></div>

                </div>

              </div>

            </div>

          </div>

          {/* Workforce Insights */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

            <h2 className="text-2xl font-bold mb-6">
              Workforce Insights
            </h2>

            <div className="space-y-4">

              <div className="p-4 rounded-2xl bg-cyan-500/10 border border-cyan-500/20">
                Employee satisfaction increased this month.
              </div>

              <div className="p-4 rounded-2xl bg-green-500/10 border border-green-500/20">
                Hiring performance exceeded quarterly targets.
              </div>

              <div className="p-4 rounded-2xl bg-yellow-500/10 border border-yellow-500/20">
                HR department requires additional staffing support.
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  );
}