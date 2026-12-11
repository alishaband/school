import request from "supertest";
import { describe, expect, it } from "vitest";
import { app } from "./app.js";

describe("API health", () => {
  it("reports healthy status", async () => {
    const response = await request(app).get("/api/health");
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: "ok", service: "schoolscout-api" });
  });

  it("returns a clear 404", async () => {
    const response = await request(app).get("/api/not-a-route");
    expect(response.status).toBe(404);
    expect(response.body.error).toContain("not found");
  });
});
