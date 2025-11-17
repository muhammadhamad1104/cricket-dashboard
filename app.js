// app.js
require('dotenv').config();
const path = require('path');
const express = require('express');
const connectDB = require('./config/db');
const routes = require('./routes');
const dataSync = require('./services/dataSync');

const app = express();

// Connect to MongoDB (remote or local based on env)
connectDB();

// Sync data from API to MongoDB on startup
setTimeout(() => {
  dataSync.syncAllData().catch(err => console.error('Data sync error:', err));
}, 2000); // Wait 2 seconds for DB connection

// View engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Body parsing for forms
app.use(express.urlencoded({ extended: true }));

// Simple logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Routes
app.use('/', routes);

// 404 handler
app.use((req, res) => {
  res.status(404).send('404 - Page not found');
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Cricket dashboard running on http://localhost:${PORT}`);
});
