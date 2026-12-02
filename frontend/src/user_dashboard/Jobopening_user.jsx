export default function Jobopening_user() {

  return (

    <div className="space-y-8">

      {/* ================= HEADER ================= */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

        <div>

          <h1 className="text-4xl font-bold text-white">
            Job Openings 🚀
          </h1>

          <p className="text-slate-400 mt-2">
            Explore internal opportunities and apply for new roles.
          </p>

        </div>

        {/* Search */}
        <div className="flex gap-3">

          <input
            type="text"
            placeholder="Search jobs..."
            className="px-5 py-3 rounded-2xl bg-white/5 border border-white/10 outline-none text-white w-72"
          />

          <button className="px-6 py-3 rounded-2xl bg-cyan-500 hover:bg-cyan-600 transition">
            Search
          </button>

        </div>

      </div>

      {/* ================= FEATURED BANNER ================= */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-600 p-8 shadow-2xl">

        <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>

        <div className="relative z-10">

          <p className="text-sm uppercase tracking-widest text-slate-200">
            Featured Opportunity
          </p>

          <h2 className="text-4xl font-bold mt-3">
            Senior Full Stack Developer
          </h2>

          <p className="text-slate-200 mt-4 max-w-2xl">
            Work with enterprise applications, AI integrations,
            and modern cloud technologies in a fast-growing IT company.
          </p>

          <div className="flex gap-4 mt-6 flex-wrap">

            <span className="px-4 py-2 rounded-full bg-white/10">
              React
            </span>

            <span className="px-4 py-2 rounded-full bg-white/10">
              Django
            </span>

            <span className="px-4 py-2 rounded-full bg-white/10">
              AWS
            </span>

            <span className="px-4 py-2 rounded-full bg-white/10">
              MySQL
            </span>

          </div>

          <button className="mt-8 px-8 py-3 rounded-2xl bg-white text-black font-semibold hover:scale-105 transition duration-300">
            Apply Now
          </button>

        </div>

      </div>

      {/* ================= JOB CARDS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

        {/* Card 1 */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-105 transition duration-300">

          <div className="flex items-center justify-between mb-4">

            <span className="px-4 py-2 rounded-full bg-green-500/20 text-green-300 text-sm">
              Remote
            </span>

            <span className="text-slate-400 text-sm">
              Full Time
            </span>

          </div>

          <h2 className="text-2xl font-bold">
            React Developer
          </h2>

          <p className="text-slate-400 mt-3">
            Build responsive dashboards and enterprise frontend applications.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">

            <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 text-sm">
              React
            </span>

            <span className="px-3 py-1 rounded-full bg-purple-500/10 text-purple-300 text-sm">
              Tailwind
            </span>

            <span className="px-3 py-1 rounded-full bg-pink-500/10 text-pink-300 text-sm">
              API
            </span>

          </div>

          <div className="mt-6 flex items-center justify-between">

            <div>

              <p className="text-slate-400 text-sm">
                Salary
              </p>

              <h3 className="text-xl font-bold text-green-400">
                ₹8 LPA
              </h3>

            </div>

            <button className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-600 transition">
              Apply
            </button>

          </div>

        </div>

        {/* Card 2 */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-105 transition duration-300">

          <div className="flex items-center justify-between mb-4">

            <span className="px-4 py-2 rounded-full bg-yellow-500/20 text-yellow-300 text-sm">
              Hybrid
            </span>

            <span className="text-slate-400 text-sm">
              Full Time
            </span>

          </div>

          <h2 className="text-2xl font-bold">
            Backend Engineer
          </h2>

          <p className="text-slate-400 mt-3">
            Develop scalable backend APIs using Django and MySQL.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">

            <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-300 text-sm">
              Django
            </span>

            <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-300 text-sm">
              REST API
            </span>

            <span className="px-3 py-1 rounded-full bg-orange-500/10 text-orange-300 text-sm">
              MySQL
            </span>

          </div>

          <div className="mt-6 flex items-center justify-between">

            <div>

              <p className="text-slate-400 text-sm">
                Salary
              </p>

              <h3 className="text-xl font-bold text-green-400">
                ₹10 LPA
              </h3>

            </div>

            <button className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-600 transition">
              Apply
            </button>

          </div>

        </div>

        {/* Card 3 */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-105 transition duration-300">

          <div className="flex items-center justify-between mb-4">

            <span className="px-4 py-2 rounded-full bg-pink-500/20 text-pink-300 text-sm">
              Internship
            </span>

            <span className="text-slate-400 text-sm">
              6 Months
            </span>

          </div>

          <h2 className="text-2xl font-bold">
            AI/ML Intern
          </h2>

          <p className="text-slate-400 mt-3">
            Work on machine learning and AI automation projects.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">

            <span className="px-3 py-1 rounded-full bg-red-500/10 text-red-300 text-sm">
              Python
            </span>

            <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 text-sm">
              TensorFlow
            </span>

            <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 text-sm">
              AI
            </span>

          </div>

          <div className="mt-6 flex items-center justify-between">

            <div>

              <p className="text-slate-400 text-sm">
                Stipend
              </p>

              <h3 className="text-xl font-bold text-green-400">
                ₹25K / Month
              </h3>

            </div>

            <button className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-600 transition">
              Apply
            </button>

          </div>

        </div>

      </div>

      {/* ================= TRENDING SKILLS ================= */}
      <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">

        <h2 className="text-3xl font-bold mb-6">
          Trending Skills 🔥
        </h2>

        <div className="flex flex-wrap gap-4">

          <span className="px-5 py-3 rounded-2xl bg-cyan-500/10 text-cyan-300">
            React.js
          </span>

          <span className="px-5 py-3 rounded-2xl bg-purple-500/10 text-purple-300">
            Django REST
          </span>

          <span className="px-5 py-3 rounded-2xl bg-pink-500/10 text-pink-300">
            AI/ML
          </span>

          <span className="px-5 py-3 rounded-2xl bg-green-500/10 text-green-300">
            Cloud Computing
          </span>

          <span className="px-5 py-3 rounded-2xl bg-yellow-500/10 text-yellow-300">
            DevOps
          </span>

          <span className="px-5 py-3 rounded-2xl bg-blue-500/10 text-blue-300">
            Cyber Security
          </span>

        </div>

      </div>

    </div>

  );
}