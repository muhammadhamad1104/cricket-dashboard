// services/dataSync.js
// This service fetches data from API and inserts into MongoDB collections
const cricketApi = require('./cricketApi');
const Match = require('../models/Match');
const Series = require('../models/Series');
const Team = require('../models/Team');
const Player = require('../models/Player');

// Sync matches from API to MongoDB
exports.syncMatches = async () => {
  try {
    console.log('Syncing matches from API to MongoDB...');
    const apiMatches = await cricketApi.getCurrentMatches();
    
    if (!apiMatches || apiMatches.length === 0) {
      console.log('No matches found from API');
      return;
    }

    for (const apiMatch of apiMatches) {
      try {
        // Check if match already exists
        const existingMatch = await Match.findOne({ apiId: apiMatch.id });
        
        if (!existingMatch) {
          // Create new match document
          const matchData = {
            apiId: apiMatch.id,
            name: apiMatch.name || apiMatch.seriesName || 'Cricket Match',
            matchType: apiMatch.matchType || 'T20',
            status: apiMatch.status || 'Scheduled',
            venue: apiMatch.venue || 'TBD',
            date: apiMatch.date || apiMatch.dateTimeGMT || new Date(),
            teamAName: apiMatch.teams ? apiMatch.teams[0] : (apiMatch.teamInfo && apiMatch.teamInfo[0] ? apiMatch.teamInfo[0].name : 'Team A'),
            teamBName: apiMatch.teams ? apiMatch.teams[1] : (apiMatch.teamInfo && apiMatch.teamInfo[1] ? apiMatch.teamInfo[1].name : 'Team B'),
            score: apiMatch.score || [],
            seriesName: apiMatch.name || apiMatch.seriesName || 'Cricket Series'
          };
          
          await Match.create(matchData);
          console.log(`Match synced: ${matchData.name}`);
        }
      } catch (error) {
        console.error(`Error syncing match ${apiMatch.id}:`, error.message);
      }
    }
    
    console.log('Matches sync completed');
  } catch (error) {
    console.error('Error in syncMatches:', error.message);
  }
};

// Sync series from API to MongoDB
exports.syncSeries = async () => {
  try {
    console.log('Syncing series from API to MongoDB...');
    const apiSeries = await cricketApi.getSeries();
    
    if (!apiSeries || apiSeries.length === 0) {
      console.log('No series found from API');
      return;
    }

    for (const seriesItem of apiSeries) {
      try {
        const existingSeries = await Series.findOne({ apiId: seriesItem.id });
        
        if (!existingSeries) {
          const seriesData = {
            apiId: seriesItem.id,
            name: seriesItem.name,
            startDate: seriesItem.startDate || seriesItem.dateStart || new Date(),
            endDate: seriesItem.endDate || seriesItem.dateEnd || null,
            odi: seriesItem.odi || 0,
            t20: seriesItem.t20 || 0,
            test: seriesItem.test || 0,
            matches: seriesItem.matches || 0
          };
          
          await Series.create(seriesData);
          console.log(`Series synced: ${seriesData.name}`);
        }
      } catch (error) {
        console.error(`Error syncing series ${seriesItem.id}:`, error.message);
      }
    }
    
    console.log('Series sync completed');
  } catch (error) {
    console.error('Error in syncSeries:', error.message);
  }
};

// Sync World Cup final teams and players to MongoDB
exports.syncTeamsAndPlayers = async () => {
  try {
    console.log('Syncing World Cup final teams and players to MongoDB...');
    const teamsData = await cricketApi.getWorldCupFinalTeams();
    
    if (!teamsData) {
      console.log('No teams data found');
      return;
    }

    // Sync India team
    const indiaTeam = await Team.findOneAndUpdate(
      { name: 'India' },
      {
        name: 'India',
        shortName: 'IND',
        format: 'T20'
      },
      { upsert: true, new: true }
    );

    // Sync India players
    for (const playerData of teamsData.india.players) {
      await Player.findOneAndUpdate(
        { name: playerData.name },
        {
          name: playerData.name,
          role: playerData.role,
          country: 'India',
          team: indiaTeam._id
        },
        { upsert: true }
      );
    }

    // Sync South Africa team
    const saTeam = await Team.findOneAndUpdate(
      { name: 'South Africa' },
      {
        name: 'South Africa',
        shortName: 'SA',
        format: 'T20'
      },
      { upsert: true, new: true }
    );

    // Sync South Africa players
    for (const playerData of teamsData.southAfrica.players) {
      await Player.findOneAndUpdate(
        { name: playerData.name },
        {
          name: playerData.name,
          role: playerData.role,
          country: 'South Africa',
          team: saTeam._id
        },
        { upsert: true }
      );
    }

    console.log('Teams and players sync completed');
  } catch (error) {
    console.error('Error in syncTeamsAndPlayers:', error.message);
  }
};

// Sync all data
exports.syncAllData = async () => {
  console.log('Starting full data synchronization from API to MongoDB...');
  await this.syncMatches();
  await this.syncSeries();
  await this.syncTeamsAndPlayers();
  console.log('Full data synchronization completed!');
};
