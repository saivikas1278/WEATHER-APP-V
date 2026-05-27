export const weatherProfiles = {
  mumbai: {
    city: "Mumbai",
    country: "IN",
    condition: "sunny",
    temp: 32,
    feelsLike: 36,
    high: 35,
    low: 27,
    description: "Clear skies & blazing sun",
    hourly: [
      { time: "Now",  condition: "sunny",  temp: 32 },
      { time: "1 PM", condition: "sunny",  temp: 34 },
      { time: "2 PM", condition: "cloudy", temp: 33 },
      { time: "3 PM", condition: "cloudy", temp: 31 },
      { time: "4 PM", condition: "sunny",  temp: 30 },
    ],
    daily: [
      { day: "Today", condition: "sunny",  min: 27, max: 35 },
      { day: "Wed",   condition: "sunny",  min: 26, max: 34 },
      { day: "Thu",   condition: "cloudy", min: 25, max: 31 },
      { day: "Fri",   condition: "rainy",  min: 23, max: 28 },
      { day: "Sat",   condition: "sunny",  min: 26, max: 33 },
    ],
    details: {
      humidity: "72%",
      windSpeed: "18 km/h",
      uvIndex: "8 (Very High)",
      visibility: "10 km",
    },
  },

  london: {
    city: "London",
    country: "GB",
    condition: "rainy",
    temp: 14,
    feelsLike: 11,
    high: 16,
    low: 10,
    description: "Heavy showers all day",
    hourly: [
      { time: "Now",  condition: "rainy",  temp: 14 },
      { time: "1 PM", condition: "rainy",  temp: 13 },
      { time: "2 PM", condition: "cloudy", temp: 14 },
      { time: "3 PM", condition: "rainy",  temp: 12 },
      { time: "4 PM", condition: "cloudy", temp: 13 },
    ],
    daily: [
      { day: "Today", condition: "rainy",  min: 10, max: 16 },
      { day: "Wed",   condition: "rainy",  min: 9,  max: 14 },
      { day: "Thu",   condition: "cloudy", min: 11, max: 17 },
      { day: "Fri",   condition: "cloudy", min: 12, max: 18 },
      { day: "Sat",   condition: "sunny",  min: 13, max: 20 },
    ],
    details: {
      humidity: "88%",
      windSpeed: "25 km/h",
      uvIndex: "2 (Low)",
      visibility: "4 km",
    },
  },

  "new york": {
    city: "New York",
    country: "US",
    condition: "snowy",
    temp: -2,
    feelsLike: -7,
    high: 1,
    low: -5,
    description: "Light snowfall, stay warm",
    hourly: [
      { time: "Now",  condition: "snowy",  temp: -2 },
      { time: "1 PM", condition: "snowy",  temp: -3 },
      { time: "2 PM", condition: "cloudy", temp: -1 },
      { time: "3 PM", condition: "snowy",  temp: -2 },
      { time: "4 PM", condition: "snowy",  temp: -4 },
    ],
    daily: [
      { day: "Today", condition: "snowy",  min: -5, max: 1  },
      { day: "Wed",   condition: "snowy",  min: -6, max: 0  },
      { day: "Thu",   condition: "cloudy", min: -3, max: 3  },
      { day: "Fri",   condition: "cloudy", min: -1, max: 5  },
      { day: "Sat",   condition: "sunny",  min: 2,  max: 8  },
    ],
    details: {
      humidity: "65%",
      windSpeed: "30 km/h",
      uvIndex: "1 (Low)",
      visibility: "6 km",
    },
  },
};

export function getWeatherData(cityQuery) {
  const key = cityQuery.trim().toLowerCase();
  return weatherProfiles[key] ?? weatherProfiles["mumbai"];
}
