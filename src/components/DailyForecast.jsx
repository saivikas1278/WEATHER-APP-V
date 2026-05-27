import { motion } from "framer-motion";
import { WeatherIcon } from "./CurrentWeather";

function TempBar({ min, max, allMin, allMax }) {
  const range = allMax - allMin || 1;
  const leftPct = ((min - allMin) / range) * 100;
  const widthPct = ((max - min) / range) * 100;

  return (
    <div className="flex items-center gap-2 flex-1 min-w-0">
      <span className="text-white/50 text-xs w-8 text-right shrink-0">{min}°</span>
      <div className="flex-1 h-1.5 bg-white/15 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-blue-300 to-amber-300 rounded-full"
          initial={{ width: 0, marginLeft: `${leftPct}%` }}
          animate={{ width: `${widthPct}%`, marginLeft: `${leftPct}%` }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
        />
      </div>
      <span className="text-white/90 text-xs font-semibold w-8 shrink-0">{max}°</span>
    </div>
  );
}

export default function DailyForecast({ daily }) {
  const allTemps = daily.flatMap((d) => [d.min, d.max]);
  const allMin = Math.min(...allTemps);
  const allMax = Math.max(...allTemps);

  return (
    <motion.div
      className="mx-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.22, ease: "easeOut" }}
    >
      <div className="rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 shadow-xl px-5 py-4">
        <p className="text-white/50 text-xs font-semibold uppercase tracking-widest mb-3">
          5-Day Forecast
        </p>

        <div className="flex flex-col divide-y divide-white/10">
          {daily.map((entry, i) => (
            <motion.div
              key={entry.day}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.18 + i * 0.07 }}
              className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
            >
              {/* Day label */}
              <span className="text-white/80 text-sm font-semibold w-12 shrink-0">
                {entry.day}
              </span>

              {/* Condition icon */}
              <WeatherIcon condition={entry.condition} size={18} />

              {/* Temperature bar */}
              <TempBar
                min={entry.min}
                max={entry.max}
                allMin={allMin}
                allMax={allMax}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
