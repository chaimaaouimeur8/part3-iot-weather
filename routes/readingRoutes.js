
const express = require("express");
const Reading = require("../models/Reading");
const fetchWeather = require("../utils/fetchWeather");

const router = express.Router();


router.post("/readings/fetch-now", async (req, res) => {
    try {
        const data = await fetchWeather();
        const reading = new Reading(data);
        await reading.save();
        res.send(reading);
    } catch (err) {
        res.status(500).send(err.message);
    }
});

router.get("/readings/current", async (req, res) => {
    try {
        const reading = await Reading.findOne().sort({ timestamp: -1 });
        res.send(reading);
    } catch (err) {
        res.status(500).send(err.message);
    }
});


router.get("/readings/last24", async (req, res) => {
    try {
        const date = new Date();
        date.setHours(date.getHours() - 24);

        const readings = await Reading.find({
            timestamp: { $gte: date }
        }).sort({ timestamp: -1 });

        res.send(readings);
    } catch (err) {
        res.status(500).send(err.message);
    }
});


router.get("/readings", async (req, res) => {
    try {
        const readings = await Reading.find().sort({ timestamp: -1 });
        res.send(readings);
    } catch (err) {
        res.status(500).send(err.message);
    }
});


router.delete("/readings/:id", async (req, res) => {
    try {
        const reading = await Reading.findByIdAndDelete(req.params.id);

        if (!reading) {
            return res.status(404).send("Reading not found");
        }

        res.send("Reading deleted");
    } catch (err) {
        res.status(500).send(err.message);
    }
});

module.exports = router;
