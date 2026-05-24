import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

import {
  FaMoon,
  FaSun,
} from "react-icons/fa";

import {
  ThemeContext,
} from "../../context/ThemeContext";

const Navbar = () => {

  const { user, logout } = useContext(AuthContext);

  const {
    darkMode,
    toggleTheme,
  } = useContext(ThemeContext);

  return (
    <nav className="bg-black text-white px-4 md:px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4">

      <Link
        to="/"
        className="text-2xl font-bold text-gold"
      >
        Sharmili Bangles Shoppie
      </Link>

      

      <div className="flex flex-wrap justify-center gap-4 items-center">

        <Link to="/">Home</Link>

        <Link to="/cart">Cart</Link>

        <Link to="/shop">Shop</Link>

        <Link to="/wishlist">Wishlist</Link>

        <Link to="/orders">Orders</Link>




        {user?.role === "ROLE_ADMIN" && (
          <Link to="/admin">
            Admin
          </Link>
        )}
        

        {user ? (
          <>
            <span>{user.name}</span>

            <button
              onClick={logout}
              className="bg-gold px-4 py-2 rounded-lg"
            >
              Logout
            </button>

          </>
        ) : (
          <>
            <Link to="/login">Login</Link>

            <Link to="/register">Register</Link>


          </>
        )}

        <button
        onClick={toggleTheme}
        className="text-xl"
      >
        {darkMode ? <FaSun /> : <FaMoon />}
      </button>

      </div>
    </nav>
  );
};

export default Navbar;