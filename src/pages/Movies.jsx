import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import MovieCard from "../components/MovieCard"; // IMPORTANT

const Movies = () => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      const res = await axios.get("http://localhost:3000/movies");
      setMovies(res.data);
    } catch {
      toast.error("Failed to fetch movies");
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">MOVIE HUB 🎬</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            refreshMovies={fetchMovies}
          />
        ))}
      </div>
    </div>
  );
};

export default Movies;