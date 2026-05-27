import { useState } from "react";
import { motion } from "framer-motion";
import { Search, MapPin, Loader2 } from "lucide-react";

export default function SearchBar({ onCitySearch, isLoading = false }) {
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && value.trim()) {
      onCitySearch(value.trim());
      setValue("");
    }
  };

  return (
    <motion.div
      className="mx-4 mt-4"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <motion.div
        className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/15 backdrop-blur-md border border-white/25 shadow-lg"
        animate={{
          boxShadow: focused
            ? "0 0 0 2px rgba(255,255,255,0.5), 0 8px 32px rgba(0,0,0,0.2)"
            : "0 4px 16px rgba(0,0,0,0.15)",
        }}
        transition={{ duration: 0.2 }}
      >
        <Search size={18} className="text-white/70 shrink-0" />
        <input
          id="city-search-input"
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="Search city… (press Enter)"
          disabled={isLoading}
          className="flex-1 bg-transparent text-white placeholder-white/50 text-sm font-medium outline-none min-h-[44px] disabled:opacity-60"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="words"
          spellCheck="false"
        />
        {value.length > 0 && (
          <motion.button
            id="clear-search-btn"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            onClick={() => setValue("")}
            className="text-white/50 hover:text-white/80 transition-colors text-lg leading-none"
            aria-label="Clear search"
          >
            ×
          </motion.button>
        )}
        {isLoading ? (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="shrink-0"
          >
            <Loader2 size={16} className="text-white/60" />
          </motion.div>
        ) : (
          <MapPin size={16} className="text-white/40 shrink-0" />
        )}
      </motion.div>

      <p className="text-center text-white/40 text-xs mt-2 font-medium tracking-wide">
        Try "London" or "New York"
      </p>
    </motion.div>
  );
}
