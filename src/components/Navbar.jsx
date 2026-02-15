import { NavLink, Link ,useNavigate} from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";


const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate=useNavigate();

  const handleLogout=()=>{
    logout();
    toast.success("Logged out successfully");
    navigate("/");
  }

  const baseLink =
    "px-4 py-2 rounded-lg text-sm font-medium transition";

  const active =
    "bg-red-600 text-white";

  const inactive =
    "text-gray-300 hover:bg-gray-800 hover:text-white";

  return (
    <nav className="bg-black border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">
        
        {/* LOGO */}
        <Link to="/" className="text-2xl font-extrabold text-red-500">
          MovieHub
        </Link>

        {/* NAV LINKS */}
        <div className="flex items-center gap-3">
          
          <NavLink
            to="/"
            className={({ isActive }) =>
              `${baseLink} ${isActive ? active : inactive}`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/movies"
            className={({ isActive }) =>
              `${baseLink} ${isActive ? active : inactive}`
            }
          >
            Movies
          </NavLink>

          {/* ADMIN ONLY */}
          {user?.role === "ADMIN" && (
            <NavLink
              to="/admin/addmovies"
              className={({ isActive }) =>
                `${baseLink} ${isActive ? active : inactive}`
              }
            >
              Add Movie
            </NavLink>
          )}

          {/* NOT LOGGED IN */}
          {!user && (
            <>
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  `${baseLink} ${isActive ? active : inactive}`
                }
              >
                Login
              </NavLink>

              <NavLink
                to="/signup"
                className="px-4 py-2 rounded-lg text-sm font-medium border border-red-500 text-red-500 hover:bg-red-500 hover:text-white transition"
              >
                Sign Up
              </NavLink>
            </>
          )}

          {/* LOGGED IN */}
          {user && (
            <>
              {/* USER BADGE */}
              <div className="flex items-center gap-2 bg-gray-800 px-3 py-1 rounded-full">
                <span className="w-7 h-7 flex items-center justify-center rounded-full bg-red-600 text-white text-xs font-bold">
                  {(user.name || user.email || "U")[0].toUpperCase()}
                </span>
                <span className="text-sm text-gray-200">
                  {user.name || user.email}
                </span>
              </div>

              <button
                onClick={handleLogout}
                className="ml-2 bg-gray-700 hover:bg-red-600 transition text-white px-4 py-2 rounded-lg text-sm"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;