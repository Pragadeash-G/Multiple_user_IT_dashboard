export default function Security_control() {

  return (

    <div className="space-y-8">

      {/* ================= HERO SECTION ================= */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-red-700 via-rose-700 to-pink-800 p-10 shadow-2xl">

        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">

          <div>

            <p className="uppercase tracking-[4px] text-red-200 text-sm">
              Enterprise Security Operations
            </p>

            <h1 className="text-5xl font-bold mt-4 leading-tight">
              Security Control
              <br />
              & Threat Monitoring 🔒
            </h1>

            <p className="text-slate-200 mt-6 max-w-3xl text-lg leading-relaxed">
              Monitor enterprise infrastructure security,
              detect cyber threats, analyze suspicious activities,
              and manage company-wide protection systems
              in real time.
            </p>

          </div>

          {/* Security Overview */}
          <div className="grid grid-cols-2 gap-4">

            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/10">

              <p className="text-slate-300 text-sm">
                Threat Alerts
              </p>

              <h2 className="text-3xl font-bold mt-3 text-red-300">
                3
              </h2>

            </div>

            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/10">

              <p className="text-slate-300 text-sm">
                Firewall Status
              </p>

              <h2 className="text-3xl font-bold mt-3 text-green-300">
                Active
              </h2>

            </div>

            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/10">

              <p className="text-slate-300 text-sm">
                Protected Servers
              </p>

              <h2 className="text-3xl font-bold mt-3">
                48
              </h2>

            </div>

            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/10">

              <p className="text-slate-300 text-sm">
                Security Health
              </p>

              <h2 className="text-3xl font-bold mt-3 text-cyan-300">
                99%
              </h2>

            </div>

          </div>

        </div>

      </div>

      {/* ================= SECURITY ANALYTICS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        {/* Threat Detection */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-105 transition">

          <div className="flex items-center justify-between">

            <p className="text-slate-400">
              Threat Detection
            </p>

            <span className="text-green-400">
              Stable
            </span>

          </div>

          <h2 className="text-5xl font-bold mt-5 text-red-400">
            98%
          </h2>

          <p className="text-slate-400 mt-4">
            AI-powered threat identification efficiency.
          </p>

        </div>

        {/* Access Security */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-105 transition">

          <div className="flex items-center justify-between">

            <p className="text-slate-400">
              Access Protection
            </p>

            <span className="text-green-400">
              Secured
            </span>

          </div>

          <h2 className="text-5xl font-bold mt-5 text-cyan-400">
            96%
          </h2>

          <p className="text-slate-400 mt-4">
            Authentication and access management security.
          </p>

        </div>

        {/* Firewall */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-105 transition">

          <div className="flex items-center justify-between">

            <p className="text-slate-400">
              Firewall Integrity
            </p>

            <span className="text-green-400">
              Protected
            </span>

          </div>

          <h2 className="text-5xl font-bold mt-5 text-green-400">
            99%
          </h2>

          <p className="text-slate-400 mt-4">
            Enterprise firewall and intrusion protection level.
          </p>

        </div>

        {/* Backup */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-105 transition">

          <div className="flex items-center justify-between">

            <p className="text-slate-400">
              Backup Systems
            </p>

            <span className="text-green-400">
              Synced
            </span>

          </div>

          <h2 className="text-5xl font-bold mt-5 text-purple-400">
            100%
          </h2>

          <p className="text-slate-400 mt-4">
            Secure cloud backup and disaster recovery systems.
          </p>

        </div>

      </div>

      {/* ================= MAIN GRID ================= */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* ================= LIVE SECURITY MONITOR ================= */}
        <div className="xl:col-span-2 bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 mb-8">

            <div>

              <h2 className="text-3xl font-bold">
                Live Security Monitoring
              </h2>

              <p className="text-slate-400 mt-2">
                Enterprise cybersecurity monitoring and threat analysis.
              </p>

            </div>

            <button className="px-6 py-3 rounded-2xl bg-red-500 hover:bg-red-600 transition">
              Security Scan
            </button>

          </div>

          <div className="space-y-6">

            {/* Threat */}
            <div className="p-6 rounded-3xl bg-slate-900/60 border border-red-500/20">

              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

                <div>

                  <div className="flex gap-3 flex-wrap mb-4">

                    <span className="px-3 py-1 rounded-full bg-red-500/10 text-red-300 text-sm">
                      Critical Threat
                    </span>

                    <span className="px-3 py-1 rounded-full bg-yellow-500/10 text-yellow-300 text-sm">
                      Investigating
                    </span>

                  </div>

                  <h3 className="text-3xl font-semibold">
                    Unauthorized Login Attempt
                  </h3>

                  <p className="text-slate-400 mt-3 leading-relaxed">
                    Multiple failed login attempts detected from
                    suspicious IP address targeting administrator accounts.
                  </p>

                </div>

                <div className="text-right">

                  <p className="text-slate-400">
                    Risk Level
                  </p>

                  <h3 className="text-2xl font-bold mt-2 text-red-400">
                    HIGH
                  </h3>

                </div>

              </div>

            </div>

            {/* Threat */}
            <div className="p-6 rounded-3xl bg-slate-900/60 border border-green-500/20">

              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

                <div>

                  <div className="flex gap-3 flex-wrap mb-4">

                    <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-300 text-sm">
                      Firewall Active
                    </span>

                    <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 text-sm">
                      Protected
                    </span>

                  </div>

                  <h3 className="text-3xl font-semibold">
                    Network Security Protection
                  </h3>

                  <p className="text-slate-400 mt-3 leading-relaxed">
                    Enterprise firewall successfully blocked
                    malicious incoming traffic and protected servers.
                  </p>

                </div>

                <div className="text-right">

                  <p className="text-slate-400">
                    Status
                  </p>

                  <h3 className="text-2xl font-bold mt-2 text-green-400">
                    SAFE
                  </h3>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* ================= RIGHT SIDE ================= */}
        <div className="space-y-6">

          {/* Server Security */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

            <h2 className="text-2xl font-bold mb-6">
              Server Protection
            </h2>

            <div className="space-y-5">

              <div>

                <div className="flex justify-between mb-2">

                  <span>
                    API Security
                  </span>

                  <span>
                    98%
                  </span>

                </div>

                <div className="w-full bg-slate-700 h-3 rounded-full">

                  <div className="bg-red-400 h-3 rounded-full w-[98%]"></div>

                </div>

              </div>

              <div>

                <div className="flex justify-between mb-2">

                  <span>
                    Database Security
                  </span>

                  <span>
                    95%
                  </span>

                </div>

                <div className="w-full bg-slate-700 h-3 rounded-full">

                  <div className="bg-cyan-400 h-3 rounded-full w-[95%]"></div>

                </div>

              </div>

              <div>

                <div className="flex justify-between mb-2">

                  <span>
                    Cloud Infrastructure
                  </span>

                  <span>
                    99%
                  </span>

                </div>

                <div className="w-full bg-slate-700 h-3 rounded-full">

                  <div className="bg-green-400 h-3 rounded-full w-[99%]"></div>

                </div>

              </div>

            </div>

          </div>

          {/* Security Alerts */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

            <h2 className="text-2xl font-bold mb-6">
              Security Alerts
            </h2>

            <div className="space-y-4">

              <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20">
                Suspicious access detected from external network.
              </div>

              <div className="p-4 rounded-2xl bg-yellow-500/10 border border-yellow-500/20">
                Password expiration required for 12 users.
              </div>

              <div className="p-4 rounded-2xl bg-green-500/10 border border-green-500/20">
                Backup systems completed successfully.
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  );
}