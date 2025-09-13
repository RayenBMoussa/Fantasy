const axios = require("axios");
const { fetchLiveStats } = require("./fetchLiveStats");

jest.mock("axios");

describe("fetchLiveStats", () => {
    const mockData = { stats: "some-stats" };

    beforeEach(() => {
        jest.clearAllMocks();
    });

    it("fetches soccer stats with correct URL and headers", async () => {
        axios.get.mockResolvedValueOnce({ data: mockData });

        const player = { sportType: "soccer", apiId: 123, name: "Messi" };
        const result = await fetchLiveStats(player);

        expect(axios.get).toHaveBeenCalledWith(
            "https://api.football-data.org/v4/persons/123",
            { headers: { "X-Auth-Token": process.env.SOCCER_API_KEY } }
        );
        expect(result).toEqual(mockData);
    });

    it("fetches NBA stats with correct URL and headers", async () => {
        axios.get.mockResolvedValueOnce({ data: mockData });

        const player = { sportType: "nba", apiId: 456, name: "LeBron" };
        const result = await fetchLiveStats(player);

        expect(axios.get).toHaveBeenCalledWith(
            "https://www.balldontlie.io/api/v1/players/456",
            { headers: { "X-auth-Token": process.env.NBA_API_KEY } }
        );
        expect(result).toEqual(mockData);
    });

    it("fetches F1 stats with correct URL and headers", async () => {
        axios.get.mockResolvedValueOnce({ data: mockData });

        const player = { sportType: "f1", apiId: 789, name: "Hamilton" };
        const result = await fetchLiveStats(player);

        expect(axios.get).toHaveBeenCalledWith(
            "https://api-sports.io/f1/drivers/789",
            { headers: { "x-apisports-key": process.env.API_SPORTS_KEY } }
        );
        expect(result).toEqual(mockData);
    });

    it("fetches NFL stats with correct URL", async () => {
        axios.get.mockResolvedValueOnce({ data: mockData });

        const player = { sportType: "nfl", apiId: 321, name: "Brady" };
        const result = await fetchLiveStats(player);

        expect(axios.get).toHaveBeenCalledWith(
            "https://site.api.espn.com/apis/site/v2/sports/football/nfl/players/321"
        );
        expect(result).toEqual(mockData);
    });

    it("returns empty object for unknown sportType", async () => {
        const player = { sportType: "cricket", apiId: 111, name: "Dhoni" };
        const result = await fetchLiveStats(player);

        expect(result).toEqual({});
        expect(axios.get).not.toHaveBeenCalled();
    });

    it("handles errors gracefully and returns {}", async () => {
        axios.get.mockRejectedValueOnce(new Error("Network error"));

        const player = { sportType: "soccer", apiId: 999, name: "ErrorGuy" };
        const result = await fetchLiveStats(player);

        expect(console.error).toBeCalled; 
        expect(result).toEqual({});
    });
});
