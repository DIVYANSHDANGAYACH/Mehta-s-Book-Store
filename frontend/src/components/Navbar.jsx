import { Menu, MoonStar, ShoppingBag, Sun, UserCircle2, X } from "lucide-react";
import { motion } from "framer-motion";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";

const linkClass = ({ isActive }) =>
  `text-sm transition ${isActive ? "text-gold" : "text-white/70 hover:text-white"}`;

const Navbar = ({ onCartOpen }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { count } = useCart();
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-base/90 backdrop-blur-xl">
      <nav className="section-shell flex h-16 items-center justify-between">
        <Link to="/" className="font-title text-xl font-bold tracking-wide text-white">
          Mehta&apos;s <span className="gold-text">Book Store</span>
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          <NavLink to="/" className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/products" className={linkClass}>
            Books
          </NavLink>
          {user ? (
            <NavLink to="/profile" className={linkClass}>
              Profile
            </NavLink>
          ) : (
            <NavLink to="/login" className={linkClass}>
              Login
            </NavLink>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="rounded-full border border-white/20 p-2 text-white/80 transition hover:text-gold"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={18} /> : <MoonStar size={18} />}
          </button>

          <button
            onClick={onCartOpen}
            className="relative rounded-full border border-white/20 p-2 text-white/80 transition hover:text-gold"
            aria-label="Open cart"
          >
            <ShoppingBag size={18} />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 rounded-full bg-gold px-1.5 text-[10px] font-bold text-black">
                {count}
              </span>
            )}
          </button>

          {user && (
            <button
              onClick={handleLogout}
              className="hidden rounded-full border border-white/20 px-3 py-1 text-xs text-white/80 transition hover:border-gold hover:text-gold md:block"
            >
              Logout
            </button>
          )}

          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="rounded-full border border-white/20 p-2 text-white/80 md:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <motion.div
        initial={false}
        animate={{ height: mobileOpen ? "auto" : 0, opacity: mobileOpen ? 1 : 0 }}
        className="overflow-hidden border-t border-white/10 md:hidden"
      >
        <div className="section-shell flex flex-col gap-3 py-4 text-sm">
          <NavLink to="/" className={linkClass} onClick={() => setMobileOpen(false)}>
            Home
          </NavLink>
          <NavLink to="/products" className={linkClass} onClick={() => setMobileOpen(false)}>
            Books
          </NavLink>
          {user ? (
            <NavLink to="/profile" className={linkClass} onClick={() => setMobileOpen(false)}>
              <span className="inline-flex items-center gap-2">
                <UserCircle2 size={16} /> Profile
              </span>
            </NavLink>
          ) : (
            <NavLink to="/login" className={linkClass} onClick={() => setMobileOpen(false)}>
              Login
            </NavLink>
          )}
        </div>
      </motion.div>
    </header>
  );
};

export default Navbar;

