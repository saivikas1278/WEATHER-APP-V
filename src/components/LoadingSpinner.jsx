import { motion } from "framer-motion";
import { Sun } from "lucide-react";

export default function LoadingSpinner({ message = "Fetching weather…" }) {
  return (
    <motion.div
      className="flex flex-col items-center justify-center h-full gap-6 px-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Glassmorphism card */}
      <div className="flex flex-col items-center gap-5 px-10 py-10 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl">
        {/* Spinning icon */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="text-amber-300"
        >
          <Sun size={52} strokeWidth={1.5} />
        </motion.div>

        {/* Pulsing dots */}
        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-white/60 inline-block"
              animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                delay: i * 0.2,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        <p className="text-white/70 text-sm font-medium tracking-wide text-center">
          {message}
        </p>
      </div>
    </motion.div>
  );
}
