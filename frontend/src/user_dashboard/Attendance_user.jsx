export default function Attendance_user() {

  return (

    <div className="space-y-8">

      {/* ================= HEADER ================= */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

        <div>

          <h1 className="text-4xl font-bold">
            Attendance Dashboard 📅
          </h1>

          <p className="text-slate-400 mt-2">
            Monitor your attendance, working hours, and leave records.
          </p>

        </div>

        {/* Punch Buttons */}
        <div className="flex gap-4">

          <button className="px-6 py-3 rounded-2xl bg-green-500 hover:bg-green-600 transition duration-300 shadow-lg">
            Punch In
          </button>

          <button className="px-6 py-3 rounded-2xl bg-red-500 hover:bg-red-600 transition duration-300 shadow-lg">
            Punch Out
          </button>

        </div>

      </div>

      {/* ================= SUMMARY CARDS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        {/* Attendance */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

          <p className="text-slate-400 mb-2">
            Attendance Rate
          </p>

          <h2 className="text-5xl font-bold text-cyan-400">
            96%
          </h2>

          <p className="text-green-400 mt-3 text-sm">
            Excellent Record
          </p>

        </div>

        {/* Working Hours */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

          <p className="text-slate-400 mb-2">
            Working Hours
          </p>

          <h2 className="text-5xl font-bold text-yellow-400">
            168h
          </h2>

          <p className="text-slate-300 mt-3 text-sm">
            Monthly Hours
          </p>

        </div>

        {/* Leaves */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

          <p className="text-slate-400 mb-2">
            Leaves Taken
          </p>

          <h2 className="text-5xl font-bold text-pink-400">
            3
          </h2>

          <p className="text-slate-300 mt-3 text-sm">
            Approved Leaves
          </p>

        </div>

        {/* Overtime */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

          <p className="text-slate-400 mb-2">
            Overtime
          </p>

          <h2 className="text-5xl font-bold text-green-400">
            14h
          </h2>

          <p className="text-slate-300 mt-3 text-sm">
            Additional Hours
          </p>

        </div>

      </div>

      {/* ================= MAIN GRID ================= */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* ================= ATTENDANCE RECORD ================= */}
        <div className="xl:col-span-2 bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

          <div className="flex items-center justify-between mb-6">

            <h2 className="text-3xl font-bold">
              Weekly Attendance
            </h2>

            <button className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-600 transition">
              Export
            </button>

          </div>

          <div className="space-y-5">

            {/* Monday */}
            <div className="p-5 rounded-2xl bg-slate-900/60 border border-white/10 flex items-center justify-between">

              <div>

                <h3 className="text-xl font-semibold">
                  Monday
                </h3>

                <p className="text-slate-400">
                  9:00 AM - 6:00 PM
                </p>

              </div>

              <span className="px-4 py-2 rounded-full bg-green-500/20 text-green-300">
                Present
              </span>

            </div>

            {/* Tuesday */}
            <div className="p-5 rounded-2xl bg-slate-900/60 border border-white/10 flex items-center justify-between">

              <div>

                <h3 className="text-xl font-semibold">
                  Tuesday
                </h3>

                <p className="text-slate-400">
                  9:10 AM - 6:15 PM
                </p>

              </div>

              <span className="px-4 py-2 rounded-full bg-green-500/20 text-green-300">
                Present
              </span>

            </div>

            {/* Wednesday */}
            <div className="p-5 rounded-2xl bg-slate-900/60 border border-white/10 flex items-center justify-between">

              <div>

                <h3 className="text-xl font-semibold">
                  Wednesday
                </h3>

                <p className="text-slate-400">
                  Leave Applied
                </p>

              </div>

              <span className="px-4 py-2 rounded-full bg-yellow-500/20 text-yellow-300">
                Leave
              </span>

            </div>

            {/* Thursday */}
            <div className="p-5 rounded-2xl bg-slate-900/60 border border-white/10 flex items-center justify-between">

              <div>

                <h3 className="text-xl font-semibold">
                  Thursday
                </h3>

                <p className="text-slate-400">
                  9:05 AM - 6:00 PM
                </p>

              </div>

              <span className="px-4 py-2 rounded-full bg-green-500/20 text-green-300">
                Present
              </span>

            </div>

          </div>

        </div>

        {/* ================= RIGHT SIDE ================= */}
        <div className="space-y-6">

          {/* Monthly Progress */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

            <h2 className="text-2xl font-bold mb-5">
              Monthly Progress
            </h2>

            <div className="space-y-5">

              <div>

                <div className="flex justify-between mb-2">

                  <span>
                    Attendance
                  </span>

                  <span>
                    96%
                  </span>

                </div>

                <div className="w-full bg-slate-700 h-3 rounded-full">

                  <div className="bg-cyan-400 h-3 rounded-full w-[96%]"></div>

                </div>

              </div>

              <div>

                <div className="flex justify-between mb-2">

                  <span>
                    Productivity
                  </span>

                  <span>
                    88%
                  </span>

                </div>

                <div className="w-full bg-slate-700 h-3 rounded-full">

                  <div className="bg-green-400 h-3 rounded-full w-[88%]"></div>

                </div>

              </div>

              <div>

                <div className="flex justify-between mb-2">

                  <span>
                    Punctuality
                  </span>

                  <span>
                    92%
                  </span>

                </div>

                <div className="w-full bg-slate-700 h-3 rounded-full">

                  <div className="bg-yellow-400 h-3 rounded-full w-[92%]"></div>

                </div>

              </div>

            </div>

          </div>

          {/* Leave Summary */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

            <h2 className="text-2xl font-bold mb-5">
              Leave Summary
            </h2>

            <div className="space-y-4">

              <div className="p-4 rounded-2xl bg-cyan-500/10 border border-cyan-500/20">
                Casual Leave : 5 Remaining
              </div>

              <div className="p-4 rounded-2xl bg-green-500/10 border border-green-500/20">
                Sick Leave : 2 Remaining
              </div>

              <div className="p-4 rounded-2xl bg-purple-500/10 border border-purple-500/20">
                Paid Leave : 8 Remaining
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  );
}