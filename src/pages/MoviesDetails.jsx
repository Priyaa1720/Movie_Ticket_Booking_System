import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

const MoviesDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:3000/movies/${id}`)
      .then(res => setMovie(res.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!movie) return null;

  const handleBookTicket = () => {
    if (!user) {
      toast.error("⚠ Please login to book tickets!");
      return;
    } if(user.role==="ADMIN"){
      toast.error("⚠ Admin is not allowed to book tickets!")
      return;
    }
    navigate(`/book/${movie.id}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center p-6">
      <div className="max-w-5xl w-full grid md:grid-cols-2 gap-8 bg-gray-900/90 backdrop-blur rounded-2xl shadow-2xl p-6">

        {/* Movie Poster */}
        <img
          src={movie.poster}
          alt={movie.title}
          className="rounded-xl w-full h-full object-cover shadow-lg"
        />

        {/* Movie Details */}
        <div className="text-white flex flex-col justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-4">{movie.title}</h1>
            <p className="text-gray-300 mb-2">
              <span className="font-semibold">Language:</span> {movie.language}
            </p>
            <p className="text-gray-300 mb-2">
              <span className="font-semibold">City:</span> {movie.city}
            </p>
            <p className="text-gray-300 mb-2">
              <span className="font-semibold">Duration:</span> {movie.duration}h
            </p>
            <p className="text-gray-300 mb-2">
              <span className="font-semibold">Cast:</span> {movie.cast.join(", ")}
            </p>
            <p className="text-gray-300 mb-2">
              <span className="font-semibold">Showtimes:</span> {movie.showtimes.join(", ")}
            </p>
            <p className="text-yellow-400 mb-2 font-semibold">⭐ {movie.rating}</p>
            <p className="text-red-500 text-xl font-bold mb-4">Price: ₹{movie.price}</p>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 mt-4">
            <button
              onClick={() => navigate(-1)}
              className="flex-1 bg-gray-700 hover:bg-gray-600 py-3 rounded-lg font-semibold transition text-white"
            >
              🔙 Back
            </button>

            <button
              onClick={handleBookTicket}
              disabled={!user||user.role==="ADMIN"} // ❌ Disabled if not logged in
              className={`flex-1 py-3 rounded-lg font-semibold transition text-white
                ${
                  user && user.role==="USER"
                  ?"bg-red-600 hover:bg-red-700" 
                  :"bg-gray-600 cursor-not-allowed"}`}
            >
              🎟 Book Ticket
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default MoviesDetails;
