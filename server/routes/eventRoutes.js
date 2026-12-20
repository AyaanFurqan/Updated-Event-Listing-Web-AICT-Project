import express from "express";
import Event from "../models/eventModel.js";

const router = express.Router();

// CREATE EVENT
router.post("/addevent", async (req, res) => {

    try {

        const newEvent = await Event.create(req.body);

        res.status(201).json({
            message: "Event created successfully",
            event: newEvent
        });

    } catch (error) {

        res.status(400).json({
            message: error.message
        });

    }

});


// GET ALL EVENTS
router.get("/showevents", async (req, res) => {

    try {

        const events = await Event.find().sort({ date: 1 });

        res.status(200).json(events);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});

export default router;