import { useState } from "react";
import axios from "../api/axios";
import { v4 as uuid } from "uuid";

const AddMovie = () => {
  const [title, setTitle] = useState("");
  const [language, setLanguage] = useState("");
  const [duration, setDuration] = useState("");
  const [price, setPrice] = useState("");
  const [poster, setPoster] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ CREATE MOVIE OBJECT WITH UUID
    const newMovie = {
      id: uuid(),          // UNIQUE ID
      title,
      language,
      duration,
      price: Number(price),
      poster,
      rating: 0
    };

    try {
      await axios.post("/movies", newMovie);
      alert("Movie Added Successfully");

      // Clear form
      setTitle("");
      setLanguage("");
      setDuration("");
      setPrice("");
      setPoster("");
    } catch (error) {
      console.error(error);
      alert("Error adding movie");
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center text-white">
      <form
        onSubmit={handleSubmit}
        className="bg-gray-800 p-6 rounded-lg w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">
          🎬 Add Movie
        </h2>

        <input
          type="text"
          placeholder="Movie Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-2 mb-3 rounded bg-gray-700 outline-none"
          required
        />

        <input
          type="text"
          placeholder="Language"
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="w-full p-2 mb-3 rounded bg-gray-700 outline-none"
          required
        />

        <input
          type="text"
          placeholder="Duration (e.g. 2h 30m)"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          className="w-full p-2 mb-3 rounded bg-gray-700 outline-none"
          required
        />

        <input
          type="number"
          placeholder="Ticket Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="w-full p-2 mb-3 rounded bg-gray-700 outline-none"
          required
        />

        <input
          type="text"
          placeholder="Poster URL"
          value={poster}
          onChange={(e) => setPoster(e.target.value)}
          className="w-full p-2 mb-4 rounded bg-gray-700 outline-none"
        />

        <button
          type="submit"
          className="w-full bg-red-500 py-2 rounded font-semibold hover:bg-red-600"
        >
          Add Movie
        </button>
      </form>
    </div>
  );
};

export default AddMovie;