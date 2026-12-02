export default function Report_admin() {

  return (

    <>

      {/* ================= HEADER ================= */}
      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6 mb-8">

        <div>

          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent">
            Analytics & Reports
          </h1>

          <p className="text-slate-400 mt-3 text-base">
            Monitor company performance, employee productivity, financial growth, and operational analytics.
          </p>

        </div>

        {/* Actions */}
        <div className="flex items-center gap-4 flex-wrap">

          <input
            type="text"
            placeholder="Search reports..."
            className="px-5 py-3 w-full md:w-80 rounded-2xl bg-white/10 border border-white/10 outline-none focus:ring-2 focus:ring-cyan-400"
          />

          <button className="px-6 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:scale-[1.03] transition duration-300 shadow-lg shadow-cyan-500/20">
            Generate Report
          </button>

        </div>

      </div>

      {/* ================= ANALYTICS CARDS ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">

        {/* Revenue */}
        <div className="relative overflow-hidden bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-lg hover:scale-[1.02] transition duration-300">

          <div className="absolute -top-6 -right-6 w-28 h-28 bg-green-500/20 rounded-full blur-2xl"></div>

          <p className="text-slate-400 text-sm">
            Monthly Revenue
          </p>

          <h1 className="text-5xl font-bold mt-4">
            ₹12.5L
          </h1>

          <p className="text-green-400 mt-3 text-sm">
            +18% Growth
          </p>

        </div>

        {/* Employees */}
        <div className="relative overflow-hidden bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-lg hover:scale-[1.02] transition duration-300">

          <div className="absolute -bottom-6 -left-6 w-28 h-28 bg-cyan-500/20 rounded-full blur-2xl"></div>

          <p className="text-slate-400 text-sm">
            Active Employees
          </p>

          <h1 className="text-5xl font-bold mt-4">
            248
          </h1>

          <p className="text-cyan-400 mt-3 text-sm">
            Workforce Stable
          </p>

        </div>

        {/* Projects */}
        <div className="relative overflow-hidden bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-lg hover:scale-[1.02] transition duration-300">

          <div className="absolute -top-5 -left-5 w-28 h-28 bg-purple-500/20 rounded-full blur-2xl"></div>

          <p className="text-slate-400 text-sm">
            Completed Projects
          </p>

          <h1 className="text-5xl font-bold mt-4">
            84
          </h1>

          <p className="text-purple-400 mt-3 text-sm">
            High Delivery Rate
          </p>

        </div>

        {/* Performance */}
        <div className="relative overflow-hidden bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-lg hover:scale-[1.02] transition duration-300">

          <div className="absolute -bottom-5 -right-5 w-28 h-28 bg-yellow-500/20 rounded-full blur-2xl"></div>

          <p className="text-slate-400 text-sm">
            Productivity Rate
          </p>

          <h1 className="text-5xl font-bold mt-4">
            92%
          </h1>

          <p className="text-yellow-400 mt-3 text-sm">
            Excellent Performance
          </p>

        </div>

      </div>

      {/* ================= MAIN REPORT GRID ================= */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">

        {/* PERFORMANCE ANALYSIS */}
        <div className="xl:col-span-2 bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-lg">

          <div className="flex items-center justify-between mb-8">

            <div>

              <h2 className="text-3xl font-bold">
                Company Performance
              </h2>

              <p className="text-slate-400 mt-2">
                Overall operational analytics and department performance.
              </p>

            </div>

            <button className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 transition duration-300">
              Export PDF
            </button>

          </div>

          {/* Performance Bars */}
          <div className="space-y-8">

            {/* Frontend */}
            <div>

              <div className="flex items-center justify-between mb-3">

                <div>

                  <h3 className="font-semibold text-lg">
                    Frontend Development
                  </h3>

                  <p className="text-slate-400 text-sm">
                    UI performance and delivery speed
                  </p>

                </div>

                <span className="text-cyan-400 font-semibold">
                  88%
                </span>

              </div>

              <div className="w-full bg-slate-700 rounded-full h-4">

                <div className="bg-cyan-400 h-4 rounded-full w-[88%]"></div>

              </div>

            </div>

          </div>

        </div>

        {/* INSIGHTS */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-lg">

          <div className="flex items-center justify-between mb-6">

            <h2 className="text-2xl font-bold">
              Insights
            </h2>

            <button className="px-4 py-2 rounded-xl bg-purple-500 hover:bg-purple-400 transition duration-300">
              AI Analysis
            </button>

          </div>

          <div className="space-y-5">

            <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-2xl p-5">

              <h3 className="font-semibold text-lg">
                Productivity Increased
              </h3>

              <p className="text-slate-300 mt-2 text-sm">
                Employee productivity improved by 18% compared to last month.
              </p>

            </div>

          </div>

        </div>

      </div>

      {/* ================= LOWER GRID ================= */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* RECENT REPORTS */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-lg">

          <div className="flex items-center justify-between mb-6">

            <h2 className="text-2xl font-bold">
              Recent Reports
            </h2>

            <button className="px-4 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-400 transition duration-300">
              View All
            </button>

          </div>

          <div className="space-y-5">

            <div className="flex items-center justify-between bg-white/5 rounded-2xl p-5 hover:bg-white/10 transition duration-300">

              <div>

                <h3 className="font-semibold text-lg">
                  Employee Attendance Report
                </h3>

                <p className="text-slate-400 text-sm mt-1">
                  Generated Today • HR Department
                </p>

              </div>

              <button className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 transition duration-300">
                Download
              </button>

            </div>

          </div>

        </div>

        {/* SYSTEM OVERVIEW */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-lg">

          <div className="flex items-center justify-between mb-6">

            <h2 className="text-2xl font-bold">
              System Overview
            </h2>

            <button className="px-4 py-2 rounded-xl bg-red-500 hover:bg-red-400 transition duration-300">
              Live Data
            </button>

          </div>

          <div className="space-y-6">

            <div className="flex items-center justify-between bg-white/5 rounded-2xl p-5">

              <div>

                <h3 className="font-semibold">
                  Server Uptime
                </h3>

                <p className="text-slate-400 text-sm mt-1">
                  Cloud Infrastructure
                </p>

              </div>

              <span className="text-green-400 text-xl font-bold">
                99.8%
              </span>

            </div>

          </div>

        </div>

      </div>

    </>

  );
}