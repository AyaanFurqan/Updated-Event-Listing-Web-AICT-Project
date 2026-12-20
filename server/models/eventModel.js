
import mongoose from "mongoose";

// Create Event Schema
const eventSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true
    },

    category: {
        type: String,
        required: true
    },

    date: {
        type: Date,
        required: true
    },

    location: {
        type: String,
        required: true
    },

    image: {
        type: String,
        default: ""
    },

    description: {
        type: String,
        required: true
    }

});

// Create Event Model
const Event = mongoose.model("Event", eventSchema);

export default Event;
