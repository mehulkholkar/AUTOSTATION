require("dotenv").config();
const path = require("path");
const express = require("express");
const cookieParser = require("cookie-parser");

const authRouter = require("./routes/auth.route");
const carRouter = require("./routes/car.route");

const app = express();

app.use(express.json());
app.use(cookieParser());

// Serve static frontend assets
app.use(express.static(path.join(__dirname, "../public")));

// REST API routes
app.use("/api/auth", authRouter);
app.use("/api/cars", carRouter);

// Frontend navigation helpers
app.get("/login", (req, res) => {
    res.sendFile(path.join(__dirname, "../public/login.html"));
});

app.get("/register", (req, res) => {
    res.sendFile(path.join(__dirname, "../public/register.html"));
});

app.get("/car-details", (req, res) => {
    res.sendFile(path.join(__dirname, "../public/car-details.html"));
});

module.exports = app;
