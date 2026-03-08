const API_KEY = "013bf8a07eeb0105fa2d2c137406e4e8";

function getWeather() {

    const city = document.getElementById("cityInput").value;
    const weatherDiv = document.getElementById("weather");

    if (city === "") {
        weatherDiv.innerHTML = "Please enter city name";
        return;
    }

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city},IN&units=metric&appid=${API_KEY}`)
    .then(response => response.json())
    .then(data => {

        weatherDiv.innerHTML = `
        <h2>${data.name}</h2>
        <p>🌡 Temperature: ${data.main.temp} °C</p>
        <p>🌥 Condition: ${data.weather[0].description}</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
        <p>🌬 Wind Speed: ${data.wind.speed} m/s</p>
        `;

    })
    .catch(() => {
        weatherDiv.innerHTML = "City not found";
    });

}