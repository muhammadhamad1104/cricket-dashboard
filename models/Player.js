// models/Player.js
const mongoose = require('mongoose');

const playerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  country: { type: String, required: true },
  role: { type: String, required: true },           // e.g. "allrounder", "bowler"
  battingStyle: { type: String },
  bowlingStyle: { type: String },
  team: { type: mongoose.Schema.Types.ObjectId, ref: 'Team' },
  age: { type: Number },
  t20Matches: { type: Number },
  t20Runs: { type: Number },
  t20Wickets: { type: Number }
});

module.exports = mongoose.model('Player', playerSchema);
