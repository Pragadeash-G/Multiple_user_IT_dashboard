export default function Report_management() {

  return (

    <div className="space-y-8">

      {/* ================= HERO SECTION ================= */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-800 p-10 shadow-2xl">

        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">

          <div>

            <p className="uppercase tracking-[4px] text-blue-200 text-sm">
              Enterprise Reporting System
            </p>

            <h1 className="text-5xl font-bold mt-4 leading-tight">
              Reports Management
              <br />
              & Business Intelligence 📊
            </h1>

            <p className="text-slate-200 mt-6 max-w-3xl text-lg leading-relaxed">
              Generate enterprise reports, analyze business intelligence,
              monitor workforce analytics, evaluate security systems,
              and export company-wide operational insights.
            </p>

          </div>

          {/* Report Overview */}
          <div className="grid grid-cols-2 gap-4">

            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/10">

              <p className="text-slate-300 text-sm">
                Reports Generated
              </p>

              <h2 className="text-3xl font-bold mt-3">
                148
              </h2>

            </div>

            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/10">

              <p className="text-slate-300 text-sm">
                Monthly Revenue
              </p>

              <h2 className="text-3xl font-bold mt-3 text-green-300">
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
                Productivity
              </p>

              <h2 className="text-3xl font-bold mt-3 text-cyan-300">
                91%
              </h2>

            </div>

          </div>

        </div>

      </div>

      {/* ================= REPORT ANALYTICS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        {/* Revenue */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-105 transition">

          <div className="flex items-center justify-between">

            <p className="text-slate-400">
              Revenue Reports
            </p>

            <span className="text-green-400">
              Updated
            </span>

          </div>

          <h2 className="text-5xl font-bold mt-5 text-green-400">
            ₹4.2L
          </h2>

          <p className="text-slate-400 mt-4">
            Quarterly enterprise revenue analysis report.
          </p>

        </div>

        {/* Workforce */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-105 transition">

          <div className="flex items-center justify-between">

            <p className="text-slate-400">
              Workforce Analytics
            </p>

            <span className="text-green-400">
              Stable
            </span>

          </div>

          <h2 className="text-5xl font-bold mt-5 text-cyan-400">
            96%
          </h2>

          <p className="text-slate-400 mt-4">
            Employee attendance and productivity reports.
          </p>

        </div>

        {/* Security */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-105 transition">

          <div className="flex items-center justify-between">

            <p className="text-slate-400">
              Security Reports
            </p>

            <span className="text-green-400">
              Protected
            </span>

          </div>

          <h2 className="text-5xl font-bold mt-5 text-red-400">
            99%
          </h2>

          <p className="text-slate-400 mt-4">
            Cybersecurity monitoring and threat analytics.
          </p>

        </div>

        {/* Operations */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-105 transition">

          <div className="flex items-center justify-between">

            <p className="text-slate-400">
              Operations
            </p>

            <span className="text-green-400">
              Optimized
            </span>

          </div>

          <h2 className="text-5xl font-bold mt-5 text-purple-400">
            88%
          </h2>

          <p className="text-slate-400 mt-4">
            Enterprise operational workflow performance.
          </p>

        </div>

      </div>

      {/* ================= MAIN GRID ================= */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* ================= REPORT CENTER ================= */}
        <div className="xl:col-span-2 bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 mb-8">

            <div>

              <h2 className="text-3xl font-bold">
                Enterprise Report Center
              </h2>

              <p className="text-slate-400 mt-2">
                Generate and export business intelligence reports.
              </p>

            </div>

            <div className="flex gap-4">

              <button className="px-6 py-3 rounded-2xl bg-blue-500 hover:bg-blue-600 transition">
                Generate Report
              </button>

              <button className="px-6 py-3 rounded-2xl bg-indigo-500 hover:bg-indigo-600 transition">
                Export PDF
              </button>

            </div>

          </div>

          <div className="space-y-6">

            {/* Report */}
            <div className="p-6 rounded-3xl bg-slate-900/60 border border-white/10">

              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

                <div>

                  <div className="flex gap-3 flex-wrap mb-4">

                    <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-300 text-sm">
                      Financial Report
                    </span>

                    <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 text-sm">
                      Updated Today
                    </span>

                  </div>

                  <h3 className="text-3xl font-semibold">
                    Quarterly Revenue Analysis
                  </h3>

                  <p className="text-slate-400 mt-3 leading-relaxed">
                    Enterprise financial analysis including revenue growth,
                    operational costs, market performance,
                    and business expansion metrics.
                  </p>

                </div>

                <button className="px-6 py-3 rounded-2xl bg-green-500 hover:bg-green-600 transition">
                  Download
                </button>

              </div>

            </div>

            {/* Report */}
            <div className="p-6 rounded-3xl bg-slate-900/60 border border-white/10">

              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

                <div>

                  <div className="flex gap-3 flex-wrap mb-4">

                    <span className="px-3 py-1 rounded-full bg-red-500/10 text-red-300 text-sm">
                      Security Report
                    </span>

                    <span className="px-3 py-1 rounded-full bg-yellow-500/10 text-yellow-300 text-sm">
                      High Priority
                    </span>

                  </div>

                  <h3 className="text-3xl font-semibold">
                    Infrastructure Security Audit
                  </h3>

                  <p className="text-slate-400 mt-3 leading-relaxed">
                    Security audit analysis for enterprise servers,
                    cloud infrastructure, authentication systems,
                    and firewall protection status.
                  </p>

                </div>

                <button className="px-6 py-3 rounded-2xl bg-red-500 hover:bg-red-600 transition">
                  View Audit
                </button>

              </div>

            </div>

          </div>

        </div>

        {/* ================= RIGHT SIDE ================= */}
        <div className="space-y-6">

          {/* Department Reports */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

            <h2 className="text-2xl font-bold mb-6">
              Department Reports
            </h2>

            <div className="space-y-5">

              <div>

                <div className="flex justify-between mb-2">

                  <span>
                    Development Team
                  </span>

                  <span>
                    94%
                  </span>

                </div>

                <div className="w-full bg-slate-700 h-3 rounded-full">

                  <div className="bg-cyan-400 h-3 rounded-full w-[94%]"></div>

                </div>

              </div>

              <div>

                <div className="flex justify-between mb-2">

                  <span>
                    Security Team
                  </span>

                  <span>
                    88%
                  </span>

                </div>

                <div className="w-full bg-slate-700 h-3 rounded-full">

                  <div className="bg-red-400 h-3 rounded-full w-[88%]"></div>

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

          {/* Executive Insights */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

            <h2 className="text-2xl font-bold mb-6">
              Executive Insights
            </h2>

            <div className="space-y-4">

              <div className="p-4 rounded-2xl bg-green-500/10 border border-green-500/20">
                Revenue growth exceeded quarterly expectations.
              </div>

              <div className="p-4 rounded-2xl bg-cyan-500/10 border border-cyan-500/20">
                Workforce productivity improved by 12%.
              </div>

              <div className="p-4 rounded-2xl bg-yellow-500/10 border border-yellow-500/20">
                Infrastructure expansion recommended for Q3.
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  );
}