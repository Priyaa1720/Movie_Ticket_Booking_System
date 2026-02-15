import { useState } from "react";
import axios from "../api/axios";
import { v4 as uuid } from "uuid";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    // ✅ Create new user object with UUID
    const newUser = {
      id: uuid(),
      name,
      email,
      password,
      role: "USER"
    };

    try {
      // Check if email already exists
      const res = await axios.get(`/users?email=${email}`);
      if (res.data.length > 0) {
        alert("Email already registered");
        return;
      }

      // Save to JSON Server
      await axios.post("/users", newUser);
      alert("Registration successful! Please login.");
      
      // Clear form
      setName("");
      setEmail("");
      setPassword("");

      // Redirect to login page
      navigate("/login");
    } catch (error) {
      console.error(error);
      alert("Error registering user");
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center text-white">
      <form
        onSubmit={handleRegister}
        className="bg-gray-800 p-6 rounded-lg w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">
          📝 Register
        </h2>

        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2 mb-3 rounded bg-gray-700 outline-none"
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 mb-3 rounded bg-gray-700 outline-none"
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 mb-4 rounded bg-gray-700 outline-none"
          required
        />

        <button
          type="submit"
          className="w-full bg-red-500 py-2 rounded font-semibold hover:bg-red-600"
        >
          Register
        </button>
      </form>
    </div>
  );
};

export default Register;