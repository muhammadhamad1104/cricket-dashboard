// models/Series.js
const mongoose = require('mongoose');

const seriesSchema = new mongoose.Schema({
  apiId: { type: String, unique: true },            // API series ID
  name: { type: String, required: true },
  startDate: { type: Date },
  endDate: { type: Date },
  odi: { type: Number, default: 0 },
  t20: { type: Number, default: 0 },
  test: { type: Number, default: 0 },
  matches: { type: Number, default: 0 },
  
  // Legacy fields for backward compatibility
  hostCountry: { type: String },
  format: { type: String, default: 'T20I' },
  status: { type: String, default: 'Upcoming' }
}, { timestamps: true });

module.exports = mongoose.model('Series', seriesSchema);
