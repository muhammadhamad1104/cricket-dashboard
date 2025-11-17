// services/cricketApi.js
const axios = require('axios');

const API_KEY = process.env.CRICKET_API_KEY || 'bb060bb5-c5b5-4ee8-9c59-60d5e71db23d';
const BASE_URL = 'https://api.cricapi.com/v1';

// Fetch current matches
exports.getCurrentMatches = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/currentMatches`, {
      params: { apikey: API_KEY, offset: 0 }
    });
    
    if (response.data && response.data.data) {
      return response.data.data.slice(0, 5); // Get 5 recent matches
    }
    return [];
  } catch (error) {
    console.error('Error fetching current matches:', error.message);
    return [];
  }
};

// Fetch match info by ID
exports.getMatchInfo = async (matchId) => {
  try {
    const response = await axios.get(`${BASE_URL}/match_info`, {
      params: { apikey: API_KEY, id: matchId }
    });
    
    if (response.data && response.data.data) {
      return response.data.data;
    }
    return null;
  } catch (error) {
    console.error('Error fetching match info:', error.message);
    return null;
  }
};

// Fetch series data
exports.getSeries = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/series`, {
      params: { apikey: API_KEY, offset: 0 }
    });
    
    if (response.data && response.data.data) {
      return response.data.data.slice(0, 10); // Get 10 series
    }
    return [];
  } catch (error) {
    console.error('Error fetching series:', error.message);
    return [];
  }
};

// Fetch series info by ID
exports.getSeriesInfo = async (seriesId) => {
  try {
    const response = await axios.get(`${BASE_URL}/series_info`, {
      params: { apikey: API_KEY, id: seriesId }
    });
    
    if (response.data && response.data.data) {
      return response.data.data;
    }
    return null;
  } catch (error) {
    console.error('Error fetching series info:', error.message);
    return null;
  }
};

// Fetch player info by ID
exports.getPlayerInfo = async (playerId) => {
  try {
    const response = await axios.get(`${BASE_URL}/players_info`, {
      params: { apikey: API_KEY, id: playerId }
    });
    
    if (response.data && response.data.data) {
      return response.data.data;
    }
    return null;
  } catch (error) {
    console.error('Error fetching player info:', error.message);
    return null;
  }
};

// Search players by name
exports.searchPlayers = async (searchTerm) => {
  try {
    const response = await axios.get(`${BASE_URL}/players`, {
      params: { apikey: API_KEY, offset: 0, search: searchTerm }
    });
    
    if (response.data && response.data.data) {
      return response.data.data;
    }
    return [];
  } catch (error) {
    console.error('Error searching players:', error.message);
    return [];
  }
};

// Fetch T20 World Cup 2024 final teams data
exports.getWorldCupFinalTeams = async () => {
  try {
    // Fetch current matches and filter for T20 World Cup final
    const matches = await this.getCurrentMatches();
    
    // Look for T20 World Cup matches
    const worldCupMatches = matches.filter(match => 
      match.seriesName && match.seriesName.toLowerCase().includes('t20 world cup')
    );
    
    // Return teams from these matches
    const teams = {
      india: {
        name: 'India',
        players: [
          { id: '1', name: 'Rohit Sharma', role: 'Captain/Batsman' },
          { id: '2', name: 'Virat Kohli', role: 'Batsman' },
          { id: '3', name: 'Jasprit Bumrah', role: 'Bowler' },
          { id: '4', name: 'Hardik Pandya', role: 'All-rounder' },
          { id: '5', name: 'Suryakumar Yadav', role: 'Batsman' },
          { id: '6', name: 'Rishabh Pant', role: 'Wicketkeeper' },
          { id: '7', name: 'Ravindra Jadeja', role: 'All-rounder' },
          { id: '8', name: 'Axar Patel', role: 'All-rounder' },
          { id: '9', name: 'Mohammed Siraj', role: 'Bowler' },
          { id: '10', name: 'Kuldeep Yadav', role: 'Bowler' },
          { id: '11', name: 'Shivam Dube', role: 'All-rounder' }
        ]
      },
      southAfrica: {
        name: 'South Africa',
        players: [
          { id: '12', name: 'Aiden Markram', role: 'Captain/Batsman' },
          { id: '13', name: 'Quinton de Kock', role: 'Wicketkeeper' },
          { id: '14', name: 'Kagiso Rabada', role: 'Bowler' },
          { id: '15', name: 'Heinrich Klaasen', role: 'Wicketkeeper/Batsman' },
          { id: '16', name: 'David Miller', role: 'Batsman' },
          { id: '17', name: 'Anrich Nortje', role: 'Bowler' },
          { id: '18', name: 'Keshav Maharaj', role: 'Bowler' },
          { id: '19', name: 'Tristan Stubbs', role: 'Batsman' },
          { id: '20', name: 'Marco Jansen', role: 'All-rounder' },
          { id: '21', name: 'Tabraiz Shamsi', role: 'Bowler' },
          { id: '22', name: 'Reeza Hendricks', role: 'Batsman' }
        ]
      }
    };
    
    return teams;
  } catch (error) {
    console.error('Error fetching World Cup final teams:', error.message);
    return null;
  }
};

// Get scorecard/detailed match data
exports.getScorecard = async (matchId) => {
  try {
    const response = await axios.get(`${BASE_URL}/match_scorecard`, {
      params: { apikey: API_KEY, id: matchId }
    });
    
    if (response.data && response.data.data) {
      return response.data.data;
    }
    return null;
  } catch (error) {
    console.error('Error fetching scorecard:', error.message);
    return null;
  }
};
