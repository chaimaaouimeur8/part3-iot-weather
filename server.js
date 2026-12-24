require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const Reading = require("./models/Reading");
const fetchWeather = require("./utils/fetchWeather");
const readingRoutes = require("./routes/readingRoutes");

const app = express();

app.use(express.json());
app.use(express.static("public"));
app.use("/api", readingRoutes);

async function fetchAndStore() {
    try {
        const data = await fetchWeather();
        const reading = new Reading(data);
        await reading.save();

        console.log("Weather reading saved");
    } catch (err) {
        console.log("Error:", err.message);
    }
}


mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected");

        
        fetchAndStore();
        setInterval(fetchAndStore, 60 * 60 * 1000);

        
        const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
    })
    .catch(err => console.log(err));
