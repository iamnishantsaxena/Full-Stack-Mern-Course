const form = document.querySelector("#weather-form");
const cityInput = document.querySelector("#city");
const statusEl = document.querySelector("#status");
const resultEl = document.querySelector("#result");

async function getWeather(city) {
    statusEl.textContent = "Loading...";
    resultEl.textContent = "";

    try {
        const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;
        const geoResponse = await fetch(geoUrl);
        
        if (!geoResponse.ok) throw new Error(`Server said: ${geoResponse.statusText}`);
        
        const geo = await geoResponse.json();
        if (!geo.results || geo.results.length === 0) throw new Error("City not found");

        const {latitude, longitude, name, country} = geo.results[0];

        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
        const weatherResponse = await fetch(weatherUrl);

        if (!weatherResponse.ok) throw new Error(`Server said: ${weatherResponse.statusText}`);
        
        const {current_weather} = await weatherResponse.json();

        statusEl.textContent = "";
        // resultEl.innerHTML = `
        //     <h2>Weather in ${name}, ${country}</h2>
        //     <p>Temperature: ${current_weather.temperature}°C</p>
        //     <p>Wind Speed: ${current_weather.windspeed} km/h</p>
        //     <p>Weather Code: ${current_weather.weathercode}</p>
        // `;

        resultEl.innerText = `Weather in ${name}, ${country}: Temperature: ${current_weather.temperature}°C, Wind Speed: ${current_weather.windspeed} km/h, Weather Code: ${current_weather.weathercode}`;
    } catch (error) {
        statusEl.textContent = `Could not fetch weather data: ${error.message}`;
    }
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const city = cityInput.value.trim();
    if (city) {
        getWeather(city);
    } else {
        statusEl.textContent = "Please enter a city name.";
    }
});