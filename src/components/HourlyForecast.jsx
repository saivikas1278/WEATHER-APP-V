import { motion } from "framer-motion";
import { WeatherIcon } from "./CurrentWeather";

export default function HourlyForecast({ hourly }) {
  return (
    <motion.div
      className="mx-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.15, ease: "easeOut" }}
    >
      {/* Glass card */}
      <div className="rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 shadow-xl px-4 py-4">
        <p className="text-white/50 text-xs font-semibold uppercase tracking-widest mb-3 px-1">
          Hourly
        </p>

        {/* Scrollable strip */}
        <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-1">
          {hourly.map((entry, i) => (
            <motion.div
              key={entry.time}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.1 + i * 0.06 }}
              className="flex flex-col items-center gap-2 px-4 py-3 rounded-2xl bg-white/10 border border-white/15 shrink-0 min-w-[64px]"
            >
              <span className="text-white/60 text-xs font-medium">{entry.time}</span>
              <WeatherIcon condition={entry.condition} size={20} />
              <span className="text-white text-sm font-bold">{entry.temp}°</span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
