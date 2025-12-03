import { pool } from "../../config/db";

const createTodos = async (payload: Record<string, unknown>) => {
  const { user_id, title } = payload;
  const result = await pool.query(
    `INSERT INTO todos(user_id, title) VALUES ($1,$2) RETURNING *`,
    [user_id, title]
  );
  return result;
};

const getTodos = async () => {
  const result = await pool.query(`SELECT * FROM todos`);
  return result;
};

const getSingleTodos = async (id: string) => {
  const result = await pool.query(`SELECT * FROM todos WHERE id = $1`, [id]);
  return result;
};

const updateTodos = async (user_id: string, title: string, userId: string) => {
  const result = await pool.query(
    `UPDATE todos SET user_id=$1, title=$2 WHERE id=$3 RETURNING *`,
    [user_id, title, userId]
  );
  return result;
};

const deleteTodos = async (id: string) => {
  const result = await pool.query(`DELETE FROM todos WHERE id = $1`, [id]);
  return result;
};

export const todosService = {
  createTodos,
  getTodos,
  getSingleTodos,
  updateTodos,
  deleteTodos,
};
