import { Request, Response } from "express";
import { userService } from "./user.service";

const createUser = async (req: Request, res: Response) => {
  try {
    const result = await userService.createUser(req.body);

    res
      .status(201)
      .json({ message: "Data inserted successfully", data: result.rows[0] });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

const getUser = async (req: Request, res: Response) => {
  try {
    const result = await userService.getUser();
    res.status(201).json({ data: result.rows });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

const getSingleUser = async (req: Request, res: Response) => {
  const id = req.params.id;

  try {
    const result = await userService.getSingleUser(id as string);

    if (result.rows.length === 0) {
      res.status(404).json({ success: false, message: "Not Found" });
    }
    return res.status(200).json({ success: true, data: result.rows[0] });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

const putUser = async (req: Request, res: Response) => {
  try {
    const { name, email, age } = req.body;
    const userId = req.params.id;

    const result = await userService.putUser(
      name,
      email,
      age,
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

const deleteUser = async (req: Request, res: Response) => {
  const id = req.params.id;

  try {
    const result = await userService.deleteUser(id as string);

    if (result.rowCount === 0) {
      res.status(404).json({ success: false, message: "Not Found" });
    }
    return res.status(200).json({ success: true, data: null });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const userController = {
  createUser,
  getUser,
  getSingleUser,
  putUser,
  deleteUser,
};
