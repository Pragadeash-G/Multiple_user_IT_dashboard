export default function Communication_admin() {

  return (

    <>

      {/* ================= HEADER ================= */}
      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6 mb-8">

        <div>

          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent">
            Communication Center
          </h1>

          <p className="text-slate-400 mt-3 text-base">
            Manage company communication, announcements, team chats, and notifications.
          </p>

        </div>

        {/* Actions */}
        <div className="flex items-center gap-4 flex-wrap">

          <input
            type="text"
            placeholder="Search conversations..."
            className="px-5 py-3 w-full md:w-80 rounded-2xl bg-white/10 border border-white/10 outline-none focus:ring-2 focus:ring-cyan-400"
          />

          <button className="px-6 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:scale-[1.03] transition duration-300 shadow-lg shadow-cyan-500/20">
            + New Message
          </button>

        </div>

      </div>

      {/* ================= TOP ANALYTICS ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">

        {/* Messages */}
        <div className="relative overflow-hidden bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-lg hover:scale-[1.02] transition duration-300">

          <div className="absolute -top-5 -right-5 w-28 h-28 bg-cyan-500/20 rounded-full blur-2xl"></div>

          <p className="text-slate-400 text-sm">
            Messages Today
          </p>

          <h1 className="text-5xl font-bold mt-4">
            342
          </h1>

          <p className="text-cyan-400 mt-3 text-sm">
            Active Communication
          </p>

        </div>

        {/* Announcements */}
        <div className="relative overflow-hidden bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-lg hover:scale-[1.02] transition duration-300">

          <div className="absolute -bottom-5 -left-5 w-28 h-28 bg-purple-500/20 rounded-full blur-2xl"></div>

          <p className="text-slate-400 text-sm">
            Announcements
          </p>

          <h1 className="text-5xl font-bold mt-4">
            18
          </h1>

          <p className="text-purple-400 mt-3 text-sm">
            Company Updates
          </p>

        </div>

        {/* Online */}
        <div className="relative overflow-hidden bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-lg hover:scale-[1.02] transition duration-300">

          <div className="absolute -top-5 -left-5 w-28 h-28 bg-green-500/20 rounded-full blur-2xl"></div>

          <p className="text-slate-400 text-sm">
            Online Employees
          </p>

          <h1 className="text-5xl font-bold mt-4">
            96
          </h1>

          <p className="text-green-400 mt-3 text-sm">
            Currently Active
          </p>

        </div>

        {/* Notifications */}
        <div className="relative overflow-hidden bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-lg hover:scale-[1.02] transition duration-300">

          <div className="absolute -bottom-5 -right-5 w-28 h-28 bg-red-500/20 rounded-full blur-2xl"></div>

          <p className="text-slate-400 text-sm">
            Pending Notifications
          </p>

          <h1 className="text-5xl font-bold mt-4">
            12
          </h1>

          <p className="text-red-400 mt-3 text-sm">
            Needs Attention
          </p>

        </div>

      </div>

      {/* ================= MAIN GRID ================= */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 mb-8">

        {/* CONTACTS */}
        <div className="xl:col-span-1 bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-5 shadow-lg">

          <div className="flex items-center justify-between mb-6">

            <h2 className="text-2xl font-bold">
              Team Chat
            </h2>

            <button className="w-10 h-10 rounded-xl bg-cyan-500 hover:bg-cyan-400 transition duration-300">
              +
            </button>

          </div>

          <div className="space-y-4">

            <div className="flex items-center gap-4 p-4 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 hover:bg-cyan-500/20 transition duration-300 cursor-pointer">

              <div className="relative">

                <div className="w-14 h-14 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-500"></div>

                <div className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-green-400 border-2 border-slate-900"></div>

              </div>

              <div>

                <h3 className="font-semibold">
                  Frontend Team
                </h3>

                <p className="text-slate-400 text-sm">
                  8 members online
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* CHAT */}
        <div className="xl:col-span-2 bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-5 shadow-lg flex flex-col">

          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-5 mb-5">

            <div className="flex items-center gap-4">

              <div className="relative">

                <div className="w-14 h-14 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-500"></div>

                <div className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-green-400 border-2 border-slate-900"></div>

              </div>

              <div>

                <h2 className="text-xl font-bold">
                  Frontend Team
                </h2>

                <p className="text-green-400 text-sm">
                  Online Now
                </p>

              </div>

            </div>

            <button className="px-5 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-400 transition duration-300">
              Team Meeting
            </button>

          </div>

          {/* Messages */}
          <div className="flex-1 space-y-5 overflow-y-auto pr-2">

            <div className="flex items-start gap-3">

              <div className="w-12 h-12 rounded-full bg-cyan-500"></div>

              <div className="max-w-md bg-white/5 rounded-2xl p-4 border border-white/5">

                <h3 className="font-semibold">
                  John Doe
                </h3>

                <p className="text-slate-300 mt-2">
                  Dashboard UI development completed successfully.
                </p>

                <p className="text-xs text-slate-500 mt-3">
                  09:15 AM
                </p>

              </div>

            </div>

            <div className="flex items-start justify-end gap-3">

              <div className="max-w-md bg-cyan-500/20 rounded-2xl p-4 border border-cyan-500/20">

                <h3 className="font-semibold text-cyan-400">
                  Admin
                </h3>

                <p className="text-slate-200 mt-2">
                  Great work. Start API integration by today evening.
                </p>

                <p className="text-xs text-slate-500 mt-3">
                  09:20 AM
                </p>

              </div>

              <div className="w-12 h-12 rounded-full bg-indigo-500"></div>

            </div>

          </div>

          {/* Input */}
          <div className="mt-6 flex items-center gap-4">

            <input
              type="text"
              placeholder="Type your message..."
              className="flex-1 px-5 py-4 rounded-2xl bg-white/10 border border-white/10 outline-none focus:ring-2 focus:ring-cyan-400"
            />

            <button className="px-6 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:scale-[1.03] transition duration-300 shadow-lg shadow-cyan-500/20">
              Send
            </button>

          </div>

        </div>

        {/* ANNOUNCEMENTS */}
        <div className="xl:col-span-1 bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-5 shadow-lg">

          <div className="flex items-center justify-between mb-6">

            <h2 className="text-2xl font-bold">
              Announcements
            </h2>

            <button className="px-4 py-2 rounded-xl bg-purple-500 hover:bg-purple-400 transition duration-300">
              Post
            </button>

          </div>

          <div className="space-y-5">

            <div className="bg-purple-500/10 border border-purple-500/20 rounded-2xl p-5">

              <div className="flex items-center justify-between mb-3">

                <h3 className="font-semibold">
                  Monthly Meeting
                </h3>

                <span className="text-xs text-purple-400">
                  Important
                </span>

              </div>

              <p className="text-slate-300 text-sm">
                Company-wide meeting scheduled for Friday at 10:00 AM.
              </p>

            </div>

          </div>

        </div>

      </div>

      {/* ================= LOWER GRID ================= */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* Notifications */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-lg">

          <div className="flex items-center justify-between mb-6">

            <h2 className="text-2xl font-bold">
              Recent Notifications
            </h2>

            <button className="px-4 py-2 rounded-xl bg-red-500 hover:bg-red-400 transition duration-300">
              Clear All
            </button>

          </div>

          <div className="space-y-4">

            <div className="bg-white/5 rounded-2xl p-4 flex items-center justify-between">

              <div>

                <h3 className="font-semibold">
                  New Task Assigned
                </h3>

                <p className="text-slate-400 text-sm mt-1">
                  Backend Team received a new API task.
                </p>

              </div>

              <span className="text-cyan-400 text-sm">
                2 min ago
              </span>

            </div>

          </div>

        </div>

        {/* Activity */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-lg">

          <div className="flex items-center justify-between mb-6">

            <h2 className="text-2xl font-bold">
              Communication Activity
            </h2>

            <button className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 transition duration-300">
              Live
            </button>

          </div>

          <div className="space-y-6">

            <div className="flex gap-4">

              <div className="w-4 h-4 rounded-full bg-cyan-400 mt-2"></div>

              <div>

                <h3 className="font-semibold">
                  New Team Created
                </h3>

                <p className="text-slate-400 text-sm mt-1">
                  Frontend AI Team added by admin.
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </>

  );
}