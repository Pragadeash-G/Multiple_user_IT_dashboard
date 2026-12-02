import { useNavigate } from "react-router-dom";
export default function User_form() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white p-6 md:p-10">

      {/* Header */}
      <div className="mb-10">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent">
          Employee Registration Form
        </h1>

        <p className="text-slate-400 mt-3 text-base">
          Add employee details for company management and project allocation.
        </p>
      </div>

      {/* Form Container */}
      <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-10 shadow-2xl">

        <form className="space-y-10">

          {/* ================= PERSONAL INFORMATION ================= */}
          <div>

            <h2 className="text-2xl font-semibold mb-6 text-cyan-400">
              Personal Information
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* Full Name */}
              <div>
                <label className="block text-slate-300 mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  placeholder="Enter full name"
                  className="w-full px-4 py-3 rounded-2xl bg-slate-900/70 border border-slate-700 outline-none focus:ring-2 focus:ring-cyan-400 placeholder-slate-500"
                />
              </div>

              {/* Employee ID */}
              <div>
                <label className="block text-slate-300 mb-2">
                  Employee ID
                </label>

                <input
                  type="text"
                  placeholder="EMP001"
                  className="w-full px-4 py-3 rounded-2xl bg-slate-900/70 border border-slate-700 outline-none focus:ring-2 focus:ring-cyan-400 placeholder-slate-500"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-slate-300 mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="employee@example.com"
                  className="w-full px-4 py-3 rounded-2xl bg-slate-900/70 border border-slate-700 outline-none focus:ring-2 focus:ring-cyan-400 placeholder-slate-500"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-slate-300 mb-2">
                  Phone Number
                </label>

                <input
                  type="tel"
                  placeholder="Enter phone number"
                  className="w-full px-4 py-3 rounded-2xl bg-slate-900/70 border border-slate-700 outline-none focus:ring-2 focus:ring-cyan-400 placeholder-slate-500"
                />
              </div>

              {/* Date of Birth */}
              <div>
                <label className="block text-slate-300 mb-2">
                  Date of Birth
                </label>

                <input
                  type="date"
                  className="w-full px-4 py-3 rounded-2xl bg-slate-900/70 border border-slate-700 outline-none focus:ring-2 focus:ring-cyan-400"
                />
              </div>

              {/* Gender */}
              <div>
                <label className="block text-slate-300 mb-2">
                  Gender
                </label>

                <select className="w-full px-4 py-3 rounded-2xl bg-slate-900/70 border border-slate-700 outline-none focus:ring-2 focus:ring-cyan-400">
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>

            </div>

          </div>

          {/* ================= COMPANY INFORMATION ================= */}
          <div>

            <h2 className="text-2xl font-semibold mb-6 text-indigo-400">
              Company Information
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* Department */}
              <div>
                <label className="block text-slate-300 mb-2">
                  Department
                </label>

                <select className="w-full px-4 py-3 rounded-2xl bg-slate-900/70 border border-slate-700 outline-none focus:ring-2 focus:ring-indigo-400">
                  <option>Frontend Development</option>
                  <option>Backend Development</option>
                  <option>UI/UX Design</option>
                  <option>Testing</option>
                  <option>Cloud Computing</option>
                </select>
              </div>

              {/* Designation */}
              <div>
                <label className="block text-slate-300 mb-2">
                  Designation
                </label>

                <input
                  type="text"
                  placeholder="Software Developer"
                  className="w-full px-4 py-3 rounded-2xl bg-slate-900/70 border border-slate-700 outline-none focus:ring-2 focus:ring-indigo-400 placeholder-slate-500"
                />
              </div>

              {/* Joining Date */}
              <div>
                <label className="block text-slate-300 mb-2">
                  Joining Date
                </label>

                <input
                  type="date"
                  className="w-full px-4 py-3 rounded-2xl bg-slate-900/70 border border-slate-700 outline-none focus:ring-2 focus:ring-indigo-400"
                />
              </div>

              {/* Employment Type */}
              <div>
                <label className="block text-slate-300 mb-2">
                  Employment Type
                </label>

                <select className="w-full px-4 py-3 rounded-2xl bg-slate-900/70 border border-slate-700 outline-none focus:ring-2 focus:ring-indigo-400">
                  <option>Full Time</option>
                  <option>Intern</option>
                  <option>Contract</option>
                  <option>Remote</option>
                </select>
              </div>

            </div>

          </div>

          {/* ================= LOGIN INFORMATION ================= */}
          <div>

            <h2 className="text-2xl font-semibold mb-6 text-purple-400">
              Login Credentials
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* Username */}
              <div>
                <label className="block text-slate-300 mb-2">
                  Username
                </label>

                <input
                  type="text"
                  placeholder="Create username"
                  className="w-full px-4 py-3 rounded-2xl bg-slate-900/70 border border-slate-700 outline-none focus:ring-2 focus:ring-purple-400 placeholder-slate-500"
                />
              </div>

              {/* Role */}
              <div>
                <label className="block text-slate-300 mb-2">
                  User Role
                </label>

                <select className="w-full px-4 py-3 rounded-2xl bg-slate-900/70 border border-slate-700 outline-none focus:ring-2 focus:ring-purple-400">
                  <option>Employee</option>
                  <option>Manager</option>
                  <option>Admin</option>
                </select>
              </div>

              {/* Password */}
              <div>
                <label className="block text-slate-300 mb-2">
                  Password
                </label>

                <input
                  type="password"
                  placeholder="Create password"
                  className="w-full px-4 py-3 rounded-2xl bg-slate-900/70 border border-slate-700 outline-none focus:ring-2 focus:ring-purple-400 placeholder-slate-500"
                />
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-slate-300 mb-2">
                  Confirm Password
                </label>

                <input
                  type="password"
                  placeholder="Confirm password"
                  className="w-full px-4 py-3 rounded-2xl bg-slate-900/70 border border-slate-700 outline-none focus:ring-2 focus:ring-purple-400 placeholder-slate-500"
                />
              </div>

            </div>

          </div>

          {/* ================= PROJECT INFORMATION ================= */}
          <div>

            <h2 className="text-2xl font-semibold mb-6 text-green-400">
              Project Information
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* Skills */}
              <div>
                <label className="block text-slate-300 mb-2">
                  Skills
                </label>

                <input
                  type="text"
                  placeholder="React, Node.js, Python"
                  className="w-full px-4 py-3 rounded-2xl bg-slate-900/70 border border-slate-700 outline-none focus:ring-2 focus:ring-green-400 placeholder-slate-500"
                />
              </div>

              {/* Assigned Project */}
              <div>
                <label className="block text-slate-300 mb-2">
                  Assigned Project
                </label>

                <input
                  type="text"
                  placeholder="Project Name"
                  className="w-full px-4 py-3 rounded-2xl bg-slate-900/70 border border-slate-700 outline-none focus:ring-2 focus:ring-green-400 placeholder-slate-500"
                />
              </div>

              {/* Experience */}
              <div>
                <label className="block text-slate-300 mb-2">
                  Experience
                </label>

                <input
                  type="text"
                  placeholder="2 Years"
                  className="w-full px-4 py-3 rounded-2xl bg-slate-900/70 border border-slate-700 outline-none focus:ring-2 focus:ring-green-400 placeholder-slate-500"
                />
              </div>

              {/* Team Name */}
              <div>
                <label className="block text-slate-300 mb-2">
                  Team Name
                </label>

                <input
                  type="text"
                  placeholder="Frontend Team"
                  className="w-full px-4 py-3 rounded-2xl bg-slate-900/70 border border-slate-700 outline-none focus:ring-2 focus:ring-green-400 placeholder-slate-500"
                />
              </div>

            </div>

          </div>

          {/* ================= ADDRESS ================= */}
          <div>

            <h2 className="text-2xl font-semibold mb-6 text-yellow-400">
              Address Information
            </h2>

            <textarea
              rows="5"
              placeholder="Enter full address"
              className="w-full px-4 py-3 rounded-2xl bg-slate-900/70 border border-slate-700 outline-none focus:ring-2 focus:ring-yellow-400 placeholder-slate-500"
            ></textarea>

          </div>

          {/* ================= PROFILE IMAGE ================= */}
          <div>

            <h2 className="text-2xl font-semibold mb-6 text-pink-400">
              Profile Upload
            </h2>

            <div className="border-2 border-dashed border-slate-600 rounded-3xl p-10 text-center bg-white/5 hover:bg-white/10 transition cursor-pointer">

              <p className="text-slate-300 text-lg">
                Upload Profile Image
              </p>

              <p className="text-slate-500 text-sm mt-2">
                PNG, JPG up to 5MB
              </p>

              <input
                type="file"
                className="mt-5 text-sm text-slate-400"
              />

            </div>

          </div>

          {/* ================= RESUME UPLOAD ================= */}
          <div>

            <h2 className="text-2xl font-semibold mb-6 text-orange-400">
              Resume Upload
            </h2>

            <div className="border-2 border-dashed border-slate-600 rounded-3xl p-10 text-center bg-white/5 hover:bg-white/10 transition cursor-pointer">

              <p className="text-slate-300 text-lg">
                Upload Employee Resume
              </p>

              <p className="text-slate-500 text-sm mt-2">
                PDF, DOC, DOCX up to 10MB
              </p>

              <input
                type="file"
                accept=".pdf,.doc,.docx"
                className="mt-5 text-sm text-slate-400"
              />

            </div>

          </div>

          {/* ================= BUTTONS ================= */}
          <div className="flex flex-col md:flex-row gap-5 justify-end pt-4">

            <button
              type="reset"
              className="px-8 py-3 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition"
            >
              Reset Form
            </button>

            <button
              type="submit"
              onClick={() => navigate("/user_dashboard")}
              className="px-8 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 transition font-semibold shadow-lg shadow-cyan-500/20"
            >
              Create Employee
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}
