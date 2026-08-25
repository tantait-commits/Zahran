import cors from "cors";
import express, { type Express } from "express";
import { NotFoundError, TodoStore, ValidationError } from "./todos.js";

export function createApp(store: TodoStore = new TodoStore(["Welcome to Zahran 👋", "Try adding a task"])): Express {
  const app = express();
  app.use(cors());
  app.use(express.json());

  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", service: "zahran-server", time: new Date().toISOString() });
  });

  app.get("/api/todos", (_req, res) => {
    res.json(store.list());
  });

  app.post("/api/todos", (req, res) => {
    try {
      const todo = store.create(String(req.body?.title ?? ""));
      res.status(201).json(todo);
    } catch (err) {
      handleError(res, err);
    }
  });

  app.patch("/api/todos/:id", (req, res) => {
    try {
      const todo = store.update(req.params.id, {
        title: req.body?.title,
        done: req.body?.done,
      });
      res.json(todo);
    } catch (err) {
      handleError(res, err);
    }
  });

  app.delete("/api/todos/:id", (req, res) => {
    try {
      store.remove(req.params.id);
      res.status(204).end();
    } catch (err) {
      handleError(res, err);
    }
  });

  return app;
}

function handleError(res: express.Response, err: unknown): void {
  if (err instanceof ValidationError) {
    res.status(400).json({ error: err.message });
    return;
  }
  if (err instanceof NotFoundError) {
    res.status(404).json({ error: err.message });
    return;
  }
  res.status(500).json({ error: "internal server error" });
}
