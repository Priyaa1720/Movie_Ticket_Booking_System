import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import AdminNavbar from "../components/AdminNavbar";

const AdminDashboard = () => {
  const [movies, setMovies] = useState([]);
  const navigate = useNavigate();

  // Fetch movies from JSON server
  const fetchMovies = async () => {
    try {
      const res = await axios.get("http://localhost:3000/movies");
      setMovies(res.data);
    } catch (error) {
      toast.error("Failed to fetch movies from server");
      console.error(error);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  // Delete movie
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/movies/${id}`);
      toast.success("Movie deleted successfully!");
      fetchMovies();
    } catch (error) {
      toast.error("Failed to delete movie");
      console.error(error);
    }
  };

  return (
    <div>
      {/* Admin Navbar */}
      <AdminNavbar />

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Header + Add Movie Button */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <button
            onClick={() => navigate("/admin/addmovies")}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded shadow"
          >
            ➕ Add Movie
          </button>
        </div>

        {/* Movies List */}
        <div className="space-y-6">
          {movies.map((movie) => (
            <div
              key={movie.id}
              className="flex flex-col md:flex-row bg-white shadow rounded overflow-hidden"
            >
              {/* LEFT: Poster */}
              <img
                src={movie.poster}
                alt={movie.title}
                className="w-full md:w-64 h-80 object-cover"
              />

              {/* RIGHT: Movie Details */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="text-2xl font-bold mb-2">{movie.title}</h2>
                  <p className="text-gray-600 mb-1">Language: {movie.language}</p>
                  <p className="text-gray-600 mb-1">City: {movie.city}</p>
                  <p className="text-gray-600 mb-1">
                    Duration: {movie.duration || "2h 0m"}
                  </p>
                  <p className="text-gray-600 mb-1">Cast: {movie.cast || "N/A"}</p>
                  <p className="text-yellow-500 font-semibold mb-2">⭐ {movie.rating}</p>

                  {/* Show Timings */}
                  <div className="flex gap-2 mb-3 flex-wrap">
                    {(movie.showtimes || ["10:00 AM", "2:00 PM"]).map((time, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded text-sm"
                      >
                        {time}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 mt-3">
                  <button
                    onClick={() => navigate(`/movies/${movie.id}`)}
                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
                  >
                    View
                  </button>
                  <button
                    onClick={() => navigate(`/admin/edit/${movie.id}`)}
                    className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600 transition"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(movie.id)}
                    className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}

          {/* If no movies */}
          {movies.length === 0 && (
            <p className="text-gray-500 text-center mt-10">No movies found.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;