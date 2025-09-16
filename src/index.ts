import express from "express";
import { initDB } from "./db";
import userRoutes from "./routes/userRoutes";
import infoRoutes from "./routes/infoRoutes";

const app = express();
app.use(express.json());

(async () => {
  const db = await initDB();

  // Criar tabela
  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL
    );
    CREATE TABLE IF NOT EXISTS info (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      description TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS user_info (
      user_id INTEGER,
      info_id INTEGER,
      PRIMARY KEY (user_id, info_id),
      FOREIGN KEY (user_id) REFERENCES users(id),
      FOREIGN KEY (info_id) REFERENCES info(id)
    );
  `);

  // Rotas
  app.use("/users", userRoutes(db));
  app.use("/info", infoRoutes(db));

  app.listen(3000, () => {
    console.log("🚀 API rodando em http://localhost:3000");
  });
})();
