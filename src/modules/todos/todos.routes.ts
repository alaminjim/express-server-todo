import express from "express";
import { todosControllers } from "./todos.controller";

const router = express.Router();

router.post("/", todosControllers.createTodos);

router.get("/", todosControllers.getTodos);

router.get("/:id", todosControllers.getSingleTodos);

router.put("/:id", todosControllers.updateTodos);

router.delete("/:id", todosControllers.deleteTodos);

export const todosRouter = router;
