const cityInput = document.getElementById("city");
const searchBtn = document.getElementById("searchBtn");

async function getWeather() {
  const city = cityInput.value.trim();
  if (!city) {
    alert("Enter a city name");
    return;
  }

  document.getElementById("desc").textContent = "Loading...";

  const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`);
  const geoData = await geoRes.json();

  if (!geoData.results) {
    document.getElementById("desc").textContent = "City not found";
    return;
  }

  const { latitude, longitude, name, country } = geoData.results[0];

  const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,weather_code`);
  const weatherData = await weatherRes.json();
  const current = weatherData.current;

  document.getElementById("cityName").textContent = `${name}, ${country}`;
  document.getElementById("temp").textContent = `${current.temperature_2m}°C`;
  document.getElementById("wind").textContent = `Wind: ${current.wind_speed_10m} km/h`;
  document.getElementById("desc").textContent = "Live weather updated";
}

searchBtn.addEventListener("click", getWeather);
cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") getWeather();
});