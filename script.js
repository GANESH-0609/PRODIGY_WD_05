const apiKey = "YOUR_API_KEY";

document.getElementById("searchBtn").addEventListener("click", function () {
    let city = document.getElementById("cityInput").value;
    if (city) {
        getWeather(city);
    }
});

document.getElementById("locationBtn").addEventListener("click", function () {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(position => {
            let lat = position.coords.latitude;
            let lon = position.coords.longitude;
            getWeatherByLocation(lat, lon);
        });
    } else {
        alert("Geolocation is not supported by your browser.");
    }
});

function getWeather(city) {
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
        .then(response => response.json())
        .then(data => displayWeather(data))
        .catch(error => console.log(error));
}

function getWeatherByLocation(lat, lon) {
    fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`)
        .then(response => response.json())
        .then(data => displayWeather(data))
        .catch(error => console.log(error));
}

function displayWeather(data) {
    if (!data || data.cod == "404" || !data.main) {
        document.getElementById("weatherResult").innerHTML = `
            <p style="color: #ff6b6b; font-size:18px;">❌ City not found or API error</p>
        `;
        return;
    }

    document.getElementById("weatherResult").innerHTML = `
        <h2>${data.name}${data.sys && data.sys.country ? ", " + data.sys.country : ""}</h2>
        <p><strong>Temperature:</strong> ${data.main.temp}°C</p>
        <p><strong>Feels Like:</strong> ${data.main.feels_like}°C</p>
        <p><strong>Weather:</strong> ${data.weather[0].description}</p>
        <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
        <p><strong>Wind Speed:</strong> ${data.wind.speed} m/s</p>
    `;
}

