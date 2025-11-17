// models/Match.js
const mongoose = require('mongoose');

const matchSchema = new mongoose.Schema({
  apiId: { type: String, unique: true },            // API match ID
  name: { type: String },                           // Match/Series name
  seriesName: { type: String },
  matchType: { type: String },                      // T20, ODI, Test
  status: { type: String },                         // Scheduled, Live, Completed
  venue: { type: String },
  date: { type: Date },
  teamAName: { type: String },
  teamBName: { type: String },
  score: { type: Array, default: [] },              // Array of score objects
  
  // Legacy fields for backward compatibility
  series: { type: mongoose.Schema.Types.ObjectId, ref: 'Series' },
  teamA: { type: mongoose.Schema.Types.ObjectId, ref: 'Team' },
  teamB: { type: mongoose.Schema.Types.ObjectId, ref: 'Team' },
  city: { type: String },
  oversPerSide: { type: Number, default: 20 },
  result: { type: String },
  toss: { type: String },
  scoreTeamA: { type: String },
  scoreTeamB: { type: String },
  manOfTheMatch: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Match', matchSchema);
