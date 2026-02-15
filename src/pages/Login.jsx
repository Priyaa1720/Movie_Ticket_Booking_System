import { useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      toast.error("All fields are required");
      return;
    }

    try {
      const res = await axios.get(
        `http://localhost:3000/users?email=${form.email}&password=${form.password}`
      );

      if (res.data.length === 0) {
        toast.error("Invalid email or password");
        return;
      }

      login(res.data[0]); // ✅ save to context + localStorage
      toast.success("Login successful 🎉");
      navigate("/");
    } catch (err) {
      toast.error("Server not responding");
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-red-900 px-4">
      <div className="w-full max-w-md bg-gray-900/90 backdrop-blur-xl rounded-2xl shadow-2xl p-8 text-white">

        {/* Header */}
        <h1 className="text-3xl font-bold text-center mb-1">
          🎬 MovieHub
        </h1>
        <p className="text-center text-gray-400 mb-6">
          Login to book your favorite movies
        </p>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-4">

          {/* Email */}
          <div>
            <label className="block text-sm text-gray-300 mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm text-gray-300 mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>

          {/* Forgot password */}
          <div className="text-right text-sm">
            <span className="text-red-400 hover:underline cursor-pointer">
              Forgot password?
            </span>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 transition py-3 rounded-lg font-semibold tracking-wide shadow-lg"
          >
            🔐 Login
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-gray-400 text-sm mt-6">
          Don’t have an account?{" "}
          <Link
            to="/signup"
            className="text-red-400 hover:underline font-semibold"
          >
            Sign up
          </Link>
        </p>

        {/* Hint */}
        <p className="text-xs text-center text-gray-500 mt-4">
          Admin users can manage movies
        </p>
      </div>
    </div>
  );
};

export default Login;