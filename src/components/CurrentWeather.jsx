import { motion, AnimatePresence } from "framer-motion";
import { Sun, CloudRain, Snowflake, Cloud, Zap, CloudDrizzle } from "lucide-react";

const conditionIcons = {
  sunny:  { Icon: Sun,          className: "text-amber-300" },
  rainy:  { Icon: CloudRain,    className: "text-blue-200"  },
  snowy:  { Icon: Snowflake,    className: "text-sky-100"   },
  cloudy: { Icon: Cloud,        className: "text-gray-200"  },
  stormy: { Icon: Zap,          className: "text-yellow-300"},
  drizzle:{ Icon: CloudDrizzle, className: "text-blue-300"  },
};

export function WeatherIcon({ condition, size = 24, className = "" }) {
  const entry = conditionIcons[condition] ?? conditionIcons.sunny;
  const { Icon, className: defaultClass } = entry;
  return <Icon size={size} className={`${defaultClass} ${className}`} />;
}

export default function CurrentWeather({ data }) {
  const { city, country, condition, temp, feelsLike, high, low, description } = data;

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut", staggerChildren: 0.08 },
    },
    exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={city}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="flex flex-col items-center px-6 pt-6 pb-2 text-white"
      >
        {/* City & Country */}
        <motion.div variants={itemVariants} className="flex items-center gap-1 mb-1">
          <span className="text-lg font-semibold tracking-wide">{city}</span>
          <span className="text-sm text-white/60 font-medium">{country}</span>
        </motion.div>

        {/* Weather Icon */}
        <motion.div
          variants={itemVariants}
          className="my-3"
          animate={{
            y: [0, -6, 0],
            rotate: condition === "sunny" ? [0, 5, -5, 0] : 0,
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <WeatherIcon condition={condition} size={72} />
        </motion.div>

        {/* Temperature */}
        <motion.div variants={itemVariants} className="flex items-start">
          <span className="text-8xl font-extrabold leading-none tracking-tighter">
            {temp}
          </span>
          <span className="text-4xl font-light mt-3 text-white/80">°C</span>
        </motion.div>

        {/* Description */}
        <motion.p
          variants={itemVariants}
          className="text-white/70 text-sm font-medium tracking-wide mt-1 capitalize"
        >
          {description}
        </motion.p>

        {/* High / Low + Feels Like */}
        <motion.div variants={itemVariants} className="flex gap-3 mt-4">
          <span className="px-3 py-1.5 rounded-full bg-white/15 border border-white/20 text-xs font-semibold text-white/90 backdrop-blur-sm">
            ↑ {high}°
          </span>
          <span className="px-3 py-1.5 rounded-full bg-white/15 border border-white/20 text-xs font-semibold text-white/90 backdrop-blur-sm">
            ↓ {low}°
          </span>
          <span className="px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-white/60 backdrop-blur-sm">
            Feels {feelsLike}°
          </span>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
