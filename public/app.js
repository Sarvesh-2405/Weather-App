const weatherInfo = document.getElementById('weatherInfo');
const errorMessage = document.getElementById('errorMessage');
const cityInput = document.getElementById('cityInput');

async function getWeather() {
    const city = cityInput.value.trim();
    if (!city) {
        showError('Please enter a city name');
        return;
    }

    try {
        const response = await fetch(`/weather?city=${encodeURIComponent(city)}`);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Failed to fetch weather data');
        }

        displayWeather(data);
        errorMessage.style.display = 'none';
    } catch (error) {
        showError(error.message);
    }
}

function displayWeather(data) {
    const windSpeedKmh = Math.round(data.wind.speed * 3.6); // Convert m/s to km/h
    weatherInfo.innerHTML = `
        <div class="weather-details">
            <div class="main-weather">
                <h2 class="temperature">${Math.round(data.main.temp)}°C</h2>
                <h3 class="location">${data.name}, ${data.sys.country}</h3>
                <p class="description">${data.weather[0].description}</p>
            </div>
            <div class="weather-grid">
                <div class="weather-item">
                    <i class="fas fa-temperature-high"></i>
                    <p class="label">Feels Like</p>
                    <p class="value">${Math.round(data.main.feels_like)}°C</p>
                </div>
                <div class="weather-item">
                    <i class="fas fa-tint"></i>
                    <p class="label">Humidity</p>
                    <p class="value">${data.main.humidity}%</p>
                </div>
                <div class="weather-item">
                    <i class="fas fa-wind"></i>
                    <p class="label">Wind Speed</p>
                    <p class="value">${windSpeedKmh} km/h</p>
                </div>
                <div class="weather-item">
                    <i class="fas fa-compress-alt"></i>
                    <p class="label">Pressure</p>
                    <p class="value">${data.main.pressure} hPa</p>
                </div>
            </div>
        </div>
    `;
    weatherInfo.classList.add('active');
    
    // Update background based on time
    const hour = new Date(data.dt * 1000).getHours();
    const isDay = hour >= 6 && hour < 18;
    document.body.classList.remove('day', 'night');
    document.body.classList.add(isDay ? 'day' : 'night');
}

function showError(message) {
    document.getElementById('errorText').textContent = message;
    errorMessage.style.display = 'flex';
    weatherInfo.classList.remove('active');
}

// Add event listener for Enter key
cityInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        getWeather();
    }
});