import { Request, Response } from "express";
import { todosService } from "./todos.service";

const createTodos = async (req: Request, res: Response) => {
  try {
    const result = await todosService.createTodos(req.body);

    res
      .status(201)
      .json({ message: "todos inserted successfully", data: result.rows[0] });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

const getTodos = async (req: Request, res: Response) => {
  try {
    const result = await todosService.getTodos();
    res.status(201).json({ data: result.rows });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

const getSingleTodos = async (req: Request, res: Response) => {
  const id = req.params.id;
  try {
    const result = await todosService.getSingleTodos(id as string);
    if (result.rows.length === 0) {
      res.status(404).json({ success: false, message: "Not Found" });
    }
    return res.status(200).json({ success: true, data: result.rows[0] });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

const updateTodos = async (req: Request, res: Response) => {
  try {
    const { user_id, title } = req.body;
    const userId = req.params.id;

    const result = await todosService.updateTodos(
      user_id,
      title,
      userId as string
    );

    if (result.rows.length === 0) {
      res.status(404).json({ success: false, message: "Not Found" });
    }
    return res.status(200).json({ success: true, data: result.rows[0] });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

const deleteTodos = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const result = await todosService.deleteTodos(id as string);
    if (result.rowCount === 0) {
      res.status(404).json({ success: false, message: "Not Found" });
    }
    return res.status(200).json({ success: true, data: null });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const todosControllers = {
  createTodos,
  getTodos,
  getSingleTodos,
  updateTodos,
  deleteTodos,
};
