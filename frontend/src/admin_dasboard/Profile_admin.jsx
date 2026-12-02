export default function Profile_admin() {

  return (

    <>

      {/* ================= HEADER ================= */}
      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6 mb-8">

        <div>

          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent">
            Admin Profile Center
          </h1>

          <p className="text-slate-400 mt-3 text-base">
            Manage personal information, security settings, account activity, and system access.
          </p>

        </div>

        {/* Actions */}
        <div className="flex items-center gap-4 flex-wrap">

          <button className="px-6 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:scale-[1.03] transition duration-300 shadow-lg shadow-cyan-500/20">
            Edit Profile
          </button>

          <button className="px-6 py-3 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-600 hover:scale-[1.03] transition duration-300 shadow-lg shadow-purple-500/20">
            Security Settings
          </button>

        </div>

      </div>

      {/* ================= PROFILE OVERVIEW ================= */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">

        {/* PROFILE CARD */}
        <div className="xl:col-span-1 bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-lg relative overflow-hidden">

          <div className="absolute -top-10 -right-10 w-40 h-40 bg-cyan-500/20 rounded-full blur-3xl"></div>

          <div className="flex flex-col items-center text-center relative z-10">

            <div className="w-36 h-36 rounded-full bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-500 p-1 shadow-2xl shadow-cyan-500/30">

              <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-5xl font-bold">
                A
              </div>

            </div>

            <h2 className="text-3xl font-bold mt-6">
              Pragadeash G
            </h2>

            <p className="text-cyan-400 mt-2">
              System Administrator
            </p>

            <p className="text-slate-400 mt-4 text-sm leading-relaxed">
              Responsible for managing company systems, employee monitoring,
              security operations, and enterprise-level administration.
            </p>

            <div className="mt-6 flex items-center gap-3 bg-green-500/10 border border-green-500/20 px-5 py-3 rounded-2xl">

              <div className="w-3 h-3 rounded-full bg-green-400"></div>

              <span className="text-green-400 text-sm">
                Active Session
              </span>

            </div>

          </div>

        </div>

        {/* PROFILE DETAILS */}
        <div className="xl:col-span-2 bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-lg">

          <div className="flex items-center justify-between mb-8">

            <div>

              <h2 className="text-3xl font-bold">
                Personal Information
              </h2>

              <p className="text-slate-400 mt-2">
                Update and manage administrator profile details.
              </p>

            </div>

            <button className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 transition duration-300">
              Save Changes
            </button>

          </div>

          {/* Form */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div>

              <label className="block text-slate-400 mb-2 text-sm">
                Full Name
              </label>

              <input
                type="text"
                defaultValue="Pragadeash G"
                className="w-full px-5 py-4 rounded-2xl bg-white/10 border border-white/10 outline-none focus:ring-2 focus:ring-cyan-400"
              />

            </div>

            <div>

              <label className="block text-slate-400 mb-2 text-sm">
                Email Address
              </label>

              <input
                type="email"
                defaultValue="admin@company.com"
                className="w-full px-5 py-4 rounded-2xl bg-white/10 border border-white/10 outline-none focus:ring-2 focus:ring-cyan-400"
              />

            </div>

            <div>

              <label className="block text-slate-400 mb-2 text-sm">
                Phone Number
              </label>

              <input
                type="text"
                defaultValue="+91 9876543210"
                className="w-full px-5 py-4 rounded-2xl bg-white/10 border border-white/10 outline-none focus:ring-2 focus:ring-cyan-400"
              />

            </div>

            <div>

              <label className="block text-slate-400 mb-2 text-sm">
                Department
              </label>

              <input
                type="text"
                defaultValue="Administration"
                className="w-full px-5 py-4 rounded-2xl bg-white/10 border border-white/10 outline-none focus:ring-2 focus:ring-cyan-400"
              />

            </div>

            <div>

              <label className="block text-slate-400 mb-2 text-sm">
                Role
              </label>

              <input
                type="text"
                defaultValue="Senior System Administrator"
                className="w-full px-5 py-4 rounded-2xl bg-white/10 border border-white/10 outline-none focus:ring-2 focus:ring-cyan-400"
              />

            </div>

            <div>

              <label className="block text-slate-400 mb-2 text-sm">
                Office Location
              </label>

              <input
                type="text"
                defaultValue="Chennai, India"
                className="w-full px-5 py-4 rounded-2xl bg-white/10 border border-white/10 outline-none focus:ring-2 focus:ring-cyan-400"
              />

            </div>

          </div>

        </div>

      </div>

      {/* ================= LOWER GRID ================= */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* SECURITY */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-lg">

          <div className="flex items-center justify-between mb-6">

            <h2 className="text-2xl font-bold">
              Security
            </h2>

            <button className="px-4 py-2 rounded-xl bg-red-500 hover:bg-red-400 transition duration-300">
              Protected
            </button>

          </div>

          <div className="space-y-5">

            <div className="bg-white/5 rounded-2xl p-5">

              <div className="flex items-center justify-between">

                <div>

                  <h3 className="font-semibold">
                    Password
                  </h3>

                  <p className="text-slate-400 text-sm mt-1">
                    Last changed 14 days ago
                  </p>

                </div>

                <button className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 transition duration-300 text-sm">
                  Update
                </button>

              </div>

            </div>

          </div>

        </div>

        {/* ACTIVITY */}
        <div className="xl:col-span-2 bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-lg">

          <div className="flex items-center justify-between mb-8">

            <div>

              <h2 className="text-3xl font-bold">
                Account Activity
              </h2>

              <p className="text-slate-400 mt-2">
                Monitor administrator actions and recent activities.
              </p>

            </div>

            <button className="px-5 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-400 transition duration-300">
              View Logs
            </button>

          </div>

          <div className="space-y-8">

            <div className="flex gap-5">

              <div className="flex flex-col items-center">

                <div className="w-5 h-5 rounded-full bg-cyan-400"></div>

              </div>

              <div>

                <h3 className="font-semibold text-lg">
                  Login Successful
                </h3>

                <p className="text-slate-400 mt-2 text-sm">
                  Logged into the management system from Chrome browser.
                </p>

                <p className="text-cyan-400 mt-3 text-sm">
                  Today • 09:10 AM
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </>

  );
}