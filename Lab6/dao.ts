import model from "./model";
import { v4 as uuidv4 } from "uuid";

export const findAllTodos = () => model.find();
export const findTodosByCompleted = (completed: boolean) =>
  model.find({ completed });
export const findTodoById = (id: string) => model.findById(id);
export const createTodo = (todo) => model.create({ ...todo, _id: uuidv4() });
export const updateTodo = (id: string, updates) =>
  model.updateOne({ _id: id }, { $set: updates });
export const deleteTodo = (id: string) => model.deleteOne({ _id: id });