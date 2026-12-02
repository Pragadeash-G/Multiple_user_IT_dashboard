export default function Profile_user() {

  return (

    <div className="space-y-8">

      {/* ================= PROFILE HERO ================= */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-cyan-600 via-blue-700 to-indigo-700 p-8 shadow-2xl">

        <div className="absolute top-0 right-0 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center gap-8">

          {/* Avatar */}
          <div className="w-36 h-36 rounded-full bg-white/20 border-4 border-white/30 flex items-center justify-center text-5xl font-bold">
            P
          </div>

          {/* User Info */}
          <div>

            <h1 className="text-4xl font-bold">
              Pragadeash
            </h1>

            <p className="text-slate-200 mt-2 text-lg">
              Full Stack Developer
            </p>

            <div className="flex flex-wrap gap-3 mt-5">

              <span className="px-4 py-2 rounded-full bg-white/10">
                React.js
              </span>

              <span className="px-4 py-2 rounded-full bg-white/10">
                Django
              </span>

              <span className="px-4 py-2 rounded-full bg-white/10">
                MySQL
              </span>

              <span className="px-4 py-2 rounded-full bg-white/10">
                AI Integration
              </span>

            </div>

          </div>

        </div>

      </div>

      {/* ================= PROFILE STATS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

          <p className="text-slate-400 mb-2">
            Experience
          </p>

          <h2 className="text-5xl font-bold text-cyan-400">
            3+
          </h2>

          <p className="text-slate-300 mt-3">
            Years Experience
          </p>

        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

          <p className="text-slate-400 mb-2">
            Projects
          </p>

          <h2 className="text-5xl font-bold text-green-400">
            24
          </h2>

          <p className="text-slate-300 mt-3">
            Completed Projects
          </p>

        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

          <p className="text-slate-400 mb-2">
            Performance
          </p>

          <h2 className="text-5xl font-bold text-yellow-400">
            A+
          </h2>

          <p className="text-slate-300 mt-3">
            Employee Rating
          </p>

        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

          <p className="text-slate-400 mb-2">
            Certifications
          </p>

          <h2 className="text-5xl font-bold text-purple-400">
            8
          </h2>

          <p className="text-slate-300 mt-3">
            Technical Certifications
          </p>

        </div>

      </div>

      {/* ================= MAIN GRID ================= */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* ================= PERSONAL DETAILS ================= */}
        <div className="xl:col-span-2 bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">

          <div className="flex items-center justify-between mb-8">

            <h2 className="text-3xl font-bold">
              Personal Information
            </h2>

            <button className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-600 transition">
              Edit Profile
            </button>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div>

              <p className="text-slate-400 mb-2">
                Full Name
              </p>

              <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/10">
                Pragadeash
              </div>

            </div>

            <div>

              <p className="text-slate-400 mb-2">
                Email Address
              </p>

              <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/10">
                praga@admin.com
              </div>

            </div>

            <div>

              <p className="text-slate-400 mb-2">
                Phone Number
              </p>

              <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/10">
                +91 9876543210
              </div>

            </div>

            <div>

              <p className="text-slate-400 mb-2">
                Department
              </p>

              <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/10">
                Software Development
              </div>

            </div>

            <div>

              <p className="text-slate-400 mb-2">
                Employee ID
              </p>

              <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/10">
                EMP1024
              </div>

            </div>

            <div>

              <p className="text-slate-400 mb-2">
                Location
              </p>

              <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/10">
                Chennai, India
              </div>

            </div>

          </div>

        </div>

        {/* ================= RIGHT SIDE ================= */}
        <div className="space-y-6">

          {/* Resume Upload */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

            <h2 className="text-2xl font-bold mb-5">
              Resume Upload
            </h2>

            <div className="border-2 border-dashed border-cyan-500/30 rounded-3xl p-8 text-center">

              <p className="text-slate-300 mb-4">
                Upload Updated Resume
              </p>

              <input
                type="file"
                className="text-sm text-slate-300"
              />

            </div>

          </div>

          {/* Skills */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

            <h2 className="text-2xl font-bold mb-5">
              Technical Skills
            </h2>

            <div className="space-y-5">

              {/* React */}
              <div>

                <div className="flex justify-between mb-2">

                  <span>
                    React.js
                  </span>

                  <span>
                    95%
                  </span>

                </div>

                <div className="w-full bg-slate-700 h-3 rounded-full">

                  <div className="bg-cyan-400 h-3 rounded-full w-[95%]"></div>

                </div>

              </div>

              {/* Django */}
              <div>

                <div className="flex justify-between mb-2">

                  <span>
                    Django
                  </span>

                  <span>
                    90%
                  </span>

                </div>

                <div className="w-full bg-slate-700 h-3 rounded-full">

                  <div className="bg-green-400 h-3 rounded-full w-[90%]"></div>

                </div>

              </div>

              {/* MySQL */}
              <div>

                <div className="flex justify-between mb-2">

                  <span>
                    MySQL
                  </span>

                  <span>
                    88%
                  </span>

                </div>

                <div className="w-full bg-slate-700 h-3 rounded-full">

                  <div className="bg-yellow-400 h-3 rounded-full w-[88%]"></div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* ================= EXPERIENCE ================= */}
      <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">

        <h2 className="text-3xl font-bold mb-8">
          Experience Timeline
        </h2>

        <div className="space-y-6">

          <div className="border-l-4 border-cyan-500 pl-6">

            <h3 className="text-2xl font-semibold">
              Senior Full Stack Developer
            </h3>

            <p className="text-cyan-400 mt-1">
              MAYLA Technologies • 2024 - Present
            </p>

            <p className="text-slate-400 mt-3">
              Working on enterprise dashboard systems,
              AI integration, and cloud-based applications.
            </p>

          </div>

          <div className="border-l-4 border-purple-500 pl-6">

            <h3 className="text-2xl font-semibold">
              Frontend Developer
            </h3>

            <p className="text-purple-400 mt-1">
              Tech Solution Pvt Ltd • 2022 - 2024
            </p>

            <p className="text-slate-400 mt-3">
              Developed responsive web applications using
              React.js and Tailwind CSS.
            </p>

          </div>

        </div>

      </div>

    </div>

  );
}