import { motion } from "framer-motion";
import { Sparkles, Send } from "lucide-react";
import { useState } from "react";

const moodSuggestions = [
  "I'm feeling happy 😊",
  "I want something thrilling 😱",
  "I'm feeling romantic 💕",
  "I want to laugh 😂",
  "I'm feeling adventurous 🚀",
  "I want to cry 😢",
];

const AiRecommend = () => {
  const [mood, setMood] = useState("");
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!mood.trim()) return;
    setLoading(true);
    setResponse(null);

    // Placeholder — baad mein Groq API se connect karenge
    setTimeout(() => {
      setResponse(
        `Based on your mood "${mood}", I recommend watching **Interstellar** — a mind-bending space epic that will leave you in awe. Also check out **Inception** for a thrilling experience and **The Martian** for something uplifting!`,
      );
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white px-12 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-10"
      >
        <div className="flex items-center gap-3 mb-2">
          <Sparkles className="text-blue-400" size={28} />
          <h1 className="text-4xl font-bold">AI Movie Pick</h1>
        </div>
        <p className="text-white/50">
          Tell me your mood — I'll find the perfect movie for you!
        </p>
      </motion.div>

      {/* Mood Suggestions */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="flex flex-wrap gap-3 mb-8"
      >
        {moodSuggestions.map((suggestion) => (
          <motion.button
            key={suggestion}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setMood(suggestion)}
            className={`px-4 py-2 rounded-full text-sm border transition-all duration-300 ${
              mood === suggestion
                ? "bg-blue-600 border-blue-600 text-white"
                : "border-white/10 text-white/60 hover:border-blue-500 hover:text-white bg-white/5"
            }`}
          >
            {suggestion}
          </motion.button>
        ))}
      </motion.div>

      {/* Input Box */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="relative max-w-2xl mb-8"
      >
        <textarea
          rows={3}
          placeholder="Describe your mood or what kind of movie you want..."
          value={mood}
          onChange={(e) => setMood(e.target.value)}
          className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder-white/30 focus:outline-none focus:border-blue-500 transition-all resize-none"
        />
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleSubmit}
          disabled={loading || !mood.trim()}
          className="absolute bottom-4 right-4 flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed text-white px-5 py-2 rounded-full text-sm font-semibold transition-all"
        >
          <Send size={16} />
          {loading ? "Thinking..." : "Ask AI"}
        </motion.button>
      </motion.div>

      {/* AI Response */}
      {loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="max-w-2xl"
        >
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="text-blue-400 animate-pulse" size={20} />
              <span className="text-white/60 text-sm">
                CineAI is thinking...
              </span>
            </div>
            <div className="space-y-2">
              <div className="h-3 bg-white/10 rounded animate-pulse w-full" />
              <div className="h-3 bg-white/10 rounded animate-pulse w-4/5" />
              <div className="h-3 bg-white/10 rounded animate-pulse w-3/5" />
            </div>
          </div>
        </motion.div>
      )}

      {response && !loading && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <div className="bg-white/5 border border-blue-500/30 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="text-blue-400" size={20} />
              <span className="text-blue-400 text-sm font-semibold">
                CineAI Recommends
              </span>
            </div>
            <p className="text-white/80 leading-relaxed">{response}</p>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default AiRecommend;
