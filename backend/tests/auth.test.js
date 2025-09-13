const request = require("supertest");
const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");
const app = require("../app");

let mongoServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await mongoose.connect(uri);
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

describe("Auth Endpoints", () => {
  let testUser = {
    username: "testuser",
    email: "test@test.com",
    password: "StrongPass123!",
    role: "player"
  };

  it("should register a new user", async () => {
    const res = await request(app)
      .post("/api/fantasy/register")
      .send(testUser);

    expect(res.statusCode).toEqual(200);
    expect(res.body.user).toHaveProperty("email", testUser.email);
    expect(res.body.user).toHaveProperty("username", testUser.username);
  });

  it("should login a user and return access token", async () => {
    const res = await request(app)
      .post("/api/fantasy/login")
      .send({ email: testUser.email, password: testUser.password });

    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty("accessToken");
    expect(res.body.user).toHaveProperty("role", testUser.role);
  });

  it("should reject login with wrong password", async () => {
    const res = await request(app)
      .post("/api/fantasy/login")
      .send({ email: testUser.email, password: "wrongpass" });

    expect(res.statusCode).toEqual(400);
    expect(res.body).toHaveProperty("error", "Invalid credentials");
  });

  
});
