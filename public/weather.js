(() => {
  "use strict";

  const elements = document.querySelectorAll("[data-weather-summary]");
  if (!elements.length) return;

  const weatherUrl = "/api/rajshahi-weather";

  const conditions = {
    0: ["☀️", "Clear sky"],
    1: ["🌤️", "Mainly clear"],
    2: ["⛅", "Partly cloudy"],
    3: ["☁️", "Overcast"],
    45: ["🌫️", "Fog"],
    48: ["🌫️", "Rime fog"],
    51: ["🌦️", "Light drizzle"],
    53: ["🌦️", "Drizzle"],
    55: ["🌧️", "Dense drizzle"],
    56: ["🌧️", "Freezing drizzle"],
    57: ["🌧️", "Dense freezing drizzle"],
    61: ["🌧️", "Light rain"],
    63: ["🌧️", "Rain"],
    65: ["🌧️", "Heavy rain"],
    66: ["🌧️", "Freezing rain"],
    67: ["🌧️", "Heavy freezing rain"],
    71: ["🌨️", "Light snow"],
    73: ["🌨️", "Snow"],
    75: ["❄️", "Heavy snow"],
    77: ["❄️", "Snow grains"],
    80: ["🌦️", "Rain showers"],
    81: ["🌧️", "Rain showers"],
    82: ["⛈️", "Heavy rain showers"],
    85: ["🌨️", "Snow showers"],
    86: ["❄️", "Heavy snow showers"],
    95: ["⛈️", "Thunderstorm"],
    96: ["⛈️", "Thunderstorm with hail"],
    99: ["⛈️", "Heavy thunderstorm"]
  };

  async function updateWeather() {
    try {
      const response = await fetch(weatherUrl, { cache: "no-store" });
      if (!response.ok) throw new Error("Weather service returned " + response.status);

      const data = await response.json();
      const current = data && data.current;
      if (!current || typeof current.temperature_2m !== "number") {
        throw new Error("Current weather data is unavailable.");
      }

      const temperature = Math.round(current.temperature_2m);
      const condition = conditions[current.weather_code] || ["🌡️", "Current conditions"];
      const summary = condition[0] + " " + temperature + "°C";
      const accessible = "Rajshahi weather: " + condition[1] + ", " + temperature + " degrees Celsius";

      elements.forEach((element) => {
        element.textContent = summary;
        element.title = "Rajshahi · " + condition[1] + " · " + temperature + "°C";
        element.setAttribute("aria-label", accessible);
      });
    } catch (error) {
      elements.forEach((element) => {
        element.textContent = "—°C";
        element.title = "Rajshahi weather is temporarily unavailable";
        element.setAttribute("aria-label", "Rajshahi weather temporarily unavailable");
      });
      console.warn("Rajshahi weather:", error);
    }
  }

  updateWeather();
  window.setInterval(updateWeather, 15 * 60 * 1000);
})();
