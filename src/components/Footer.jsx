import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaGooglePlay,
  FaApple,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-400 mt-16">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* Brand */}
        <div>
          <h2 className="text-white text-2xl font-bold mb-3">🎬 MovieHub</h2>
          <p className="text-sm leading-relaxed">
            Book movie tickets, discover the latest movies, showtimes,
            and exclusive offers near you.
          </p>

          <div className="flex gap-3 mt-4">
            <span className="bg-gray-800 p-3 rounded-full cursor-pointer hover:text-white">
              <FaFacebookF />
            </span>
            <span className="bg-gray-800 p-3 rounded-full cursor-pointer hover:text-white">
              <FaInstagram />
            </span>
            <span className="bg-gray-800 p-3 rounded-full cursor-pointer hover:text-white">
              <FaTwitter />
            </span>
            <span className="bg-gray-800 p-3 rounded-full cursor-pointer hover:text-white">
              <FaYoutube />
            </span>
          </div>
        </div>

        {/* Movies */}
        <div>
          <h3 className="text-white font-semibold mb-3">Movies</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">Now Showing</li>
            <li className="hover:text-white cursor-pointer">Upcoming Movies</li>
            <li className="hover:text-white cursor-pointer">Top Rated</li>
            <li className="hover:text-white cursor-pointer">IMAX Movies</li>
          </ul>
        </div>

        {/* Cities */}
        <div>
          <h3 className="text-white font-semibold mb-3">Popular Cities</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">Mumbai</li>
            <li className="hover:text-white cursor-pointer">Delhi NCR</li>
            <li className="hover:text-white cursor-pointer">Bangalore</li>
            <li className="hover:text-white cursor-pointer">Hyderabad</li>
          </ul>
        </div>

        {/* App */}
        <div>
          <h3 className="text-white font-semibold mb-3">Get the App</h3>
          <div className="space-y-3">
            <button className="w-full flex items-center gap-3 bg-gray-800 hover:bg-gray-700 px-4 py-3 rounded-lg text-white text-sm">
              <FaGooglePlay />
              Google Play
            </button>
            <button className="w-full flex items-center gap-3 bg-gray-800 hover:bg-gray-700 px-4 py-3 rounded-lg text-white text-sm">
              <FaApple />
              App Store
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 py-4 text-center text-sm">
        © {new Date().getFullYear()} MovieHub. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;