const apiKey = "YOUR_API_KEY_HERE"; // 🔴 Paste your API key here

async function getWeather() {
  const city = document.getElementById("city").value;
  if (city === "") return alert("Please enter a city name");

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod !== 200) {
      alert("City not found");
      return;
    }

    document.getElementById("location").textContent = data.name;
    document.getElementById("temperature").textContent =
      `Temperature: ${data.main.temp} °C`;
    document.getElementById("condition").textContent =
      `Condition: ${data.weather[0].description}`;
    document.getElementById("humidity").textContent =
      `Humidity: ${data.main.humidity}%`;
    document.getElementById("wind").textContent =
      `Wind Speed: ${data.wind.speed} m/s`;

  } catch (error) {
    alert("Error fetching weather data");
  }
}
