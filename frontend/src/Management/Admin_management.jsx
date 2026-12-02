export default function Admin_management() {

  return (

    <div className="space-y-8">

      {/* ================= HERO SECTION ================= */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-purple-700 via-indigo-700 to-blue-800 p-10 shadow-2xl">

        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">

          <div>

            <p className="uppercase tracking-[4px] text-purple-200 text-sm">
              Enterprise Access Control
            </p>

            <h1 className="text-5xl font-bold mt-4 leading-tight">
              Admin Management
              <br />
              & Security Permissions 🛡️
            </h1>

            <p className="text-slate-200 mt-6 max-w-3xl text-lg leading-relaxed">
              Control administrator permissions, monitor security access,
              manage enterprise roles, and track admin activity
              across the organization infrastructure.
            </p>

          </div>

          {/* Quick Security Overview */}
          <div className="grid grid-cols-2 gap-4">

            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/10">

              <p className="text-slate-300 text-sm">
                Active Admins
              </p>

              <h2 className="text-3xl font-bold mt-3">
                12
              </h2>

            </div>

            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/10">

              <p className="text-slate-300 text-sm">
                Security Level
              </p>

              <h2 className="text-3xl font-bold mt-3 text-green-300">
                High
              </h2>

            </div>

            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/10">

              <p className="text-slate-300 text-sm">
                Access Requests
              </p>

              <h2 className="text-3xl font-bold mt-3">
                8
              </h2>

            </div>

            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/10">

              <p className="text-slate-300 text-sm">
                Threat Alerts
              </p>

              <h2 className="text-3xl font-bold mt-3 text-red-300">
                2
              </h2>

            </div>

          </div>

        </div>

      </div>

      {/* ================= ANALYTICS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        {/* Permission Groups */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-105 transition">

          <div className="flex items-center justify-between">

            <p className="text-slate-400">
              Permission Groups
            </p>

            <span className="text-green-400">
              Stable
            </span>

          </div>

          <h2 className="text-5xl font-bold mt-5 text-cyan-400">
            5
          </h2>

          <p className="text-slate-400 mt-4">
            Enterprise permission structures configured.
          </p>

        </div>

        {/* Active Sessions */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-105 transition">

          <div className="flex items-center justify-between">

            <p className="text-slate-400">
              Active Sessions
            </p>

            <span className="text-green-400">
              Secured
            </span>

          </div>

          <h2 className="text-5xl font-bold mt-5 text-green-400">
            28
          </h2>

          <p className="text-slate-400 mt-4">
            Current secure administrator sessions online.
          </p>

        </div>

        {/* Access Requests */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-105 transition">

          <div className="flex items-center justify-between">

            <p className="text-slate-400">
              Pending Requests
            </p>

            <span className="text-yellow-400">
              Review Needed
            </span>

          </div>

          <h2 className="text-5xl font-bold mt-5 text-yellow-400">
            8
          </h2>

          <p className="text-slate-400 mt-4">
            Admin permission requests awaiting approval.
          </p>

        </div>

        {/* Security Health */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-105 transition">

          <div className="flex items-center justify-between">

            <p className="text-slate-400">
              Security Health
            </p>

            <span className="text-green-400">
              Protected
            </span>

          </div>

          <h2 className="text-5xl font-bold mt-5 text-purple-400">
            99%
          </h2>

          <p className="text-slate-400 mt-4">
            Infrastructure security integrity level.
          </p>

        </div>

      </div>

      {/* ================= MAIN GRID ================= */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* ================= ADMIN DIRECTORY ================= */}
        <div className="xl:col-span-2 bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 mb-8">

            <div>

              <h2 className="text-3xl font-bold">
                Administrator Directory
              </h2>

              <p className="text-slate-400 mt-2">
                Monitor administrator roles, permissions, and activity.
              </p>

            </div>

            <button className="px-6 py-3 rounded-2xl bg-cyan-500 hover:bg-cyan-600 transition">
              + Add Administrator
            </button>

          </div>

          <div className="space-y-5">

            {/* Admin */}
            <div className="p-6 rounded-3xl bg-slate-900/60 border border-white/10">

              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

                <div className="flex items-center gap-5">

                  <div className="w-16 h-16 rounded-full bg-cyan-500 flex items-center justify-center text-2xl font-bold">
                    A
                  </div>

                  <div>

                    <h3 className="text-2xl font-semibold">
                      Alex Morgan
                    </h3>

                    <p className="text-slate-400 mt-1">
                      System Administrator
                    </p>

                    <div className="flex gap-3 mt-3 flex-wrap">

                      <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 text-sm">
                        Full Access
                      </span>

                      <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-300 text-sm">
                        Active
                      </span>

                    </div>

                  </div>

                </div>

                <div className="flex gap-3">

                  <button className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-600 transition">
                    Permissions
                  </button>

                  <button className="px-5 py-2 rounded-xl bg-yellow-500 hover:bg-yellow-600 transition">
                    Activity
                  </button>

                  <button className="px-5 py-2 rounded-xl bg-red-500 hover:bg-red-600 transition">
                    Disable
                  </button>

                </div>

              </div>

            </div>

            {/* Admin */}
            <div className="p-6 rounded-3xl bg-slate-900/60 border border-white/10">

              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

                <div className="flex items-center gap-5">

                  <div className="w-16 h-16 rounded-full bg-purple-500 flex items-center justify-center text-2xl font-bold">
                    S
                  </div>

                  <div>

                    <h3 className="text-2xl font-semibold">
                      Sarah Johnson
                    </h3>

                    <p className="text-slate-400 mt-1">
                      Security Administrator
                    </p>

                    <div className="flex gap-3 mt-3 flex-wrap">

                      <span className="px-3 py-1 rounded-full bg-purple-500/10 text-purple-300 text-sm">
                        Security Access
                      </span>

                      <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-300 text-sm">
                        Online
                      </span>

                    </div>

                  </div>

                </div>

                <div className="flex gap-3">

                  <button className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-600 transition">
                    Permissions
                  </button>

                  <button className="px-5 py-2 rounded-xl bg-yellow-500 hover:bg-yellow-600 transition">
                    Activity
                  </button>

                  <button className="px-5 py-2 rounded-xl bg-red-500 hover:bg-red-600 transition">
                    Disable
                  </button>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* ================= RIGHT SIDE ================= */}
        <div className="space-y-6">

          {/* Security Alerts */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

            <h2 className="text-2xl font-bold mb-6">
              Security Alerts
            </h2>

            <div className="space-y-4">

              <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20">
                Unusual login attempt detected from unknown device.
              </div>

              <div className="p-4 rounded-2xl bg-yellow-500/10 border border-yellow-500/20">
                Pending admin access request awaiting approval.
              </div>

              <div className="p-4 rounded-2xl bg-green-500/10 border border-green-500/20">
                Firewall security successfully updated.
              </div>

            </div>

          </div>

          {/* Role Distribution */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

            <h2 className="text-2xl font-bold mb-6">
              Role Distribution
            </h2>

            <div className="space-y-5">

              <div>

                <div className="flex justify-between mb-2">

                  <span>
                    Super Admin
                  </span>

                  <span>
                    25%
                  </span>

                </div>

                <div className="w-full bg-slate-700 h-3 rounded-full">

                  <div className="bg-cyan-400 h-3 rounded-full w-[25%]"></div>

                </div>

              </div>

              <div>

                <div className="flex justify-between mb-2">

                  <span>
                    Security Admin
                  </span>

                  <span>
                    35%
                  </span>

                </div>

                <div className="w-full bg-slate-700 h-3 rounded-full">

                  <div className="bg-purple-400 h-3 rounded-full w-[35%]"></div>

                </div>

              </div>

              <div>

                <div className="flex justify-between mb-2">

                  <span>
                    Operations Admin
                  </span>

                  <span>
                    40%
                  </span>

                </div>

                <div className="w-full bg-slate-700 h-3 rounded-full">

                  <div className="bg-green-400 h-3 rounded-full w-[40%]"></div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  );
}