import { Router } from "express";
import { Database } from "sqlite";

export default function userRoutes(db: Database) {
  const router = Router();

  // Criar usuário
  router.post("/", async (req, res) => {
    const { name, email } = req.body;
    try {
      const result = await db.run(
        "INSERT INTO users (name, email) VALUES (?, ?)",
        [name, email]
      );
      res.json({ id: result.lastID, name, email });
    } catch (err) {
      res.status(400).json({ error: "Email já existe ou dados inválidos" });
    }
  });

  // Listar usuários com suas informações
  router.get("/", async (_req, res) => {
    const users = await db.all("SELECT * FROM users");

    for (const user of users) {
      const infos = await db.all(
        `
        SELECT i.* FROM info i
        JOIN user_info ui ON ui.info_id = i.id
        WHERE ui.user_id = ?
        `,
        [user.id]
      );
      user.infos = infos;
    }

    res.json(users);
  });

  return router;
}
