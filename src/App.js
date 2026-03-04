import { useState } from "react";
import "./App.css";
import { WiDaySunny, WiRain, WiCloudy } from "react-icons/wi";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement);

function App() {

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);

  const apiKey = "f40acd3074c5378430cf91d830f6f963";

  let weatherIcon = null;
let backgroundClass = "";

if(weather){
  const condition = weather.weather[0].main;

  if(condition === "Clear"){
    weatherIcon = <WiDaySunny size={80} />;
    backgroundClass = "sunny";
  }
  else if(condition === "Rain"){
    weatherIcon = <WiRain size={80} />;
    backgroundClass = "rainy";
  }
  else{
    weatherIcon = <WiCloudy size={80} />;
    backgroundClass = "cloudy";
  }
}


  const getWeather = async () => {

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    const data = await response.json();
    setWeather(data);

    getForecast(city);
  };

const getForecast = async (cityName) => {

  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=${apiKey}&units=metric`
  );

  const data = await response.json();

  setForecast(data.list.slice(0,5));
};
  const getLocationWeather = () => {
    navigator.geolocation.getCurrentPosition(async (position) => {

      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
      );

      const data = await response.json();
      setWeather(data);
      getForecast(data.name);
    });
  };
  // useEffect(() => {
  //   getLocationWeather();
  // }, []);


    const chartData = {
  labels: forecast.map((item) => item.dt_txt.split(" ")[1]),
  datasets: [
    {
      label: "Temperature (°C)",
      data: forecast.map((item) => item.main.temp),
      borderColor: "blue",
      fill: false
    }
  ]
};

  return (
    <div className={`container ${backgroundClass}`}>
  

      <h1>🌤 Weather App</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter city"
          value={city}
          onChange={(e)=>setCity(e.target.value)}
        />

        <button onClick={getWeather}>Search</button>

        <button onClick={getLocationWeather}>
          Use Current Location
        </button>
      </div>

      {weather && (
        <div className="weather-card">

          <h2>{weather.name}, {weather.sys.country}</h2>

          {weatherIcon}

          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt="weather icon"/>

          <h3>{weather.main.temp} °C</h3>
          <p>{weather.weather[0].description}</p>

          <p>Humidity: {weather.main.humidity}%</p>
          <p>Wind: {weather.wind.speed} km/h</p>

          </div>
        )}

          {forecast.length > 0 && (
          <div className="forecast">

          <h3>5 Day Forecast</h3>

          <div className="forecast-container">

            {forecast.map((item,index)=>(
            <div key={index} className="forecast-card">

            <p>{item.main.temp}°C</p>

            <img src={`https://openweathermap.org/img/wn/${item.weather[0].icon}.png`} alt="icon"/>

            <p>{item.weather[0].main}</p>

        </div>
      ))}
      </div>
      </div>
    )}
      {forecast.length > 0 && (
  <div className="chart">
    <h3>Hourly Temperature</h3>
    <Line data={chartData} />
  </div>
)}

    </div>
  );
}

export default App;