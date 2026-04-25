import { motion } from "framer-motion";
import { Play, Heart } from "lucide-react";

const Home = () => {
  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white">
      {/* Hero Section */}
      <section className="relative flex items-center justify-between px-12 py-16 min-h-[85vh]">

        {/* Left Side — Featured Movie Info */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col gap-6 max-w-xl z-10"
        >
          <span className="text-blue-400 text-sm font-semibold tracking-widest uppercase">
            Featured Movie
          </span>

          <h1 className="text-6xl font-bold leading-tight">
            Interstellar
          </h1>

          <div className="flex items-center gap-4 text-white/50 text-sm">
            <span>⭐ 8.6</span>
            <span>•</span>
            <span>2h 49m</span>
            <span>•</span>
            <span>2014</span>
          </div>

          <p className="text-white/60 text-base leading-relaxed">
            A team of explorers travel through a wormhole in space in an
            attempt to ensure humanity's survival.
          </p>

          <div className="flex items-center gap-4 mt-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-semibold transition-all"
            >
              <Play size={18} fill="white" />
              Watch Now
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 border border-white/20 hover:border-white/50 text-white px-6 py-3 rounded-full font-semibold transition-all"
            >
              <Heart size={18} />
              Favorite
            </motion.button>
          </div>
        </motion.div>

        {/* Right Side — Movie Poster */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="w-72 h-[420px] rounded-2xl overflow-hidden shadow-2xl shadow-blue-900/40 border border-white/10">
            <img
              src="https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"
              alt="Interstellar"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Glow effect */}
          <div className="absolute inset-0 rounded-2xl bg-blue-500/20 blur-2xl -z-10" />
        </motion.div>

        {/* Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-3xl -z-10" />
      </section>

      {/* Top Movies Section — placeholder for now */}
      <section className="px-12 pb-16">
        <h2 className="text-2xl font-bold mb-6">🎬 Top Movies</h2>
        <div className="grid grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-64 rounded-2xl bg-white/5 border border-white/10 animate-pulse"
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
