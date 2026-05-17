import React, { useState } from 'react'
import axios from 'axios'

const OPENWEATHER_API_KEY = process.env.REACT_APP_OPENWEATHER_API_KEY;

export default function App() {

    const [city, setCity] = useState("");
    const [weather, setWeather] = useState(null);

    const handleCityChange = (event) => {
        setCity(event.target.value)
    }

    const fetchWeather = async () => {
        try {

            if (!OPENWEATHER_API_KEY) {
                console.error("Missing REACT_APP_OPENWEATHER_API_KEY environment variable");
                return;
            }

            const response = await axios.get(
                "https://api.openweathermap.org/data/2.5/weather",
                {
                    params: {
                        q: city,
                        units: "metric",
                        appid: OPENWEATHER_API_KEY,
                    },
                }
            );

            setWeather(response.data);

        } catch (error) {

            console.log("Error fetching weather data", error);

        }
    }

    const handleClick = () => {
        fetchWeather();
    }

    return (

        <div className="weather-container">

            <div className="search-box">

                <input
                    type="text"
                    placeholder="Enter city"
                    value={city}
                    onChange={handleCityChange}
                />

                <button onClick={handleClick}>🔍</button>

            </div>

            {weather && (

                <>

                    <img
                        src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                        alt="weather"
                        className="weather-icon"
                    />

                    <h1 className="temperature">
                        {weather.main.temp}°C
                    </h1>

                    <h2 className="city">
                        {weather.name}
                    </h2>

                    <div className="details">

                        <div className="col">

                            <img
                                src="https://cdn-icons-png.flaticon.com/512/728/728093.png"
                                alt="humidity"
                            />

                            <div>

                                <p className="humidity">
                                    {weather.main.humidity}%
                                </p>

                                <p className="text">
                                    Humidity
                                </p>

                            </div>

                        </div>

                        <div className="col">

                            <img
                                src="https://cdn-icons-png.flaticon.com/512/553/553416.png"
                                alt="wind"
                            />

                            <div>

                                <p className="wind">
                                    {weather.wind.speed} km/h
                                </p>

                                <p className="text">
                                    Wind Speed
                                </p>

                            </div>

                        </div>

                    </div>

                </>

            )}

        </div>
    )
}
