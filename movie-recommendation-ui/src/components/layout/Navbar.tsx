import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Film, Sparkles, Heart, Search } from "lucide-react";

const Navbar = () => {
  const location = useLocation();

  const navLinks = [
    { path: "/", label: "Home", icon: <Film size={18} /> },
    { path: "/movies", label: "Movies", icon: <Search size={18} /> },
    { path: "/ai", label: "AI Pick", icon: <Sparkles size={18} /> },
    { path: "/favorites", label: "Favorites", icon: <Heart size={18} /> },
  ];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 bg-[#0a0f1e]/80 backdrop-blur-md border-b border-white/10"
    >
      {/* Logo */}
      <Link to="/">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-2"
        >
          <Film className="text-blue-500" size={28} />
          <span className="text-white text-xl font-bold tracking-wide">
            Cine<span className="text-blue-500">AI</span>
          </span>
        </motion.div>
      </Link>

      {/* Nav Links */}
      <div className="flex items-center gap-2">
        {navLinks.map((link) => (
          <Link to={link.path} key={link.path}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                location.pathname === link.path
                  ? "bg-blue-600 text-white"
                  : "text-white/60 hover:text-white hover:bg-white/10"
              }`}
            >
              {link.icon}
              {link.label}
            </motion.div>
          </Link>
        ))}
      </div>
    </motion.nav>
  );
};

export default Navbar;
