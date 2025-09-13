const { fetchLiveStats } = require("../controller/statsController");

describe("fetchLiveStats Integration Test", () => {
//   jest.setTimeout(20000);

   it("fetches competitions from football-data.org free tier", async () => {
    const player = { sportType: "soccer", name: "Cristiano Ronaldo" };
    const data = await fetchLiveStats(player);

    expect(data).toBeDefined();
    expect(Array.isArray(data.competitions)).toBe(true);
    expect(data.competitions.length).toBeGreaterThan(0); // should return some competitions
    expect(data.competitions[0]).toHaveProperty("name");
    expect(data.competitions[0]).toHaveProperty("area");
  });

  it("fetches real NBA stats", async () => {
    const player = { sportType: "nba", apiId: 237, name: "LeBron James" };
    const data = await fetchLiveStats(player);

    expect(data).toBeDefined();
    expect(data).not.toEqual({});
    expect(data.id).toBe(237); // balldontlie returns player object
    expect(data.first_name).toBe("LeBron");
    expect(data.last_name).toBe("James");
  });
});
