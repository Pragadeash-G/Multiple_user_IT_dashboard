import { useNavigate } from "react-router-dom";

export default function Team_management() {

  const navigate = useNavigate();

  return (

    <>

      {/* ================= HEADER ================= */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 mb-8">

        {/* Title */}
        <div>

          <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent">
            Team Management
          </h1>

          <p className="text-slate-400 mt-2">
            Manage employees, monitor teams, and control user access.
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

          {/* Add Member */}
          <button
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:scale-[1.02] transition duration-300 shadow-lg shadow-cyan-500/20"
            onClick={() => navigate("/form")}
          >
            + Add Member
          </button>

        </div>

      </div>

      {/* ================= ANALYTICS CARDS ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">

        {/* Total Members */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-lg hover:scale-[1.02] transition duration-300">

          <p className="text-slate-400 text-sm">
            Total Team Members
          </p>

          <h1 className="text-5xl font-bold mt-4">
            120
          </h1>

          <p className="text-green-400 mt-3 text-sm">
            +10 New Employees
          </p>

        </div>

        {/* Active Members */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-lg hover:scale-[1.02] transition duration-300">

          <p className="text-slate-400 text-sm">
            Active Members
          </p>

          <h1 className="text-5xl font-bold mt-4">
            98
          </h1>

          <p className="text-cyan-400 mt-3 text-sm">
            Currently Working
          </p>

        </div>

        {/* Departments */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-lg hover:scale-[1.02] transition duration-300">

          <p className="text-slate-400 text-sm">
            Departments
          </p>

          <h1 className="text-5xl font-bold mt-4">
            08
          </h1>

          <p className="text-purple-400 mt-3 text-sm">
            Company Divisions
          </p>

        </div>

        {/* Pending Requests */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-lg hover:scale-[1.02] transition duration-300">

          <p className="text-slate-400 text-sm">
            Pending Requests
          </p>

          <h1 className="text-5xl font-bold mt-4">
            06
          </h1>

          <p className="text-red-400 mt-3 text-sm">
            Needs Approval
          </p>

        </div>

      </div>

      {/* ================= TEAM TABLE ================= */}
      <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-lg overflow-x-auto">

        {/* Table Header */}
        <div className="flex items-center justify-between mb-6 flex-wrap gap-4">

          <h2 className="text-2xl font-bold">
            Team Members
          </h2>

          <button className="px-5 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-400 transition duration-300">
            View All Users
          </button>

        </div>

        {/* Table */}
        <table className="w-full text-left border-collapse">

          <thead>

            <tr className="border-b border-white/10 text-slate-400">

              <th className="py-4 px-4">Employee</th>
              <th className="py-4 px-4">Department</th>
              <th className="py-4 px-4">Role</th>
              <th className="py-4 px-4">Status</th>
              <th className="py-4 px-4">Actions</th>

            </tr>

          </thead>

          <tbody>

            {/* Member 1 */}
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
                React Developer
              </td>

              <td className="py-5 px-4">

                <span className="px-4 py-1 rounded-full bg-green-500/20 text-green-400 text-sm">
                  Active
                </span>

              </td>

              <td className="py-5 px-4">

                <div className="flex items-center gap-3">

                  <button className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 transition duration-300 text-sm">
                    Edit
                  </button>

                  <button className="px-4 py-2 rounded-xl bg-red-500 hover:bg-red-400 transition duration-300 text-sm">
                    Delete
                  </button>

                </div>

              </td>

            </tr>

          </tbody>

        </table>

      </div>

      {/* ================= LOWER SECTION ================= */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-8">

        {/* Recent Activity */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-lg">

          <h2 className="text-2xl font-bold mb-6">
            Recent Activity
          </h2>

          <div className="space-y-5">

            <div className="bg-white/5 rounded-2xl p-4">

              <h3 className="font-semibold">
                New Employee Added
              </h3>

              <p className="text-slate-400 text-sm mt-1">
                Frontend Team • 10 minutes ago
              </p>

            </div>

          </div>

        </div>

        {/* Department Overview */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-lg">

          <h2 className="text-2xl font-bold mb-6">
            Department Overview
          </h2>

          <div className="space-y-5">

            {/* Frontend */}
            <div>

              <div className="flex items-center justify-between mb-2">

                <h3 className="font-semibold">
                  Frontend Team
                </h3>

                <span className="text-cyan-400 text-sm">
                  85%
                </span>

              </div>

              <div className="w-full bg-slate-700 rounded-full h-3">

                <div className="bg-cyan-400 h-3 rounded-full w-[85%]"></div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </>

  );
}