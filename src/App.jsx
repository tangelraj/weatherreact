import React from "react";
import WeatherCard from "./components/WeatherCard";

function App() {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-100 to-blue-300">
      <WeatherCard />
    </div>
  );
}

export default App;
