import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const BookingInfo = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    axios.get(`http://localhost:3000/movies/${id}`)
      .then(res => setMovie(res.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!movie) return <p>Loading...</p>;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleContinue = () => {
    if (!form.name || !form.email || !form.phone) {
      toast.error("Please fill all fields");
      return;
    }

    // Navigate to seat selection, passing user info
    navigate(`/book/${id}/seats`, { state: { movie, form } });
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-4">
      <div className="bg-gray-900 rounded-xl p-8 max-w-md w-full shadow-xl space-y-4">
        <h1 className="text-2xl font-bold text-center mb-4">{movie.title}</h1>

        <p className="text-gray-300 mb-2">📍 City: {movie.city}</p>
        <p className="text-gray-300 mb-2">🕒 Duration: {movie.duration} hrs</p>
        <p className="text-gray-300 mb-2">🎭 Showtimes: {movie.showtimes.join(", ")}</p>
        <p className="text-red-500 text-xl font-bold mb-4">Price: ₹{movie.price}</p>

        <div>
          <label className="text-gray-300">Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your Name"
            className="w-full mt-1 px-4 py-2 rounded-lg bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-red-600"
          />
        </div>

        <div>
          <label className="text-gray-300">Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Your Email"
            className="w-full mt-1 px-4 py-2 rounded-lg bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-red-600"
          />
        </div>

        <div>
          <label className="text-gray-300">Phone</label>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Your Phone Number"
            className="w-full mt-1 px-4 py-2 rounded-lg bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-red-600"
          />
        </div>

        <button
          onClick={handleContinue}
          className="w-full bg-red-600 hover:bg-red-700 py-3 rounded-lg font-semibold mt-4"
        >
          🎟 Continue to Seat Selection
        </button>
      </div>
    </div>
  );
};

export default BookingInfo;