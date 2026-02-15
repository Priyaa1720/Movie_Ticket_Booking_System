const Home = () => {
  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Background posters collage */}
      <div className="absolute inset-0 grid grid-cols-2 md:grid-cols-4 gap-1">
        <img
          src="https://image.tmdb.org/t/p/original/8UlWHLMpgZm9bx6QYh0NFoq67TZ.jpg"
          className="w-full h-full object-cover"
        />
        <img
          src="https://image.tmdb.org/t/p/original/qJ2tW6WMUDux911r6m7haRef0WH.jpg"
          className="w-full h-full object-cover"
        />
        <img
          src="https://image.tmdb.org/t/p/original/6ELJEzQJ3Y45HczvreC3dg0GV5R.jpg"
          className="w-full h-full object-cover"
        />
        <img
          src="https://image.tmdb.org/t/p/original/rktDFPbfHfUbArZ6OOOKsXcv0Bm.jpg"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4">
          Book Movie Tickets Instantly 🎟️
        </h1>
        <p className="text-gray-300 max-w-2xl text-lg md:text-xl mb-8">
          Discover movies, choose showtimes, and book seats effortlessly.
          Experience cinema like never before.
        </p>

        <div className="flex gap-4">
          <a
            href="/movies"
            className="bg-red-600 hover:bg-red-700 px-8 py-3 rounded-lg text-white font-semibold transition"
          >
            Browse Movies
          </a>
          <a
            href="/login"
            className="border border-white px-8 py-3 rounded-lg text-white font-semibold hover:bg-white hover:text-black transition"
          >
            Login
          </a>
        </div>
      </div>
    </div>
  );
};

export default Home;