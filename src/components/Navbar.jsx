import { Link, NavLink } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../Store/authSlice";

export default function Navbar() {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Listings", path: "/listings" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="fixed top-0 w-full backdrop-blur-md bg-black/30 border-b border-white/20 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-white hover:text-blue-400 transition">
          miniAirbnb
        </Link>

        {/* Right side: Nav Links & Auth */}
        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `text-lg font-medium ${
                  isActive ? "text-red-400" : "text-white hover:text-blue-400"
                } transition-colors`
              }
            >
              {item.name}
            </NavLink>
          ))}

          {user ? (
            <>
              <NavLink
                to="/create-listing"
                className={({ isActive }) =>
                  `text-lg font-medium ${
                    isActive ? "text-red-400" : "text-white hover:text-blue-400"
                  } transition-colors`
                }
              >
                Create Listing
              </NavLink>
              <button
                onClick={() => dispatch(logout())}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/auth"
              className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
            >
              Login
            </Link>
          )}
        </div>
      </div>

      {/* Mobile Menu (optional, small screens) */}
      {/* You can add a hamburger menu here later if needed */}
    </nav>
  );
}
