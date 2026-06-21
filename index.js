const apiKey = "b11c2f12a158afaa8f03d0f134867a4e";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

// Select elements
const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");

const weatherIcon = document.querySelector(".weather-icon");
const temp = document.querySelector(".temp");
const city = document.querySelector(".city");
const humidity = document.querySelector(".humidity");
const wind = document.querySelector(".wind");
const weatherDiv = document.querySelector(".weather");
const errorDiv = document.querySelector(".error");

// Fetch weather function
async function checkWeather(cityName) {
    try {
        const response = await fetch(apiUrl + cityName + `&appid=${apiKey}`);

        // If city not found
        if (response.status === 404) {
            errorDiv.style.display = "block";
            weatherDiv.style.display = "none";
            return;
        }

        const data = await response.json();

        // Hide error if success
        errorDiv.style.display = "none";
        weatherDiv.style.display = "block";

        // Update UI
        temp.innerHTML = Math.round(data.main.temp) + "°C";
        city.innerHTML = data.name;
        humidity.innerHTML = data.main.humidity + "%";
        wind.innerHTML = data.wind.speed + " km/h";

        // Weather icon
        const condition = data.weather[0].main;

        if (condition === "Clouds") {
            weatherIcon.src = "images/clouds.png";
        } else if (condition === "Clear") {
            weatherIcon.src = "images/clear.png";
        } else if (condition === "Rain") {
            weatherIcon.src = "images/rain.png";
        } else if (condition === "Drizzle") {
            weatherIcon.src = "images/drizzle.png";
        } else if (condition === "Mist") {
            weatherIcon.src = "images/mist.png";
        } else {
            weatherIcon.src = "images/clear.png"; // default
        }

    } catch (error) {
        console.log("Error:", error);
        errorDiv.style.display = "block";
        weatherDiv.style.display = "none";
    }
}

// Button click event
searchBtn.addEventListener("click", () => {
    if (searchBox.value.trim() !== "") {
        checkWeather(searchBox.value);
    }
});

// Enter key support
searchBox.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        checkWeather(searchBox.value);
    }
});