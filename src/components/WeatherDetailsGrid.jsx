import { motion } from "framer-motion";
import { Droplets, Wind, Sun, Eye } from "lucide-react";

const statConfig = [
  {
    id: "humidity",
    label: "Humidity",
    icon: Droplets,
    iconClass: "text-blue-300",
    bgClass: "from-blue-500/20 to-cyan-500/10",
  },
  {
    id: "windSpeed",
    label: "Wind",
    icon: Wind,
    iconClass: "text-teal-300",
    bgClass: "from-teal-500/20 to-emerald-500/10",
  },
  {
    id: "uvIndex",
    label: "UV Index",
    icon: Sun,
    iconClass: "text-amber-300",
    bgClass: "from-amber-500/20 to-orange-500/10",
  },
  {
    id: "visibility",
    label: "Visibility",
    icon: Eye,
    iconClass: "text-purple-300",
    bgClass: "from-purple-500/20 to-violet-500/10",
  },
];

export default function WeatherDetailsGrid({ details }) {
  return (
    <motion.div
      className="mx-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3, ease: "easeOut" }}
    >
      <p className="text-white/50 text-xs font-semibold uppercase tracking-widest mb-3 px-1">
        Details
      </p>
      <div className="grid grid-cols-2 gap-3">
        {statConfig.map(({ id, label, icon: Icon, iconClass, bgClass }, i) => (
          <motion.div
            key={id}
            id={`detail-${id}`}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, delay: 0.28 + i * 0.07 }}
            className={`rounded-3xl bg-gradient-to-br ${bgClass} backdrop-blur-md border border-white/20 shadow-lg px-4 py-4 flex flex-col gap-2`}
          >
            <div className="flex items-center justify-between">
              <span className="text-white/55 text-xs font-semibold uppercase tracking-wide">
                {label}
              </span>
              <Icon size={16} className={iconClass} />
            </div>
            <span className="text-white font-bold text-base leading-tight">
              {details[id]}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
