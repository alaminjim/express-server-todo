import express, { Request, Response } from "express";
import config from "./config";
import initDB from "./config/db";
import logger from "./middleware/logger";
import { userRouter } from "./modules/users/user.routes";
import { todosRouter } from "./modules/todos/todos.routes";
import { authRouter } from "./modules/auth/auth.routes";

const app = express();
const port = config.port;

app.use(express.json());

initDB();

app.get("/", (req: Request, res: Response) => {
  res.send("Hello from next level developer");
});

//! auth section
app.use("/auth", authRouter);

//! user section
app.use("/users", logger, userRouter);

//! todos section
app.use("/todos", logger, todosRouter);

app.listen(port, () => {
  console.log(`server is running port on---> ${port}`);
});
