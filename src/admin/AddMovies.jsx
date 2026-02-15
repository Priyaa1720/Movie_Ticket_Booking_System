import { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate, useLocation } from "react-router-dom";
import { v4 as uuid } from "uuid";

const AddMovies = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const editingMovie = location.state?.movie || null;

  const initialState = {
    id: uuid(),
    title: "",
    poster: "",
    language: "",
    city: "",
    duration: "",
    cast: "",
    rating: "",
    price: "",
    showtimes: "",
  };

  const [form, setForm] = useState(initialState);

  useEffect(() => {
    if (editingMovie) {
      setForm({
        ...editingMovie,
        cast: editingMovie.cast.join(", "),
        showtimes: editingMovie.showtimes.join(", "),
      });
    }
  }, [editingMovie]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title || !form.poster || !form.rating || !form.price) {
      toast.error("Please fill all required fields");
      return;
    }

    const movieData = {
      ...form,
      rating: Number(form.rating),
      price: Number(form.price),
      cast: form.cast.split(",").map((c) => c.trim()),
      showtimes: form.showtimes.split(",").map((t) => t.trim()),
    };

    try {
      if (editingMovie) {
        await axios.put(`http://localhost:3000/movies/${form.id}`, movieData);
        toast.success("Movie updated successfully");
      } else {
        movieData.id = uuid();
        await axios.post("http://localhost:3000/movies", movieData);
        toast.success("Movie added successfully");
      }
      navigate("/movies");
    } catch (err) {
      console.error(err);
      toast.error("Server error");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl bg-gray-900/90 backdrop-blur rounded-2xl p-8 shadow-2xl border border-gray-700 space-y-4"
      >
        <h2 className="text-3xl font-bold text-center text-white">
          {editingMovie ? "Edit Movie 🎬" : "Add New Movie 🎬"}
        </h2>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Input name="title" placeholder="Movie Title *" value={form.title} onChange={handleChange} />
          <Input name="language" placeholder="Language" value={form.language} onChange={handleChange} />
          <Input name="city" placeholder="City" value={form.city} onChange={handleChange} />
          <Input name="duration" placeholder="Duration (2h 30m)" value={form.duration} onChange={handleChange} />
          <Input name="rating" placeholder="Rating *" value={form.rating} onChange={handleChange} />
          <Input name="price" placeholder="Ticket Price *" value={form.price} onChange={handleChange} />
        </div>

        {/* Full width inputs */}
        <Input name="poster" placeholder="Poster URL *" value={form.poster} onChange={handleChange} />
        <Input name="cast" placeholder="Cast (comma separated)" value={form.cast} onChange={handleChange} />
        <Input name="showtimes" placeholder="Showtimes (10AM,2PM,6PM)" value={form.showtimes} onChange={handleChange} />

        {/* Actions */}
        <div className="flex gap-4 mt-4">
          <button
            type="submit"
            className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-semibold transition"
          >
            {editingMovie ? "Confirm" : "Add Movie"}
          </button>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-3 rounded-xl font-semibold transition"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddMovies;

const Input = ({ name, placeholder, value, onChange }) => (
  <input
    type="text"
    name={name}
    placeholder={placeholder}
    value={value}
    onChange={onChange}
    className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500"
  />
);