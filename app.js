// app.js
const express = require('express'); 
const cors = require('cors');

const authRoutes = require('./src/routes/authRoutes');
const pickupRoutes = require('./src/routes/pickupRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/pickups', pickupRoutes);

module.exports = app;