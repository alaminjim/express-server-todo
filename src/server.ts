import express, { Request, Response } from "express";
import { Pool } from "pg";
import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.join(process.cwd(), ".env") });

const app = express();
const port = 5000;

app.use(express.json());
// app.use(express.urlencoded());

const pool = new Pool({
  connectionString: `${process.env.CONNECTING_STR}`,
});

const initDB = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users(
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(50) UNIQUE NOT NULL,
    age INT,
    phone VARCHAR(15),
    address TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
    )
    `);

  await pool.query(`
      CREATE TABLE IF NOT EXISTS todos(
      id SERIAL PRIMARY KEY,
      user_id INT REFERENCES users(id) ON DELETE CASCADE,
      title VARCHAR(200) NOT NULL,
      description TEXT,
      due_time DATE,
      created_at TIMESTAMP DEFAULT NOW(),
      updated_at TIMESTAMP DEFAULT NOW()
      )
      `);
};

initDB();

app.get("/", (req: Request, res: Response) => {
  res.send("Hello from next level developer");
});

app.post("/users", async (req: Request, res: Response) => {
  try {
    const { name, email, age } = req.body;

    const result = await pool.query(
      `
    INSERT INTO users(name,email,age) VALUES($1,$2,$3) RETURNING *
    `,
      [name, email, age]
    );

    res
      .status(201)
      .json({ message: "Data inserted successfully", data: result.rows[0] });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

app.get("/users", async (req: Request, res: Response) => {
  try {
    const result = await pool.query(`SELECT * FROM users`);
    res.status(201).json({ data: result.rows });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

app.get("/users/:id", async (req: Request, res: Response) => {
  try {
    const result = await pool.query(`SELECT * FROM users WHERE id = $1`, [
      req.params.id,
    ]);

    if (result.rows.length === 0) {
      res.status(404).json({ success: false, message: "Not Found" });
    }
    return res.status(200).json({ success: true, data: result.rows[0] });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

app.put("/users/:id", async (req: Request, res: Response) => {
  try {
    const { name, email, age } = req.body;
    const userId = req.params.id;
    const result = await pool.query(
      `UPDATE users SET name=$1, email=$2, age=$3 WHERE id=$4 RETURNING *`,
      [name, email, age, userId]
    );
    if (result.rows.length === 0) {
      res.status(404).json({ success: false, message: "Not Found" });
    }
    return res.status(200).json({ success: true, data: result.rows[0] });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

app.delete("/users/:id", async (req: Request, res: Response) => {
  try {
    const result = await pool.query(`DELETE FROM users WHERE id = $1`, [
      req.params.id,
    ]);

    if (result.rowCount === 0) {
      res.status(404).json({ success: false, message: "Not Found" });
    }
    return res.status(200).json({ success: true, data: null });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

//! todos section

app.post("/todos", async (req: Request, res: Response) => {
  try {
    const { user_id, title } = req.body;
    const result = await pool.query(
      `INSERT INTO todos(user_id, title) VALUES ($1,$2) RETURNING *`,
      [user_id, title]
    );
    res
      .status(201)
      .json({ message: "todos inserted successfully", data: result.rows[0] });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

app.get("/todos", async (req: Request, res: Response) => {
  try {
    const result = await pool.query(`SELECT * FROM todos`);
    res.status(201).json({ data: result.rows });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

app.get("/todos/:id", async (req: Request, res: Response) => {
  try {
    const result = await pool.query(`SELECT * FROM todos WHERE id = $1`, [
      req.params.id,
    ]);

    if (result.rows.length === 0) {
      res.status(404).json({ success: false, message: "Not Found" });
    }
    return res.status(200).json({ success: true, data: result.rows[0] });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

app.put("/todos/:id", async (req: Request, res: Response) => {
  try {
    const { user_id, title } = req.body;
    const userId = req.params.id;
    const result = await pool.query(
      `UPDATE todos SET user_id=$1, title=$2 WHERE id=$3 RETURNING *`,
      [user_id, title, userId]
    );
    if (result.rows.length === 0) {
      res.status(404).json({ success: false, message: "Not Found" });
    }
    return res.status(200).json({ success: true, data: result.rows[0] });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

app.delete("/todos/:id", async (req: Request, res: Response) => {
  try {
    const result = await pool.query(`DELETE FROM todos WHERE id = $1`, [
      req.params.id,
    ]);

    if (result.rowCount === 0) {
      res.status(404).json({ success: false, message: "Not Found" });
    }
    return res.status(200).json({ success: true, data: null });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

app.listen(port, () => {
  console.log(`server is running port on---> ${port}`);
});
