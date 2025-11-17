// controllers/dashboardController.js
const Match = require('../models/Match');
const Series = require('../models/Series');
const Team = require('../models/Team');
const Player = require('../models/Player');

// 1. Homepage – recent events (abstract)
exports.getHome = async (req, res) => {
  try {
    const recentMatches = await Match.find()
      .sort({ date: -1 })
      .limit(5)
      .lean();

    res.render('home', {
      title: 'Cricket Dashboard - Home',
      recentMatches
    });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error on homepage');
  }
};

// 2. Scoreboard – detailed info of recent (final) match
exports.getScoreboard = async (req, res) => {
  try {
    const match = await Match.findOne()
      .sort({ date: -1 })
      .lean();

    if (!match) {
      return res.status(404).send('No matches found. Please wait for data synchronization.');
    }

    res.render('scoreboard', {
      title: 'Scoreboard',
      match: match,
      scorecard: null
    });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error on scoreboard');
  }
};

// 3. Series Info – recently planned series
exports.getSeriesInfo = async (req, res) => {
  try {
    const seriesList = await Series.find()
      .sort({ startDate: 1 })
      .lean();

    res.render('series', {
      title: 'Series Info',
      seriesList
    });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error on series info');
  }
};

// 4. Teams – ICC Men's T20 World Cup 2024 final teams
exports.getTeams = async (req, res) => {
  try {
    const teams = await Team.find({ name: { $in: ['India', 'South Africa'] } })
      .populate('players')
      .lean();

    res.render('teams', {
      title: 'Teams - T20 World Cup 2024 Final',
      teams
    });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error on teams');
  }
};

// 5. Player detail page
exports.getPlayerDetail = async (req, res) => {
  try {
    const playerId = req.params.id;
    const player = await Player.findById(playerId).populate('team').lean();

    if (!player) {
      return res.status(404).send('Player not found');
    }

    res.render('playerDetail', {
      title: player.name,
      player
    });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error on player detail');
  }
};

// 6. Search form (GET)
exports.getSearchPage = (req, res) => {
  res.render('search', {
    title: 'Search Player',
    query: '',
    errors: [],
    results: []
  });
};

// 6. Search Player (POST) with validation
exports.postSearchPlayer = async (req, res) => {
  try {
    let { name } = req.body;
    const errors = [];

    if (!name || typeof name !== 'string') {
      errors.push('Name is required.');
    } else {
      name = name.trim();
      if (name.length < 2) {
        errors.push('Name must be at least 2 characters.');
      }
      // only letters, spaces and basic punctuation
      const regex = /^[a-zA-Z\s.'-]+$/;
      if (!regex.test(name)) {
        errors.push('Name can only contain letters, spaces, apostrophes, dots and dashes.');
      }
    }

    if (errors.length > 0) {
      return res.status(400).render('search', {
        title: 'Search Player',
        query: name || '',
        errors,
        results: []
      });
    }

    // Search in MongoDB
    const results = await Player.find({
      name: { $regex: name, $options: 'i' }
    }).populate('team').lean();

    res.render('search', {
      title: 'Search Player',
      query: name,
      errors: [],
      results
    });
  } catch (err) {
    console.error(err);
    res.status(500).render('search', {
      title: 'Search Player',
      query: '',
      errors: ['Unexpected server error. Try again later.'],
      results: []
    });
  }
};
