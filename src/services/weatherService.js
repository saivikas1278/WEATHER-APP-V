/**
 * weatherService.js
 * Centralized OpenWeatherMap API client.
 * All raw OWM JSON is normalized here — components receive the same
 * shape they always expected from mockData.js.
 */

const BASE_URL = "https://api.openweathermap.org/data/2.5";
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const TIMEOUT_MS = 10_000;

// ─── Condition Mapper ──────────────────────────────────────────────────────────
/**
 * Maps OWM weather condition codes to our internal condition strings.
 * Reference: https://openweathermap.org/weather-conditions
 */
export function owmCodeToCondition(id) {
  if (id >= 200 && id < 300) return "stormy";
  if (id >= 300 && id < 400) return "drizzle";
  if (id >= 500 && id < 600) return "rainy";
  if (id >= 600 && id < 700) return "snowy";
  if (id >= 700 && id < 800) return "cloudy"; // fog, haze, mist, smoke
  if (id === 800)             return "sunny";
  if (id > 800)               return "cloudy";
  return "sunny";
}

// ─── Time Formatter ────────────────────────────────────────────────────────────
/**
 * Converts an OWM dt_txt string ("2025-05-27 15:00:00")
 * into a short local time label ("3 PM").
 */
function formatHourLabel(dtTxt, index) {
  if (index === 0) return "Now";
  const date = new Date(dtTxt.replace(" ", "T") + "Z");
  return date.toLocaleTimeString([], { hour: "numeric", hour12: true }).replace(":00", "");
}

// ─── Day Label ─────────────────────────────────────────────────────────────────
function formatDayLabel(dateStr, isToday) {
  if (isToday) return "Today";
  const date = new Date(dateStr);
  return date.toLocaleDateString([], { weekday: "short" });
}

// ─── Mode Helper ───────────────────────────────────────────────────────────────
/** Returns the most frequently occurring value in an array. */
function mode(arr) {
  const freq = {};
  arr.forEach((v) => { freq[v] = (freq[v] ?? 0) + 1; });
  return Object.entries(freq).sort((a, b) => b[1] - a[1])[0][0];
}

// ─── Hourly Builder ────────────────────────────────────────────────────────────
function buildHourly(forecastList) {
  return forecastList.slice(0, 5).map((entry, i) => ({
    time:      formatHourLabel(entry.dt_txt, i),
    condition: owmCodeToCondition(entry.weather[0].id),
    temp:      Math.round(entry.main.temp),
  }));
}

// ─── Daily Builder ─────────────────────────────────────────────────────────────
function buildDaily(forecastList) {
  // Group entries by UTC date string (YYYY-MM-DD)
  const byDay = {};
  forecastList.forEach((entry) => {
    const dateKey = entry.dt_txt.slice(0, 10);
    if (!byDay[dateKey]) byDay[dateKey] = [];
    byDay[dateKey].push(entry);
  });

  const todayKey = new Date().toISOString().slice(0, 10);

  return Object.entries(byDay)
    .slice(0, 5) // take at most 5 days
    .map(([dateKey, entries]) => {
      const conditions = entries.map((e) => owmCodeToCondition(e.weather[0].id));
      const mins = entries.map((e) => e.main.temp_min);
      const maxs = entries.map((e) => e.main.temp_max);
      return {
        day:       formatDayLabel(dateKey, dateKey === todayKey),
        condition: mode(conditions),
        min:       Math.round(Math.min(...mins)),
        max:       Math.round(Math.max(...maxs)),
      };
    });
}

// ─── UV Index Helper ───────────────────────────────────────────────────────────
/**
 * OWM free tier doesn't expose UV Index.
 * We derive a human-readable estimate from the cloud coverage + condition.
 */
function estimateUV(weatherData) {
  const clouds = weatherData.clouds?.all ?? 0;
  const id = weatherData.weather[0].id;
  if (id >= 500) return "0–1 (Low)";
  if (clouds > 80) return "1–2 (Low)";
  if (clouds > 50) return "2–4 (Moderate)";
  const hour = new Date().getUTCHours();
  if (hour < 6 || hour > 18) return "0 (None)";
  if (clouds > 20) return "4–6 (Moderate)";
  return "7–9 (High)";
}

// ─── Fetch with Timeout ────────────────────────────────────────────────────────
async function fetchWithTimeout(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (res.status === 404) {
      const err = new Error("City not found. Please check the spelling and try again.");
      err.code = "CITY_NOT_FOUND";
      throw err;
    }
    if (!res.ok) {
      if (res.status === 401) {
        const err = new Error("Invalid or inactive API key. (New OpenWeatherMap keys can take up to 2 hours to activate. Falling back to Demo Mode...)");
        err.code = "API_KEY_UNAUTHORIZED";
        throw err;
      }
      const err = new Error(`OpenWeatherMap returned ${res.status}. Please try again.`);
      err.code = "API_ERROR";
      throw err;
    }
    return res.json();
  } catch (e) {
    if (e.name === "AbortError") {
      const err = new Error("Request timed out. Check your connection and try again.");
      err.code = "NETWORK_ERROR";
      throw err;
    }
    throw e;
  } finally {
    clearTimeout(timer);
  }
}

// ─── Public API ────────────────────────────────────────────────────────────────
/**
 * Fetches live weather data for a city and returns it normalized
 * to the exact shape our components expect.
 *
 * @param {string} city  — city name (e.g. "Mumbai", "London")
 * @returns {Promise<WeatherData>}
 * @throws  Error with `.code` in ["CITY_NOT_FOUND", "API_ERROR", "NETWORK_ERROR"]
 */
export async function fetchWeatherData(city) {
  const currentUrl  = `${BASE_URL}/weather?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`;
  const forecastUrl = `${BASE_URL}/forecast?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`;

  // Parallel fetch — both requests fire simultaneously
  const [current, forecast] = await Promise.all([
    fetchWithTimeout(currentUrl),
    fetchWithTimeout(forecastUrl),
  ]);

  const forecastList = forecast.list;

  // Today's entries for high/low (same calendar day)
  const todayStr = new Date().toISOString().slice(0, 10);
  const todayEntries = forecastList.filter((e) => e.dt_txt.startsWith(todayStr));
  const allTemps = todayEntries.length > 0 ? todayEntries : forecastList.slice(0, 3);

  const high = Math.round(Math.max(...allTemps.map((e) => e.main.temp_max)));
  const low  = Math.round(Math.min(...allTemps.map((e) => e.main.temp_min)));

  // Wind: OWM gives m/s → convert to km/h
  const windKph = Math.round(current.wind.speed * 3.6);

  // Visibility: OWM gives metres → convert to km (capped at 10 km display)
  const visKm = current.visibility != null
    ? `${(current.visibility / 1000).toFixed(1)} km`
    : "N/A";

  return {
    // CurrentWeather
    city:        current.name,
    country:     current.sys.country,
    condition:   owmCodeToCondition(current.weather[0].id),
    temp:        Math.round(current.main.temp),
    feelsLike:   Math.round(current.main.feels_like),
    high,
    low,
    description: current.weather[0].description
      .replace(/\b\w/g, (c) => c.toUpperCase()), // Title-case

    // HourlyForecast
    hourly: buildHourly(forecastList),

    // DailyForecast
    daily: buildDaily(forecastList),

    // WeatherDetailsGrid
    details: {
      humidity:  `${current.main.humidity}%`,
      windSpeed: `${windKph} km/h`,
      uvIndex:   estimateUV(current),
      visibility: visKm,
    },
  };
}
