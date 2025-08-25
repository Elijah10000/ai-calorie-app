import request from "supertest";
import app from "../src/server";

describe("Authentication Flow", () => {
  let token: string;
  const uniqueEmail = `test_${Date.now()}@example.com`;

  it("should register a new user", async () => {
    const res = await request(app)
      .post("/api/auth/signup")
      .send({ email: uniqueEmail, password: "123456" });

    expect(res.status).toBe(200);
    expect(res.body.user).toHaveProperty("id");
  });

  it("should log in and return a JWT", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({ email: uniqueEmail, password: "123456" });

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty("token");
    token = res.body.token;
  });

  it("should reject login with wrong password", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({ email: uniqueEmail, password: "wrongpass" });

    expect(res.status).toBe(401);
  });

  it("should reject unauthorized calorie requests", async () => {
    const res = await request(app)
      .post("/api/calories")
      .send({ input: "2 eggs on toast" });

    expect(res.status).toBe(401);
  });

  it("should allow calorie estimation with valid JWT", async () => {
    const res = await request(app)
      .post("/api/calories")
      .set("Authorization", `Bearer ${token}`)
      .send({ input: "2 eggs on toast" });

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty("meal");
    expect(res.body.breakdown.length).toBeGreaterThan(0);
  });
});
