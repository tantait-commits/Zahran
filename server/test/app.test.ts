import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";
import { TodoStore } from "../src/todos.js";

function freshApp() {
  return createApp(new TodoStore());
}

describe("zahran API", () => {
  it("reports health", async () => {
    const res = await request(freshApp()).get("/api/health");
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("ok");
  });

  it("starts with an empty list", async () => {
    const res = await request(freshApp()).get("/api/todos");
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  it("creates a todo", async () => {
    const app = freshApp();
    const res = await request(app).post("/api/todos").send({ title: "Ship it" });
    expect(res.status).toBe(201);
    expect(res.body.title).toBe("Ship it");
    expect(res.body.done).toBe(false);

    const list = await request(app).get("/api/todos");
    expect(list.body).toHaveLength(1);
  });

  it("rejects an empty title", async () => {
    const res = await request(freshApp()).post("/api/todos").send({ title: "  " });
    expect(res.status).toBe(400);
  });

  it("toggles and deletes a todo", async () => {
    const app = freshApp();
    const created = await request(app).post("/api/todos").send({ title: "Toggle me" });
    const id = created.body.id;

    const toggled = await request(app).patch(`/api/todos/${id}`).send({ done: true });
    expect(toggled.body.done).toBe(true);

    const removed = await request(app).delete(`/api/todos/${id}`);
    expect(removed.status).toBe(204);

    const list = await request(app).get("/api/todos");
    expect(list.body).toEqual([]);
  });

  it("returns 404 for unknown todo", async () => {
    const res = await request(freshApp()).patch("/api/todos/does-not-exist").send({ done: true });
    expect(res.status).toBe(404);
  });
});
