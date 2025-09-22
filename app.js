const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const { setRoutes } = require('./routes/index');
const dbConfig = require('../config/db');

// Initialize the Express application
const app = express();

// Middleware setup
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Connect to MongoDB
mongoose.connect(dbConfig.connectionString, dbConfig.options)
    .then(() => {
        console.log('MongoDB connected successfully');
    })
    .catch(err => {
        console.error('MongoDB connection error:', err);
    });

// Set up routes
setRoutes(app);

// Export the app for use in other modules
module.exports = app;