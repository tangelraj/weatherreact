import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchWeather } from "../features/weatherSlice";

const WeatherCard = () => {
  const [city, setCity] = useState("");
  const dispatch = useDispatch();
  const { data, status, error } = useSelector((state) => state.weather);

  const handleSearch = () => {
    if (city.trim() !== "") {
      dispatch(fetchWeather(city));
    }
  };

  return (
    <div className="bg-white shadow-2xl rounded-2xl p-8 w-[400px] text-center">
      <h1 className="text-2xl font-bold text-blue-600 mb-5">Weather App</h1>

      <div className="flex mb-5">
        <input
          type="text"
          placeholder="Enter city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="flex-1 border border-gray-300 rounded-l-lg p-2 focus:outline-none"
        />
        <button
          onClick={handleSearch}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-r-lg transition-all"
        >
          Search
        </button>
      </div>

      {/* Loading State */}
      {status === "loading" && (
        <p className="text-gray-500 animate-pulse">Fetching weather...</p>
      )}

      {/* Error State */}
      {status === "failed" && (
        <p className="text-red-500">
          {error.includes("404") ? "City not found" : `Error: ${error}`}
        </p>
      )}

      {/* Success State */}
      {status === "succeeded" && data && (
        <div className="text-gray-700 mt-5">
          <h2 className="text-xl font-semibold mb-2">{data.name}</h2>
          <p className="text-4xl font-bold text-blue-600 mb-2">
            {Math.round(data.main.temp)}°C
          </p>
          <p className="capitalize text-lg mb-2">{data.weather[0].description}</p>
          <p className="text-sm">
            Humidity: {data.main.humidity}% | Wind: {data.wind.speed} m/s
          </p>
        </div>
      )}
    </div>
  );
};

export default WeatherCard;
