const axios = require("axios");

const fetchLiveStats = async (player) => {
    try {
        let data;

        switch (player.sportType) {
            case "soccer":
                data = await axios.get(
                    `https://api.football-data.org/v4/competitions`,
                    { headers: { "X-Auth-Token": process.env.SOCCER_API_KEY } }
                );
                break;

            case "nba":
                data = await axios.get(
                    `https://www.balldontlie.io/api/v1/players/${player.apiId}`,
                    { headers: { "X-auth-Token": process.env.NBA_API_KEY } }
                );
                break;

            case "f1":
                data = await axios.get(
                    `https://api-sports.io/f1/drivers/${player.apiId}`,
                    {
                        headers: { "x-apisports-key": process.env.API_SPORTS_KEY }
                    }
                );
                break;

            case "nfl":
                data = await axios.get(
                    `https://site.api.espn.com/apis/site/v2/sports/football/nfl/players/${player.apiId}`
                );
                break;

            default:
                return {};
        }

        return data.data;
    } catch (err) {
        console.error(`Error fetching stats for ${player.name}:`, err.message);
        return {};
    }
};

module.exports = {fetchLiveStats}