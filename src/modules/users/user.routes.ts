import express from "express";
import { userController } from "./user.controller";
import auth from "../../middleware/auth";

const router = express.Router();

router.post("/", userController.createUser);

router.get("/", auth("admin"), userController.getUser);

router.get("/:id", userController.getSingleUser);

router.put("/:id", userController.putUser);

router.delete("/:id", userController.deleteUser);

export const userRouter = router;
