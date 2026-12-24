

const axios = require("axios");

async function fetchWeather() {
    const url = "https://api.open-meteo.com/v1/forecast?latitude=36.75&longitude=3.06&current=temperature_2m,relative_humidity_2m";

    const response = await axios.get(url);
    const data = response.data;

    return {
        temperature: data.current.temperature_2m,
        humidity: data.current.relative_humidity_2m,
        timestamp: new Date(data.current.time)
    };
}

module.exports = fetchWeather;
