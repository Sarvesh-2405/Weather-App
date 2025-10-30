# Weather App

A real-time weather application that displays weather information for any city using the OpenWeatherMap API.

## Features

- Search for weather by city name
- Display current temperature, weather conditions, humidity, and wind speed
- Responsive design that works on desktop and mobile
- Error handling for invalid cities or network issues

## Setup

1. Clone this repository
2. Install dependencies:
   ```
   npm install
   ```
3. Create a `.env` file in the root directory and add your OpenWeatherMap API key:
   ```
   OPENWEATHER_API_KEY=your_api_key_here
   ```
   Get your API key from [OpenWeatherMap](https://openweathermap.org/api)

4. Start the server:
   ```
   npm start
   ```
   For development with auto-reload:
   ```
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:3000`

## Tech Stack

- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express
- API: OpenWeatherMap

## Project Structure

```
weather-app/
├── public/
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── src/
│   └── server.js
├── .env
└── package.json
```

## License

MIT