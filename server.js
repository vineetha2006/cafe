const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());
app.use(express.static("public"));

// Store bookings (temporary, for demo)
let bookings = [];

// API to handle booking
app.post("/book", (req, res) => {
    const { name, date, time } = req.body;

    if (!name || !date || !time) {
        return res.status(400).json({ message: "All fields required" });
    }

    const booking = { name, date, time };
    bookings.push(booking);

    console.log("New Booking:", booking);

    res.json({ message: "Booking successful!" });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});