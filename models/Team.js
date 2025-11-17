// models/Team.js
const mongoose = require('mongoose');

const teamSchema = new mongoose.Schema({
  name: { type: String, required: true },           // e.g. "India"
  shortName: { type: String },                      // e.g. "IND"
  countryCode: { type: String },                    // e.g. "IN"
  format: { type: String, default: 'T20I' },
  players: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Player' }]
});

module.exports = mongoose.model('Team', teamSchema);
