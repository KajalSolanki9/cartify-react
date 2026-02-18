import { NavLink, useNavigate } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "../redux/Slices/CartSlice";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const { cart } = useSelector((state) => state);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const user = JSON.parse(localStorage.getItem("user"));

  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);
// Close dropdown when clicked outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  // Logout
  const logoutHandler = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("user");
    dispatch(clearCart());
    navigate("/login");
  };

  return (
    <motion.div
      initial={{ y: 0, opacity: 1 }}
  animate={{ y: 0, opacity: 1 }}
  className="bg-slate-900 sticky  top-0 z-50 shadow-md"
    >
      <nav className="flex justify-between items-center h-20 max-w-6xl mx-auto px-4 text-white">

        {/* LOGO */}
        <NavLink to="/">
          <motion.img
            src="/logo.png"
            alt="Logo"
            className="h-12"
            whileHover={{ scale: 1.1 }}
          />
        </NavLink>

        {/* LINKS */}
        <div className="flex items-center gap-6 relative">

          <NavLink to="/" className="hover:text-green-400">
            Home
          </NavLink>

          {/* CART */}
          <NavLink to="/cart" className="relative">
            <motion.div
              whileHover={{ scale: 1.2 }}
              animate={cart.length > 0 ? { y: [0, -4, 0] } : {}}
              transition={{ repeat: Infinity, duration: 1.2 }}
            >
              <FaShoppingCart className="text-2xl" />
            </motion.div>

            {cart.length > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-2 bg-green-600 text-xs w-5 h-5 flex justify-center items-center rounded-full"
              >
                {cart.length}
              </motion.span>
            )}
          </NavLink>

          {/* AUTH */}
          {!isLoggedIn ? (
            <>
              <NavLink to="/login" className="hover:text-green-400">
                Login
              </NavLink>
              <NavLink to="/signup" className="hover:text-green-400">
                Signup
              </NavLink>
            </>
          ) : (
            <div ref={dropdownRef} className="relative">

              <button
                onClick={() => setOpen(!open)}
                className="font-semibold flex items-center gap-1 hover:text-green-400"
              >
                Hi, {user?.name}
                <motion.span animate={{ rotate: open ? 180 : 0 }}>
                  ▾
                </motion.span>
              </button>

              <AnimatePresence>
                {open && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: -10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="absolute right-0 mt-3 w-44 bg-white text-black rounded-xl shadow-lg overflow-hidden"
                  >
                    <button
                      onClick={() => {
                        navigate("/orders");
                        setOpen(false);
                      }}
                      className="block w-full text-left px-4 py-3 hover:bg-gray-100"
                    >
                      My Orders
                    </button>

                    <button
                      onClick={logoutHandler}
                      className="block w-full text-left px-4 py-3 text-red-600 hover:bg-gray-100"
                    >
                      Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          )}
        </div>
      </nav>
    </motion.div>
  );
};

export default Navbar;
