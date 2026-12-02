export default function Admin_attendance() {

  return (

    <>

      {/* ================= HEADER ================= */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 mb-8">

        {/* Title */}
        <div>

          <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent">
            Attendance Management
          </h1>

          <p className="text-slate-400 mt-2">
            Monitor employee attendance, working hours, and daily reports.
          </p>

        </div>

        {/* Actions */}
        <div className="flex items-center gap-4 flex-wrap">

          {/* Search */}
          <input
            type="text"
            placeholder="Search employee..."
            className="px-4 py-3 w-full md:w-72 rounded-2xl bg-white/10 border border-white/10 outline-none focus:ring-2 focus:ring-cyan-400"
          />

          {/* Export */}
          <button className="px-6 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:scale-[1.02] transition duration-300 shadow-lg shadow-cyan-500/20">
            Export Report
          </button>

        </div>

      </div>

      {/* ================= ANALYTICS CARDS ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">

        {/* Present */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-lg hover:scale-[1.02] transition duration-300">

          <p className="text-slate-400 text-sm">
            Present Today
          </p>

          <h1 className="text-5xl font-bold mt-4">
            98
          </h1>

          <p className="text-green-400 mt-3 text-sm">
            Employees Working
          </p>

        </div>

        {/* Absent */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-lg hover:scale-[1.02] transition duration-300">

          <p className="text-slate-400 text-sm">
            Absent Today
          </p>

          <h1 className="text-5xl font-bold mt-4">
            12
          </h1>

          <p className="text-red-400 mt-3 text-sm">
            Leave / Absent
          </p>

        </div>

        {/* Late */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-lg hover:scale-[1.02] transition duration-300">

          <p className="text-slate-400 text-sm">
            Late Arrivals
          </p>

          <h1 className="text-5xl font-bold mt-4">
            06
          </h1>

          <p className="text-yellow-400 mt-3 text-sm">
            Requires Attention
          </p>

        </div>

        {/* Attendance Rate */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-lg hover:scale-[1.02] transition duration-300">

          <p className="text-slate-400 text-sm">
            Attendance Rate
          </p>

          <h1 className="text-5xl font-bold mt-4">
            92%
          </h1>

          <p className="text-cyan-400 mt-3 text-sm">
            Excellent Attendance
          </p>

        </div>

      </div>

      {/* ================= ATTENDANCE TABLE ================= */}
      <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-lg overflow-x-auto">

        <div className="flex items-center justify-between mb-6 flex-wrap gap-4">

          <h2 className="text-2xl font-bold">
            Employee Attendance
          </h2>

          <button className="px-5 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-400 transition duration-300">
            View Full Report
          </button>

        </div>

        {/* Table */}
        <table className="w-full text-left border-collapse">

          <thead>

            <tr className="border-b border-white/10 text-slate-400">

              <th className="py-4 px-4">Employee</th>
              <th className="py-4 px-4">Department</th>
              <th className="py-4 px-4">Check In</th>
              <th className="py-4 px-4">Check Out</th>
              <th className="py-4 px-4">Status</th>

            </tr>

          </thead>

          <tbody>

            <tr className="border-b border-white/5 hover:bg-white/5 transition duration-300">

              <td className="py-5 px-4">

                <div>

                  <h3 className="font-semibold">
                    John Doe
                  </h3>

                  <p className="text-slate-400 text-sm">
                    john@example.com
                  </p>

                </div>

              </td>

              <td className="py-5 px-4">
                Frontend Development
              </td>

              <td className="py-5 px-4">
                09:00 AM
              </td>

              <td className="py-5 px-4">
                06:00 PM
              </td>

              <td className="py-5 px-4">

                <span className="px-4 py-1 rounded-full bg-green-500/20 text-green-400 text-sm">
                  Present
                </span>

              </td>

            </tr>

          </tbody>

        </table>

      </div>

      {/* ================= LOWER SECTION ================= */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-8">

        {/* Activity */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-lg">

          <h2 className="text-2xl font-bold mb-6">
            Recent Attendance Activity
          </h2>

          <div className="space-y-5">

            <div className="bg-white/5 rounded-2xl p-4">

              <h3 className="font-semibold">
                John Doe Checked In
              </h3>

              <p className="text-slate-400 text-sm mt-1">
                Today • 09:00 AM
              </p>

            </div>

          </div>

        </div>

        {/* Department Attendance */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-lg">

          <h2 className="text-2xl font-bold mb-6">
            Department Attendance
          </h2>

          <div className="space-y-5">

            <div>

              <div className="flex items-center justify-between mb-2">

                <h3 className="font-semibold">
                  Frontend Team
                </h3>

                <span className="text-cyan-400 text-sm">
                  90%
                </span>

              </div>

              <div className="w-full bg-slate-700 rounded-full h-3">

                <div className="bg-cyan-400 h-3 rounded-full w-[90%]"></div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </>

  );
}