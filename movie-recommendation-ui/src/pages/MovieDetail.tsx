import { motion } from "framer-motion";
import { useParams, useNavigate } from "react-router-dom";
import { Play, Heart, ArrowLeft, Star, Clock, Calendar } from "lucide-react";
import { useState } from "react";

// Placeholder data — baad mein TMDB API se aayega
const movieData: Record<
  string,
  {
    id: number;
    title: string;
    overview: string;
    poster: string;
    backdrop: string;
    rating: number;
    runtime: string;
    year: string;
    genres: string[];
    tagline: string;
  }
> = {
  "1": {
    id: 1,
    title: "Interstellar",
    overview:
      "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival. Cooper, a former NASA pilot, is recruited for a mission to find a new habitable planet beyond our galaxy.",
    poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    backdrop:
      "https://image.tmdb.org/t/p/original/xJHokMbljvjADYdit5fK5VQsXEG.jpg",
    rating: 8.6,
    runtime: "2h 49m",
    year: "2014",
    genres: ["Sci-Fi", "Adventure", "Drama"],
    tagline: "Mankind was born on Earth. It was never meant to die here.",
  },
  "2": {
    id: 2,
    title: "Inception",
    overview:
      "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    poster: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
    backdrop:
      "https://image.tmdb.org/t/p/original/8ZTVqvKDQ8emSGUEMjsS4yHAwrp.jpg",
    rating: 8.8,
    runtime: "2h 28m",
    year: "2010",
    genres: ["Action", "Sci-Fi", "Thriller"],
    tagline: "Your mind is the scene of the crime.",
  },
};

const MovieDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isFavorite, setIsFavorite] = useState(false);

  const movie = id ? movieData[id] : null;

  if (!movie) {
    return (
      <div className="min-h-screen bg-[#0a0f1e] text-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-white/50 text-xl mb-4">Movie not found</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/movies")}
            className="bg-blue-600 px-6 py-3 rounded-full font-semibold"
          >
            Back to Movies
          </motion.button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white">
      {/* Backdrop */}
      <div className="relative h-[50vh] overflow-hidden">
        <img
          src={movie.backdrop}
          alt={movie.title}
          className="w-full h-full object-cover"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1e] via-[#0a0f1e]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0f1e]/80 to-transparent" />

        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate(-1)}
          className="absolute top-6 left-8 flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full text-sm font-medium hover:bg-white/20 transition-all"
        >
          <ArrowLeft size={16} />
          Back
        </motion.button>
      </div>

      {/* Movie Info */}
      <div className="px-12 -mt-32 relative z-10">
        <div className="flex gap-10">
          {/* Poster */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-shrink-0"
          >
            <div className="w-52 h-80 rounded-2xl overflow-hidden shadow-2xl shadow-blue-900/40 border border-white/10">
              <img
                src={movie.poster}
                alt={movie.title}
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col gap-4 pt-20"
          >
            {/* Tagline */}
            <p className="text-blue-400 text-sm italic">{movie.tagline}</p>

            {/* Title */}
            <h1 className="text-5xl font-bold">{movie.title}</h1>

            {/* Meta Info */}
            <div className="flex items-center gap-6 text-white/50 text-sm">
              <span className="flex items-center gap-1">
                <Star
                  size={14}
                  className="text-yellow-400"
                  fill="currentColor"
                />
                <span className="text-yellow-400 font-semibold">
                  {movie.rating}
                </span>
              </span>
              <span className="flex items-center gap-1">
                <Clock size={14} />
                {movie.runtime}
              </span>
              <span className="flex items-center gap-1">
                <Calendar size={14} />
                {movie.year}
              </span>
            </div>

            {/* Genres */}
            <div className="flex gap-2 flex-wrap">
              {movie.genres.map((genre) => (
                <span
                  key={genre}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-blue-600/20 border border-blue-500/30 text-blue-300"
                >
                  {genre}
                </span>
              ))}
            </div>

            {/* Overview */}
            <p className="text-white/60 leading-relaxed max-w-2xl">
              {movie.overview}
            </p>

            {/* Buttons */}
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
                onClick={() => setIsFavorite(!isFavorite)}
                className={`flex items-center gap-2 border px-6 py-3 rounded-full font-semibold transition-all ${
                  isFavorite
                    ? "bg-red-500/20 border-red-500/50 text-red-400"
                    : "border-white/20 hover:border-white/50 text-white"
                }`}
              >
                <Heart size={18} fill={isFavorite ? "currentColor" : "none"} />
                {isFavorite ? "Saved" : "Favorite"}
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
