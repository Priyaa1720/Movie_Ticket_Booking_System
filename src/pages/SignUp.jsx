// import { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import axios from "axios";
// import { v4 as uuid } from "uuid";
// import toast, { Toaster } from "react-hot-toast";

// const SignUp = () => {
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: ""
//   });

//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSignup = async (e) => {
//     e.preventDefault();

//     const { name, email, password } = form;

//     // 🔴 Validation
//     if (!name || !email || !password) {
//       toast.error("All fields are mandatory");
//       return;
//     }

//     if (email.includes(" ") || password.includes(" ")) {
//       toast.error("Spaces are not allowed");
//       return;
//     }

//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!emailRegex.test(email)) {
//       toast.error("Invalid email format");
//       return;
//     }

//     const passwordRegex = /^(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;
//     if (!passwordRegex.test(password)) {
//       toast.error("Password must be 6+ chars & 1 special character");
//       return;
//     }

//     try {
//       // 🔍 Check existing email
//       const checkUser = await axios.get(
//         `http://localhost:3000/users?email=${email}`
//       );

//       if (checkUser.data.length > 0) {
//         toast.error("Email already registered");
//         return;
//       }

//       // ✅ Create user
//       await axios.post("http://localhost:3000/users", {
//         id: uuid(),
//         name,
//         email,
//         password,
//         role: "USER"
//       });

//       toast.success("Signup successful! Please login.");
//       navigate("/login");
//     } catch (error) {
//       console.error(error);
//       toast.error("Server not responding");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
//       <Toaster position="top-right" />

//       <form
//         onSubmit={handleSignup}
//         className="bg-white shadow-xl rounded-lg p-8 w-full max-w-md"
//       >
//         <h2 className="text-2xl font-bold text-center text-gray-700 mb-6">
//           Create Account
//         </h2>

//         <input
//           name="name"
//           placeholder="Full Name"
//           onChange={handleChange}
//           className="w-full mb-4 p-3 border rounded-md focus:ring-2 focus:ring-red-500 outline-none"
//         />

//         <input
//           name="email"
//           type="email"
//           placeholder="Email"
//           onChange={handleChange}
//           className="w-full mb-4 p-3 border rounded-md focus:ring-2 focus:ring-red-500 outline-none"
//         />

//         <input
//           name="password"
//           type="password"
//           placeholder="Password"
//           onChange={handleChange}
//           className="w-full mb-6 p-3 border rounded-md focus:ring-2 focus:ring-red-500 outline-none"
//         />

//         <button
//           type="submit"
//           className="w-full bg-red-600 text-white py-3 rounded-md font-semibold hover:bg-red-700 transition"
//         >
//           Sign Up
//         </button>

//         <p className="text-center text-gray-500 mt-4">
//           Already have an account?
//           <Link to="/login" className="text-red-600 font-semibold ml-1">
//             Login
//           </Link>
//         </p>
//       </form>
//     </div>
//   );
// };

// export default SignUp;


import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { v4 as uuid } from "uuid";
import toast, { Toaster } from "react-hot-toast";

const SignUp = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    const { name, email, password } = form;

    if (!name || !email || !password) {
      toast.error("All fields are mandatory");
      return;
    }

    if (email.includes(" ") || password.includes(" ")) {
      toast.error("Spaces are not allowed");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error("Invalid email format");
      return;
    }

    const passwordRegex = /^(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;
    if (!passwordRegex.test(password)) {
      toast.error("Password must be 6+ chars & 1 special character");
      return;
    }

    try {
      const checkUser = await axios.get(
        `http://localhost:3000/users?email=${email}`
      );

      if (checkUser.data.length > 0) {
        toast.error("Email already registered");
        return;
      }

      await axios.post("http://localhost:3000/users", {
        id: uuid(),
        name,
        email,
        password,
        role: "USER",
      });

      toast.success("Signup successful! Please login.");
      navigate("/login");
    } catch (error) {
      console.error(error);
      toast.error("Server not responding");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-red-900 px-4">
      <Toaster position="top-right" />

      <form
        onSubmit={handleSignup}
        className="w-full max-w-md bg-gray-900/90 backdrop-blur-xl rounded-2xl shadow-2xl p-8 text-white"
      >
        {/* Header */}
        <h2 className="text-3xl font-bold text-center text-red-500 mb-2">
          🎬 MovieHub
        </h2>
        <p className="text-center text-gray-400 mb-6">
          Create your account to start booking movies
        </p>

        {/* Name */}
        <div className="mb-4">
          <label className="block text-sm text-gray-300 mb-1">Full Name</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="John Doe"
            className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500"
          />
        </div>

        {/* Email */}
        <div className="mb-4">
          <label className="block text-sm text-gray-300 mb-1">Email</label>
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
        <div className="mb-6">
          <label className="block text-sm text-gray-300 mb-1">Password</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="••••••••"
            className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500"
          />
        </div>

        {/* Signup Button */}
        <button
          type="submit"
          className="w-full bg-red-600 hover:bg-red-700 transition py-3 rounded-lg font-semibold tracking-wide shadow-lg"
        >
          🔐 Sign Up
        </button>

        {/* Footer */}
        <p className="text-center text-gray-400 text-sm mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-red-400 hover:underline font-semibold">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default SignUp;