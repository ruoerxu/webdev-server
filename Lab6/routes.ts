import mongoose from "mongoose";
import * as dao from "./dao";

export default function Lab6(app) {
  app.get("/api/lab6/status", (req, res) => {
    const connection = mongoose.connection;
    res.json({
      mongo: connection.readyState === 1,
      database: connection.name || "not connected",
    });
  });
  app.get("/api/lab6/todos", async (req, res) => {
    const { completed } = req.query;
    if (completed !== undefined) {
      res.json(await dao.findTodosByCompleted(completed === "true"));
      return;
    }
    res.json(await dao.findAllTodos());
  });
  app.get("/api/lab6/todos/:id", async (req, res) => {
    res.json(await dao.findTodoById(req.params.id));
  });
  app.post("/api/lab6/todos", async (req, res) => {
    res.json(await dao.createTodo(req.body));
  });
  app.put("/api/lab6/todos/:id", async (req, res) => {
    await dao.updateTodo(req.params.id, req.body);
    res.json(await dao.findTodoById(req.params.id));
  });
  app.delete("/api/lab6/todos/:id", async (req, res) => {
    res.send(await dao.deleteTodo(req.params.id));
  });
}