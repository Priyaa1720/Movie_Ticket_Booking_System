import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axios from "axios";
import toast from "react-hot-toast";
import { useState } from "react";

const MovieCard = ({ movie, refreshMovies }) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [confirmDelete, setConfirmDelete] = useState(false);

  const handleDelete = async () => {
    try {
      await axios.delete(`http://localhost:3000/movies/${movie.id}`);
      toast.success("Movie deleted!");
      refreshMovies();
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete movie");
    }
  };

  return (
    <div className="bg-gray-900 text-white rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform">
      <img
        src={movie.poster}
        alt={movie.title}
        className="h-64 w-full object-cover"
      />

      <div className="p-4 flex flex-col gap-2">
        <h2 className="font-bold text-lg">
          {movie.title.length > 15 ? movie.title.slice(0, 15) + "..." : movie.title}
        </h2>
        <p className="text-yellow-400">⭐ {movie.rating}</p>

        {/* Buttons row */}
        <div className="flex justify-between gap-2 mt-2">
          {/* View Details */}
          <button
            onClick={() => navigate(`/movies/${movie.id}`)}
            className="bg-red-600 hover:bg-red-700 py-1 px-2 text-sm rounded flex-1"
          >
            View
          </button>

          {/* Admin buttons */}
          {user?.role === "ADMIN" && (
            <>
              <button
                onClick={() => navigate(`/admin/edit/${movie.id}`)}
                className="bg-indigo-600 hover:bg-indigo-700 py-1 px-2 text-sm rounded flex-1"
              >
                Edit
              </button>

              {!confirmDelete ? (
                <button
                  onClick={() => setConfirmDelete(true)}
                  className="bg-red-700 hover:bg-red-800 py-1 px-2 text-sm rounded flex-1"
                >
                  Delete
                </button>
              ) : (
                <div className="flex gap-1 flex-1">
                  <button
                    onClick={handleDelete}
                    className="bg-red-600 hover:bg-red-700 py-1 px-2 text-sm rounded flex-1"
                  >
                    Confirm
                  </button>
                  <button
                    onClick={() => setConfirmDelete(false)}
                    className="bg-gray-600 hover:bg-gray-700 py-1 px-2 text-sm rounded flex-1"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default MovieCard;