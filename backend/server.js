require("dotenv").config();
const express = require("express");
const axios = require("axios");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

// Simple city → coordinates mapping (can expand later)
const cityCoordinates = {
  delhi: { lat: 28.61, lon: 77.20 },
  mumbai: { lat: 19.07, lon: 72.87 },
  london: { lat: 51.50, lon: -0.12 },
  bangalore: { lat: 12.97, lon: 77.59 }
};

app.get("/weather/:city", async (req, res) => {
  const city = req.params.city.toLowerCase();

  if (!cityCoordinates[city]) {
    return res.status(404).json({ message: "City not supported yet" });
  }

  const { lat, lon } = cityCoordinates[city];

  try {
    const apiUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;
    const response = await axios.get(apiUrl);

    const temperature = response.data.current_weather.temperature;
    const description = "Live weather data";

    db.query(
      "INSERT INTO weather_logs (city, temperature, description) VALUES (?, ?, ?)",
      [city, temperature, description]
    );

    res.json({
      city,
      temp: temperature,
      desc: description
    });
  } catch (error) {
    res.status(500).json({ message: "Weather fetch failed" });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
