import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

const EditMovie = () => {
  const { id } = useParams(); // get movie id from URL
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    poster: "",
    language: "",
    city: "",
    duration: "",
    cast: "",
    rating: "",
    price: "",
    showtimes: "",
  });

  // Load existing movie details
  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/movies/${id}`);
        const movie = res.data;
        setForm({
          title: movie.title,
          poster: movie.poster,
          language: movie.language,
          city: movie.city,
          duration: movie.duration,
          cast: movie.cast.join(", "),
          rating: movie.rating,
          price: movie.price,
          showtimes: movie.showtimes.join(", "),
        });
      } catch (err) {
        console.error(err);
        toast.error("Failed to load movie details");
      }
    };

    fetchMovie();
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const updatedMovie = {
      ...form,
      rating: Number(form.rating),
      price: Number(form.price),
      cast: form.cast.split(",").map((c) => c.trim()),
      showtimes: form.showtimes.split(",").map((t) => t.trim()),
    };

    try {
      await axios.put(`http://localhost:3000/movies/${id}`, updatedMovie);
      toast.success("Movie updated successfully!");
      navigate("/movies");
    } catch (err) {
      console.error(err);
      toast.error("Failed to update movie");
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl bg-gray-800 p-8 rounded-2xl shadow-xl text-white space-y-4"
      >
        <h2 className="text-3xl font-bold text-center mb-6">Edit Movie</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input name="title" value={form.title} onChange={handleChange} placeholder="Title *" />
          <Input name="language" value={form.language} onChange={handleChange} placeholder="Language" />
          <Input name="city" value={form.city} onChange={handleChange} placeholder="City" />
          <Input name="duration" value={form.duration} onChange={handleChange} placeholder="Duration (2h 30m)" />
          <Input name="rating" value={form.rating} onChange={handleChange} placeholder="Rating *" />
          <Input name="price" value={form.price} onChange={handleChange} placeholder="Price *" />
        </div>

        <Input name="poster" value={form.poster} onChange={handleChange} placeholder="Poster URL *" />
        <Input name="cast" value={form.cast} onChange={handleChange} placeholder="Cast (comma separated)" />
        <Input name="showtimes" value={form.showtimes} onChange={handleChange} placeholder="Showtimes (comma separated)" />

        <div className="flex gap-4 mt-4">
          <button type="submit" className="flex-1 bg-indigo-600 hover:bg-indigo-700 py-3 rounded font-semibold transition">
            Confirm
          </button>
          <button type="button" onClick={() => navigate(-1)} className="flex-1 bg-gray-700 hover:bg-gray-600 py-3 rounded font-semibold transition">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditMovie;

const Input = ({ name, value, onChange, placeholder }) => (
  <input
    type="text"
    name={name}
    value={value}
    onChange={onChange}
    placeholder={placeholder}
    className="w-full p-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
  />
);