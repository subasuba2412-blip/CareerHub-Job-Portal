const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

const PORT = process.env.PORT || 5001;


// =================================
// MIDDLEWARE
// =================================

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));


// =================================
// BASIC ROUTE
// =================================

app.get("/", (req, res) => {

    res.json({
        success: true,
        message: "CareerHub Backend is running successfully!"
    });

});


// =================================
// API HEALTH CHECK
// =================================

app.get("/api/health", (req, res) => {

    res.status(200).json({
        success: true,
        message: "CareerHub API is working!",
        status: "Online"
    });

});


// =================================
// START SERVER
// =================================

app.listen(PORT, "0.0.0.0", () => {

    console.log("--------------------------------");
    console.log("CareerHub Backend Started!");
    console.log(`Server: http://localhost:${PORT}`);
    console.log("--------------------------------");

});