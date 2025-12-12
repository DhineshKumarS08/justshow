import { Link, useNavigate } from "react-router-dom";
import { logout } from "../utils/auth";
import { jwtDecode } from "jwt-decode";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  let isAdmin = false;

  if (token) {
    try {
      const decoded = jwtDecode(token);
      if (decoded.role === "admin") {
        isAdmin = true;
      }
    } catch (e) {
      // ignore invalid token
    }
  }

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="flex flex-wrap items-center py-4 px-6 fixed w-full top-0 z-50 backdrop-blur-md bg-black/30 border-b border-white/10 transition-all duration-300">
      <div className="text-3xl font-extrabold tracking-tight mr-auto">
        <Link to="/" className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 drop-shadow-sm hover:opacity-80 transition">
          JustShow
        </Link>
      </div>

      <div className="flex gap-8 items-center flex-wrap">
        {["Home", "Movies", "About", "Contact"].map((item) => (
          <Link
            key={item}
            to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
            className="relative text-gray-300 font-medium transition duration-300 hover:text-white group"
          >
            {item}
            <span className="absolute left-0 bottom-[-4px] w-0 h-[2px] bg-yellow-500 transition-all duration-300 group-hover:w-full"></span>
          </Link>
        ))}

        <Link
          to="/my-bookings"
          className="relative text-gray-300 font-medium transition duration-300 hover:text-white group"
        >
          My Bookings
          <span className="absolute left-0 bottom-[-4px] w-0 h-[2px] bg-yellow-500 transition-all duration-300 group-hover:w-full"></span>
        </Link>

        {isAdmin && (
          <Link to="/admin" className="text-yellow-400 font-bold hover:text-yellow-300 transition animate-pulse">
            Dashboard
          </Link>
        )}

        <button
          onClick={handleLogout}
          className="px-5 py-2 text-sm font-bold text-white bg-gradient-to-r from-red-600 to-red-700 rounded-lg shadow-lg hover:from-red-500 hover:to-red-600 hover:shadow-red-500/30 transition transform hover:-translate-y-0.5 ml-4"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
