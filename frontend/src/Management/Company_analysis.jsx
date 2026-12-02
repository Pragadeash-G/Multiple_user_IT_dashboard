export default function Company_analysis() {

  return (

    <div className="space-y-8">

      {/* ================= HERO SECTION ================= */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-700 via-teal-700 to-cyan-800 p-10 shadow-2xl">

        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">

          <div>

            <p className="uppercase tracking-[4px] text-emerald-200 text-sm">
              Enterprise Business Intelligence
            </p>

            <h1 className="text-5xl font-bold mt-4 leading-tight">
              Company Analysis
              <br />
              & Financial Insights 📈
            </h1>

            <p className="text-slate-200 mt-6 max-w-3xl text-lg leading-relaxed">
              Analyze enterprise growth, monitor revenue streams,
              evaluate market performance, and track company-wide
              business intelligence metrics in real time.
            </p>

          </div>

          {/* Financial Overview */}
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
                Profit Margin
              </p>

              <h2 className="text-3xl font-bold mt-3 text-green-300">
                32%
              </h2>

            </div>

            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/10">

              <p className="text-slate-300 text-sm">
                Clients
              </p>

              <h2 className="text-3xl font-bold mt-3">
                148
              </h2>

            </div>

            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/10">

              <p className="text-slate-300 text-sm">
                Growth
              </p>

              <h2 className="text-3xl font-bold mt-3 text-cyan-300">
                +18%
              </h2>

            </div>

          </div>

        </div>

      </div>

      {/* ================= KPI ANALYTICS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        {/* Monthly Revenue */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-105 transition">

          <div className="flex items-center justify-between">

            <p className="text-slate-400">
              Monthly Revenue
            </p>

            <span className="text-green-400">
              +12%
            </span>

          </div>

          <h2 className="text-5xl font-bold mt-5 text-emerald-400">
            ₹4.2L
          </h2>

          <p className="text-slate-400 mt-4">
            Current monthly revenue generated this quarter.
          </p>

        </div>

        {/* Customer Satisfaction */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-105 transition">

          <div className="flex items-center justify-between">

            <p className="text-slate-400">
              Customer Satisfaction
            </p>

            <span className="text-green-400">
              Excellent
            </span>

          </div>

          <h2 className="text-5xl font-bold mt-5 text-cyan-400">
            94%
          </h2>

          <p className="text-slate-400 mt-4">
            Positive client feedback and customer retention.
          </p>

        </div>

        {/* Market Performance */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-105 transition">

          <div className="flex items-center justify-between">

            <p className="text-slate-400">
              Market Performance
            </p>

            <span className="text-green-400">
              Growing
            </span>

          </div>

          <h2 className="text-5xl font-bold mt-5 text-yellow-400">
            89%
          </h2>

          <p className="text-slate-400 mt-4">
            Company competitiveness in enterprise markets.
          </p>

        </div>

        {/* Operational Efficiency */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-105 transition">

          <div className="flex items-center justify-between">

            <p className="text-slate-400">
              Efficiency
            </p>

            <span className="text-green-400">
              Optimized
            </span>

          </div>

          <h2 className="text-5xl font-bold mt-5 text-purple-400">
            91%
          </h2>

          <p className="text-slate-400 mt-4">
            Operational workflow and system optimization rate.
          </p>

        </div>

      </div>

      {/* ================= MAIN GRID ================= */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* ================= BUSINESS ANALYTICS ================= */}
        <div className="xl:col-span-2 bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 mb-8">

            <div>

              <h2 className="text-3xl font-bold">
                Business Analytics Overview
              </h2>

              <p className="text-slate-400 mt-2">
                Enterprise performance and financial monitoring system.
              </p>

            </div>

            <button className="px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-600 transition">
              Export Analytics
            </button>

          </div>

          <div className="space-y-8">

            {/* Revenue */}
            <div>

              <div className="flex justify-between mb-3">

                <span className="text-lg">
                  Revenue Growth
                </span>

                <span className="text-emerald-400">
                  82%
                </span>

              </div>

              <div className="w-full bg-slate-700 rounded-full h-5">

                <div className="bg-emerald-400 h-5 rounded-full w-[82%]"></div>

              </div>

            </div>

            {/* Client Retention */}
            <div>

              <div className="flex justify-between mb-3">

                <span className="text-lg">
                  Client Retention
                </span>

                <span className="text-cyan-400">
                  91%
                </span>

              </div>

              <div className="w-full bg-slate-700 rounded-full h-5">

                <div className="bg-cyan-400 h-5 rounded-full w-[91%]"></div>

              </div>

            </div>

            {/* Productivity */}
            <div>

              <div className="flex justify-between mb-3">

                <span className="text-lg">
                  Employee Productivity
                </span>

                <span className="text-yellow-400">
                  88%
                </span>

              </div>

              <div className="w-full bg-slate-700 rounded-full h-5">

                <div className="bg-yellow-400 h-5 rounded-full w-[88%]"></div>

              </div>

            </div>

            {/* System Stability */}
            <div>

              <div className="flex justify-between mb-3">

                <span className="text-lg">
                  System Stability
                </span>

                <span className="text-purple-400">
                  99%
                </span>

              </div>

              <div className="w-full bg-slate-700 rounded-full h-5">

                <div className="bg-purple-400 h-5 rounded-full w-[99%]"></div>

              </div>

            </div>

          </div>

        </div>

        {/* ================= RIGHT SIDE ================= */}
        <div className="space-y-6">

          {/* Revenue Sources */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

            <h2 className="text-2xl font-bold mb-6">
              Revenue Sources
            </h2>

            <div className="space-y-5">

              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">

                <div className="flex justify-between">

                  <span>
                    SaaS Platform
                  </span>

                  <span className="text-emerald-300">
                    ₹5.2L
                  </span>

                </div>

              </div>

              <div className="p-4 rounded-2xl bg-cyan-500/10 border border-cyan-500/20">

                <div className="flex justify-between">

                  <span>
                    Enterprise Services
                  </span>

                  <span className="text-cyan-300">
                    ₹4.1L
                  </span>

                </div>

              </div>

              <div className="p-4 rounded-2xl bg-purple-500/10 border border-purple-500/20">

                <div className="flex justify-between">

                  <span>
                    AI Solutions
                  </span>

                  <span className="text-purple-300">
                    ₹3.2L
                  </span>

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
                Company revenue exceeded quarterly expectations.
              </div>

              <div className="p-4 rounded-2xl bg-cyan-500/10 border border-cyan-500/20">
                AI department generated highest business growth.
              </div>

              <div className="p-4 rounded-2xl bg-yellow-500/10 border border-yellow-500/20">
                Infrastructure costs increased by 8% this month.
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  );
}