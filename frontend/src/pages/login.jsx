import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Admin_login() {

  const navigate = useNavigate();

  /* ================= STATES ================= */
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  /* ================= LOGIN FUNCTION ================= */
  const handleLogin = async () => {

    try {

      const response = await axios.post(

        "http://127.0.0.1:8000/api/login/",

        {
          email: email,
          password: password,
        }

      );

      /* ================= SUCCESS ================= */

      if (response.data.success) {

        const role = response.data.role;

        /* MANAGEMENT */
        if (role === "management") {

          navigate("/management_dashboard");

        }

        /* ADMIN */
        else if (role === "admin") {

          navigate("/dashboard");

        }

        /* USER */
        else if (role === "user") {

          navigate("/user_dashboard");

        }

      }

      /* ================= INVALID ================= */

      else {

        alert(response.data.message);

      }

    }

    catch (error) {

      console.log(error);

      alert("Server Error");

    }

  };
  return (

    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 flex items-center justify-center px-4 relative overflow-hidden">

      {/* ================= BACKGROUND GLOW ================= */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl"></div>

      <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl"></div>

      {/* ================= LOGIN CARD ================= */}
      <div className="relative w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl p-8">

        {/* ================= LOGO ================= */}
        <div className="flex justify-center mb-6">

          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-400 to-indigo-600 flex items-center justify-center shadow-lg">

            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-10 h-10 text-white"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-1.5 0h12a1.5 1.5 0 011.5 1.5v7.5a1.5 1.5 0 01-1.5 1.5h-12A1.5 1.5 0 014.5 19.5V12a1.5 1.5 0 011.5-1.5z"
              />
            </svg>

          </div>

        </div>

        {/* ================= HEADING ================= */}
        <div className="text-center mb-8">

          <h1 className="text-4xl font-bold text-white mb-2">
            Management Portal
          </h1>

          <p className="text-slate-300">
            Sign in to access your dashboard
          </p>

        </div>

        {/* ================= FORM ================= */}
        <form
          className="space-y-5"
          onSubmit={(e) => e.preventDefault()}
        >

          {/* ================= EMAIL ================= */}
          <div>

            <label className="block text-slate-300 mb-2 text-sm"
          
            >
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-slate-900/70 border border-slate-700 text-white placeholder-slate-500 outline-none focus:ring-2 focus:ring-cyan-400 transition"
            />

          </div>

          {/* ================= PASSWORD ================= */}
          <div>

            <label className="block text-slate-300 mb-2 text-sm">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-slate-900/70 border border-slate-700 text-white placeholder-slate-500 outline-none focus:ring-2 focus:ring-purple-400 transition"
            />

          </div>

          {/* ================= REMEMBER ================= */}
          <div className="flex items-center justify-between text-sm">

            <label className="flex items-center gap-2 text-slate-300">

              <input
                type="checkbox"
                className="accent-cyan-500"
              />

              Remember me

            </label>

            <a
              href="#"
              className="text-cyan-400 hover:text-cyan-300"
            >
              Forgot Password?
            </a>

          </div>

          {/* ================= SIGN IN BUTTON ================= */}
          <button
            type="button"
            onClick={handleLogin}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-semibold hover:scale-[1.02] transition duration-300 shadow-lg shadow-cyan-500/20"
          >
            Sign In
          </button>

          {/* ================= DOMAIN INFO ================= */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-4 mt-4">

            <h3 className="text-cyan-400 font-semibold mb-3">
              Login Domains
            </h3>

            <div className="space-y-2 text-sm text-slate-300">

              <p>
                • Management → @management.com
              </p>

              <p>
                • Admin → @admin.com
              </p>

              <p>
                • User → @user.com
              </p>

            </div>

          </div>

          {/* ================= CREATE USER ================= */}
          <center>

            <button
              type="button"
              onClick={() => navigate("/form")}
              className="text-cyan-400 hover:text-cyan-300 mt-4"
            >
              Create New User
            </button>

          </center>

        </form>

        {/* ================= FOOTER ================= */}
        <div className="mt-8 text-center">

          <p className="text-slate-400 text-sm">
            Protected Enterprise Security System
          </p>

        </div>

      </div>

    </div>

  );
}