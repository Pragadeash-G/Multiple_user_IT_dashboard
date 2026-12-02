export default function Profile_management() {

  return (

    <div className="space-y-8">

      {/* ================= HERO PROFILE ================= */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-violet-700 via-indigo-700 to-blue-800 p-10 shadow-2xl">

        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center gap-8">

          {/* Avatar */}
          <div className="w-40 h-40 rounded-full bg-white/20 border-4 border-white/20 flex items-center justify-center text-6xl font-bold shadow-2xl">
            M
          </div>

          {/* Profile Info */}
          <div>

            <p className="uppercase tracking-[4px] text-violet-200 text-sm">
              Executive Management Profile
            </p>

            <h1 className="text-5xl font-bold mt-4">
              Management Administrator
            </h1>

            <p className="text-slate-200 mt-4 text-lg max-w-3xl leading-relaxed">
              Responsible for enterprise operations, business intelligence,
              workforce monitoring, infrastructure security,
              and company-wide executive management systems.
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-3 mt-6">

              <span className="px-4 py-2 rounded-full bg-white/10 border border-white/10">
                Enterprise Operations
              </span>

              <span className="px-4 py-2 rounded-full bg-white/10 border border-white/10">
                Security Control
              </span>

              <span className="px-4 py-2 rounded-full bg-white/10 border border-white/10">
                Business Intelligence
              </span>

              <span className="px-4 py-2 rounded-full bg-white/10 border border-white/10">
                AI Monitoring
              </span>

            </div>

          </div>

        </div>

      </div>

      {/* ================= PROFILE ANALYTICS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        {/* Experience */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-105 transition">

          <div className="flex items-center justify-between">

            <p className="text-slate-400">
              Experience
            </p>

            <span className="text-green-400">
              Senior
            </span>

          </div>

          <h2 className="text-5xl font-bold mt-5 text-cyan-400">
            12+
          </h2>

          <p className="text-slate-400 mt-4">
            Years of enterprise management experience.
          </p>

        </div>

        {/* Projects */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-105 transition">

          <div className="flex items-center justify-between">

            <p className="text-slate-400">
              Projects Managed
            </p>

            <span className="text-green-400">
              Successful
            </span>

          </div>

          <h2 className="text-5xl font-bold mt-5 text-green-400">
            148
          </h2>

          <p className="text-slate-400 mt-4">
            Enterprise projects successfully monitored.
          </p>

        </div>

        {/* Teams */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-105 transition">

          <div className="flex items-center justify-between">

            <p className="text-slate-400">
              Teams Controlled
            </p>

            <span className="text-green-400">
              Active
            </span>

          </div>

          <h2 className="text-5xl font-bold mt-5 text-yellow-400">
            18
          </h2>

          <p className="text-slate-400 mt-4">
            Workforce and department management teams.
          </p>

        </div>

        {/* Security */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-105 transition">

          <div className="flex items-center justify-between">

            <p className="text-slate-400">
              Security Clearance
            </p>

            <span className="text-green-400">
              Verified
            </span>

          </div>

          <h2 className="text-5xl font-bold mt-5 text-purple-400">
            MAX
          </h2>

          <p className="text-slate-400 mt-4">
            Highest enterprise access authorization.
          </p>

        </div>

      </div>

      {/* ================= MAIN GRID ================= */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* ================= EXECUTIVE DETAILS ================= */}
        <div className="xl:col-span-2 bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 mb-8">

            <div>

              <h2 className="text-3xl font-bold">
                Executive Information
              </h2>

              <p className="text-slate-400 mt-2">
                Enterprise profile and organization details.
              </p>

            </div>

            <button className="px-6 py-3 rounded-2xl bg-violet-500 hover:bg-violet-600 transition">
              Edit Profile
            </button>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Full Name */}
            <div>

              <p className="text-slate-400 mb-2">
                Full Name
              </p>

              <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/10">
                Enterprise Management Administrator
              </div>

            </div>

            {/* Email */}
            <div>

              <p className="text-slate-400 mb-2">
                Official Email
              </p>

              <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/10">
                management@company.com
              </div>

            </div>

            {/* Department */}
            <div>

              <p className="text-slate-400 mb-2">
                Department
              </p>

              <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/10">
                Executive Operations
              </div>

            </div>

            {/* Employee ID */}
            <div>

              <p className="text-slate-400 mb-2">
                Executive ID
              </p>

              <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/10">
                MNG-EXE-2026
              </div>

            </div>

            {/* Contact */}
            <div>

              <p className="text-slate-400 mb-2">
                Contact Number
              </p>

              <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/10">
                +91 9876543210
              </div>

            </div>

            {/* Location */}
            <div>

              <p className="text-slate-400 mb-2">
                Headquarters
              </p>

              <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/10">
                Chennai, India
              </div>

            </div>

          </div>

        </div>

        {/* ================= RIGHT SIDE ================= */}
        <div className="space-y-6">

          {/* Executive Skills */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

            <h2 className="text-2xl font-bold mb-6">
              Executive Expertise
            </h2>

            <div className="space-y-5">

              {/* Leadership */}
              <div>

                <div className="flex justify-between mb-2">

                  <span>
                    Leadership
                  </span>

                  <span>
                    98%
                  </span>

                </div>

                <div className="w-full bg-slate-700 h-3 rounded-full">

                  <div className="bg-violet-400 h-3 rounded-full w-[98%]"></div>

                </div>

              </div>

              {/* Security */}
              <div>

                <div className="flex justify-between mb-2">

                  <span>
                    Security Operations
                  </span>

                  <span>
                    95%
                  </span>

                </div>

                <div className="w-full bg-slate-700 h-3 rounded-full">

                  <div className="bg-cyan-400 h-3 rounded-full w-[95%]"></div>

                </div>

              </div>

              {/* Business */}
              <div>

                <div className="flex justify-between mb-2">

                  <span>
                    Business Intelligence
                  </span>

                  <span>
                    92%
                  </span>

                </div>

                <div className="w-full bg-slate-700 h-3 rounded-full">

                  <div className="bg-green-400 h-3 rounded-full w-[92%]"></div>

                </div>

              </div>

            </div>

          </div>

          {/* Executive Notes */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

            <h2 className="text-2xl font-bold mb-6">
              Executive Notes
            </h2>

            <div className="space-y-4">

              <div className="p-4 rounded-2xl bg-cyan-500/10 border border-cyan-500/20">
                Enterprise infrastructure upgrade planned for Q3.
              </div>

              <div className="p-4 rounded-2xl bg-green-500/10 border border-green-500/20">
                Workforce productivity exceeded company expectations.
              </div>

              <div className="p-4 rounded-2xl bg-yellow-500/10 border border-yellow-500/20">
                Security audit scheduled for next operational cycle.
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* ================= EXECUTIVE TIMELINE ================= */}
      <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">

        <h2 className="text-3xl font-bold mb-8">
          Executive Activity Timeline
        </h2>

        <div className="space-y-6">

          {/* Activity */}
          <div className="border-l-4 border-violet-500 pl-6">

            <h3 className="text-2xl font-semibold">
              Enterprise Security Review Completed
            </h3>

            <p className="text-violet-400 mt-1">
              Today • 09:45 AM
            </p>

            <p className="text-slate-400 mt-3">
              Successfully reviewed cybersecurity infrastructure
              and approved enterprise security enhancements.
            </p>

          </div>

          {/* Activity */}
          <div className="border-l-4 border-cyan-500 pl-6">

            <h3 className="text-2xl font-semibold">
              Workforce Expansion Approved
            </h3>

            <p className="text-cyan-400 mt-1">
              Yesterday • 04:20 PM
            </p>

            <p className="text-slate-400 mt-3">
              Approved new employee recruitment for AI
              and enterprise cloud infrastructure departments.
            </p>

          </div>

          {/* Activity */}
          <div className="border-l-4 border-green-500 pl-6">

            <h3 className="text-2xl font-semibold">
              Quarterly Revenue Milestone Achieved
            </h3>

            <p className="text-green-400 mt-1">
              Last Week
            </p>

            <p className="text-slate-400 mt-3">
              Company revenue growth exceeded projected targets
              for the current financial quarter.
            </p>

          </div>

        </div>

      </div>

    </div>

  );
}