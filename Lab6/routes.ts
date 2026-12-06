import mongoose from "mongoose";
import * as dao from "./dao";

const paths = (p: string) => [`/lab6${p}`, `/api/lab6${p}`];

export default function Lab6(app) {
  app.get(paths("/status"), (req, res) => {
    const connection = mongoose.connection;
    const configured = !!process.env.DATABASE_CONNECTION_STRING;
    res.json({
      mongo: connection.readyState === 1,
      database: connection.name || "not connected",
      note: configured
        ? "DATABASE_CONNECTION_STRING is set."
        : "DATABASE_CONNECTION_STRING is not set.",
    });
  });
  app.get(paths("/todos"), async (req, res) => {
    const { completed } = req.query;
    if (completed !== undefined) {
      res.json(await dao.findTodosByCompleted(completed === "true"));
      return;
    }
    res.json(await dao.findAllTodos());
  });
  app.get(paths("/todos/:id"), async (req, res) => {
    res.json(await dao.findTodoById(req.params.id));
  });
  app.post(paths("/todos"), async (req, res) => {
    res.json(await dao.createTodo(req.body));
  });
  app.put(paths("/todos/:id"), async (req, res) => {
    await dao.updateTodo(req.params.id, req.body);
    res.json(await dao.findTodoById(req.params.id));
  });
  app.delete(paths("/todos/:id"), async (req, res) => {
    res.send(await dao.deleteTodo(req.params.id));
  });
}