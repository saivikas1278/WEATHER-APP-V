import { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { fetchWeatherData } from "./services/weatherService";
import { getWeatherData } from "./mockData";
import BackgroundWrapper from "./components/BackgroundWrapper";
import SearchBar from "./components/SearchBar";
import CurrentWeather from "./components/CurrentWeather";
import HourlyForecast from "./components/HourlyForecast";
import DailyForecast from "./components/DailyForecast";
import WeatherDetailsGrid from "./components/WeatherDetailsGrid";
import LoadingSpinner from "./components/LoadingSpinner";
import Toast from "./components/Toast";

const DEFAULT_CITY = "Mumbai";

export default function App() {
  // ─── State ───────────────────────────────────────────────────────────────────
  const [weatherData, setWeatherData]   = useState(null);
  const [status, setStatus]             = useState("loading"); // "loading" | "success" | "error"
  const [toastMessage, setToastMessage] = useState(null);
  const [lastUpdated, setLastUpdated]   = useState(null);

  // ─── Fetch Logic ─────────────────────────────────────────────────────────────
  const loadCity = useCallback(async (city) => {
    setStatus("loading");
    try {
      const data = await fetchWeatherData(city);
      setWeatherData(data);
      setStatus("success");
      setLastUpdated(new Date());
    } catch (err) {
      const isUnauthorizedKey = err.code === "API_KEY_UNAUTHORIZED";

      if (!weatherData || isUnauthorizedKey) {
        // Graceful fallback to mock data to keep the interface functional and beautiful
        const fallbackData = getWeatherData(city);
        setWeatherData(fallbackData);
        setStatus("success");
        setLastUpdated(null); // Triggers "Demo Mode" label in footer

        if (isUnauthorizedKey) {
          setToastMessage("Demo Mode active: The API key is invalid/inactive. (New keys take up to 2 hours to activate)");
        } else {
          setToastMessage(`Unable to connect. Loaded offline demo for ${city}.`);
        }
      } else {
        // Keep existing live data visible and display transient error toast
        setStatus("success");
        setToastMessage(err.message ?? "Something went wrong. Please try again.");
      }
    }
  }, [weatherData]);

  // ─── Initial Fetch ────────────────────────────────────────────────────────────
  useEffect(() => {
    loadCity(DEFAULT_CITY);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ─── Handlers ────────────────────────────────────────────────────────────────
  const handleCitySearch = (city) => loadCity(city);
  const handleDismissToast = () => setToastMessage(null);

  // ─── Helpers ─────────────────────────────────────────────────────────────────
  const formatLastUpdated = () => {
    if (!lastUpdated) return "Updated just now";
    const diff = Math.floor((Date.now() - lastUpdated) / 60000);
    if (diff < 1) return "Updated just now";
    return `Updated ${diff} min ago`;
  };

  // ─── Render: First-load spinner (no data at all yet) ──────────────────────────
  const showFullScreenLoader = status === "loading" && !weatherData;

  // ─── Render: Inline search-bar loading indicator ─────────────────────────────
  const isSearching = status === "loading" && !!weatherData;

  return (
    <BackgroundWrapper condition={weatherData?.condition ?? "sunny"}>
      {/* Toast: error notification — floats above everything */}
      <Toast message={toastMessage} onDismiss={handleDismissToast} />

      <div className="w-full h-full max-w-md mx-auto flex flex-col">
        <AnimatePresence mode="wait">
          {showFullScreenLoader ? (
            /* ── Full-screen first-load spinner ── */
            <LoadingSpinner key="spinner" message={`Loading weather for ${DEFAULT_CITY}…`} />
          ) : (
            /* ── Main scrollable UI ── */
            <motion.div
              key="content"
              className="w-full h-full overflow-y-auto scrollbar-hide"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              {/* Search bar — sticky at the top */}
              <div className="sticky top-0 z-20 backdrop-blur-sm">
                <SearchBar
                  onCitySearch={handleCitySearch}
                  isLoading={isSearching}
                />
              </div>

              {/* Weather content — keyed on city for transition */}
              <AnimatePresence mode="wait">
                {weatherData && (
                  <motion.div
                    key={weatherData.city}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex flex-col gap-4 pb-10"
                  >
                    {/* Hero: current weather */}
                    <CurrentWeather data={weatherData} />

                    {/* Hourly strip */}
                    <HourlyForecast hourly={weatherData.hourly} />

                    {/* 5-day forecast */}
                    <DailyForecast daily={weatherData.daily} />

                    {/* Details grid */}
                    <WeatherDetailsGrid details={weatherData.details} />

                    {/* Footer */}
                    <p className="text-center text-white/30 text-xs font-medium pb-2">
                      SkyGlass · {formatLastUpdated()}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </BackgroundWrapper>
  );
}
