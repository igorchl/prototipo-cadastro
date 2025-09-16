import { Router } from "express";
import { Database } from "sqlite";

export default function infoRoutes(db: Database) {
  const router = Router();

  // Criar informação
  router.post("/", async (req, res) => {
    const { description } = req.body;
    const result = await db.run(
      "INSERT INTO info (description) VALUES (?)",
      [description]
    );
    res.json({ id: result.lastID, description });
  });

  // Relacionar usuário com informação
  router.post("/assign", async (req, res) => {
    const { user_id, info_id } = req.body;
    try {
      await db.run(
        "INSERT INTO user_info (user_id, info_id) VALUES (?, ?)",
        [user_id, info_id]
      );
      res.json({ message: "Informação vinculada ao usuário com sucesso" });
    } catch (err) {
      res.status(400).json({ error: "Usuário ou informação inválida" });
    }
  });

  return router;
}
