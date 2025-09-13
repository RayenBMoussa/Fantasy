const express = require('express');
const cors = require('cors');
const cookieParser = require("cookie-parser");
const mongoose = require('mongoose');
const authRoute = require("./routes/authRoute");
const userRoute = require("./routes/userRoute");
const {playerRoute} = require("./routes/playerRoute");
const teamRoute = require("./routes/teamRoute");
require('dotenv').config();

const app = express();

app.use(cors());
app.use(cookieParser());
app.use(express.json());
app.use("/api/fantasy",authRoute);
app.use('/api/users', userRoute);
app.use('/api/players', playerRoute);
app.use('/api/team', teamRoute);
app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello from Express backend!' });
});

module.exports = app;
