import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { useState } from "react";

const Movies = () => {
  const [search, setSearch] = useState("");

  // Placeholder movies for now — baad mein TMDB se aayenge
  const placeholderMovies = [
    {
      id: 1,
      title: "Interstellar",
      year: "2014",
      rating: 8.6,
      poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    },
    {
      id: 2,
      title: "Inception",
      year: "2010",
      rating: 8.8,
      poster: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
    },
    {
      id: 3,
      title: "The Dark Knight",
      year: "2008",
      rating: 9.0,
      poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    },
    {
      id: 4,
      title: "Dune",
      year: "2021",
      rating: 8.0,
      poster: "https://image.tmdb.org/t/p/w500/d5NXSklpcvkS585fyI5k0etFNiz.jpg",
    },
    {
      id: 5,
      title: "Oppenheimer",
      year: "2023",
      rating: 8.5,
      poster: "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    },
    {
      id: 6,
      title: "Avatar",
      year: "2009",
      rating: 7.9,
      poster: "https://image.tmdb.org/t/p/w500/jRXYjXNq0Cs2TcJjLkki24MLp7u.jpg",
    },
    {
      id: 7,
      title: "Tenet",
      year: "2020",
      rating: 7.4,
      poster: "https://image.tmdb.org/t/p/w500/k68nPLbIST6NP96JmTxmZijZchr.jpg",
    },
    {
      id: 8,
      title: "1917",
      year: "2019",
      rating: 8.3,
      poster: "https://image.tmdb.org/t/p/w500/iZf0KyrE25z1sage4SYFLCCrMi9.jpg",
    },
  ];

  const filtered = placeholderMovies.filter((m) =>
    m.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white px-12 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-10"
      >
        <h1 className="text-4xl font-bold mb-2">🎬 Movies</h1>
        <p className="text-white/50">
          Browse and discover your next favourite film
        </p>
      </motion.div>

      {/* Search Bar */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="relative mb-10 max-w-lg"
      >
        <Search
          className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40"
          size={18}
        />
        <input
          type="text"
          placeholder="Search movies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-white/5 border border-white/10 rounded-full pl-12 pr-6 py-3 text-white placeholder-white/30 focus:outline-none focus:border-blue-500 transition-all"
        />
      </motion.div>

      {/* Movies Grid */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
      >
        {filtered.map((movie, index) => (
          <motion.div
            key={movie.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            whileHover={{ scale: 1.04, y: -4 }}
            className="relative rounded-2xl overflow-hidden border border-white/10 bg-white/5 cursor-pointer group"
          >
            {/* Poster */}
            <div className="h-72 overflow-hidden">
              <img
                src={movie.poster}
                alt={movie.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Info */}
            <div className="p-4">
              <h3 className="font-semibold text-white truncate">
                {movie.title}
              </h3>
              <div className="flex items-center justify-between mt-1">
                <span className="text-white/40 text-sm">{movie.year}</span>
                <span className="text-yellow-400 text-sm font-medium">
                  ⭐ {movie.rating}
                </span>
              </div>
            </div>

            {/* Hover Glow */}
            <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl" />
          </motion.div>
        ))}
      </motion.div>

      {/* Empty State */}
      {filtered.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-white/40 mt-20 text-lg"
        >
          No movies found for "<span className="text-white/70">{search}</span>"
        </motion.div>
      )}
    </div>
  );
};

export default Movies;
