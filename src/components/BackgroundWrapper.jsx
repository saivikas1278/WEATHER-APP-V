import { motion, AnimatePresence } from "framer-motion";

const gradients = {
  sunny: "from-amber-400 via-orange-400 to-sky-500",
  rainy: "from-slate-700 via-slate-600 to-indigo-800",
  snowy: "from-slate-300 via-blue-200 to-slate-500",
  cloudy: "from-slate-500 via-gray-500 to-slate-700",
  stormy: "from-gray-800 via-slate-700 to-purple-900",
  night: "from-indigo-900 via-purple-900 to-slate-900",
};

export default function BackgroundWrapper({ condition, children }) {
  const gradient = gradients[condition] ?? gradients.sunny;

  return (
    <div className="relative w-full h-full overflow-hidden font-sans">
      {/* Animated gradient layer */}
      <AnimatePresence mode="wait">
        <motion.div
          key={condition}
          className={`absolute inset-0 bg-gradient-to-br ${gradient}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        />
      </AnimatePresence>

      {/* Decorative blurred orbs */}
      <div
        className="absolute top-[-80px] right-[-60px] w-72 h-72 rounded-full opacity-30 blur-3xl pointer-events-none"
        style={{ background: "rgba(255,255,255,0.25)" }}
      />
      <div
        className="absolute bottom-[-60px] left-[-40px] w-60 h-60 rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: "rgba(255,255,255,0.20)" }}
      />

      {/* Content */}
      <div className="relative z-10 w-full h-full">{children}</div>
    </div>
  );
}
