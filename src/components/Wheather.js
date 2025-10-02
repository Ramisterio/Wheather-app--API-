import React, { useState } from 'react';
import axios from 'axios';

function Wheather() {
  const [City, setCity] = useState("");
  const [Weather, setWeather] = useState(null);

  const handleCityChange = (event) => setCity(event.target.value);

  const fetchWeather = async () => {
    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${City}&appid=e5282c81cc6481ccd44e6385892c9dc5&units=metric`
      );
      setWeather(response.data);
    } catch (error) {
      console.log('Error fetching weather data:', error);
      setWeather(null);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-300 p-4">
      <div className="
        flex flex-col items-center justify-center
        bg-gradient-to-r from-green-500 to-gray-900
        p-6 md:p-8 rounded-xl shadow-xl
        w-full max-w-md min-h-[600px]
      ">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-6 text-center">
          Weather App
        </h1>

        <input
          type="text"
          placeholder="City..."
          value={City}
          onChange={handleCityChange}
          className="
            border border-gray-300 rounded-lg px-4 py-2 w-full mb-4
            focus:outline-none focus:ring-2 focus:ring-blue-400
          "
        />

        <button
          onClick={fetchWeather}
          className="
            mt-2 w-full bg-red-500 hover:bg-red-600
            text-white font-semibold px-6 py-2 rounded-lg shadow-md
            transition duration-200
          "
        >
          Get Weather
        </button>

        {Weather && (
          <div className="mt-6 w-full">
            <h2 className="text-2xl font-bold text-white mb-4 text-center">
              {Weather.name}
            </h2>

            <p className="text-white text-lg font-medium mb-2 flex justify-between">
              🌡️ Temperature: <span className="font-semibold">{Weather.main.temp}°C</span>
            </p>

            <p className="text-white text-lg font-medium mb-2 flex justify-between">
              💧 Humidity: <span className="font-semibold">{Weather.main.humidity}%</span>
            </p>

            <p className="text-white text-lg font-medium mb-2 flex justify-between">
              📊 Pressure: <span className="font-semibold">{Weather.main.pressure} hPa</span>
            </p>

            <p className="text-white text-lg font-medium mb-2 flex justify-between">
              📝 Description: <span className="font-semibold">{Weather.weather[0].description}</span>
            </p>

            <p className="text-white text-lg font-medium flex justify-between">
              ☁️ Clouds: <span className="font-semibold">{Weather.clouds.all}%</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Wheather;
