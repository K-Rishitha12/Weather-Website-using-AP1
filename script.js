const apiKey = "fd63016d218263d67e74da0e48ea420d"; // Your OpenWeatherMap API key

async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  const weatherInfo = document.getElementById("weatherInfo");
  const errorMsg = document.getElementById("errorMsg");
  const loader = document.getElementById("loader");

  if (city === "") {
    errorMsg.textContent = "⚠ Please enter a city name!";
    errorMsg.style.display = "block";
    weatherInfo.style.display = "none";
    return;
  }

  // Start loader
  loader.style.display = "block";
  errorMsg.style.display = "none";
  weatherInfo.style.display = "none";

  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`;

  try {
    const response = await fetch(apiUrl);
    const data = await response.json();

    if (!response.ok || data.cod !== 200) {
      throw new Error(data.message || "City not found");
    }

    // ✅ Show only the city name (no country code)
    document.getElementById("cityName").textContent = data.name;

    document.getElementById("temperature").textContent = `🌡 Temperature: ${data.main.temp} °C`;
    document.getElementById("description").textContent = `☁ Condition: ${data.weather[0].description}`;
    document.getElementById("icon").src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    loader.style.display = "none";
    weatherInfo.style.display = "block";
    errorMsg.style.display = "none";

  } catch (error) {
    loader.style.display = "none";
    errorMsg.textContent = `❌ Error: ${error.message}`;
    errorMsg.style.display = "block";
    weatherInfo.style.display = "none";
  }
}
