export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "method_not_allowed" });
  }

  res.setHeader("Cache-Control", "s-maxage=600, stale-while-revalidate=300");

  try {
    const weatherUrl = new URL("https://api.open-meteo.com/v1/forecast");
    weatherUrl.searchParams.set("latitude", "24.3745");
    weatherUrl.searchParams.set("longitude", "88.6042");
    weatherUrl.searchParams.set("current", "temperature_2m,weather_code");
    weatherUrl.searchParams.set("temperature_unit", "celsius");
    weatherUrl.searchParams.set("timezone", "Asia/Dhaka");

    const upstream = await fetch(weatherUrl);
    if (!upstream.ok) {
      throw new Error("Weather provider returned " + upstream.status);
    }

    const payload = await upstream.json();
    const current = payload && payload.current;
    if (!current || typeof current.temperature_2m !== "number") {
      throw new Error("Current weather data is missing.");
    }

    return res.status(200).json({
      current: {
        temperature_2m: current.temperature_2m,
        weather_code: current.weather_code
      }
    });
  } catch (error) {
    console.error("Rajshahi weather proxy:", error);
    return res.status(503).json({ error: "weather_temporarily_unavailable" });
  }
}
