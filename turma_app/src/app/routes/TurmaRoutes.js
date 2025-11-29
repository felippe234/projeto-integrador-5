import express from "express";
import TurmaController from "../controller/TurmaController.js";

const router = express.Router();

router.get("/turmas", TurmaController.index);
router.get("/turmas/:id", TurmaController.show);
router.post("/turmas", TurmaController.store);
router.put("/turmas/:id", TurmaController.update);
router.delete("/turmas/:id", TurmaController.delete);

// 🔹 Novos endpoints
router.post("/turmas/:turmaId/alunos", TurmaController.addAluno);
router.get("/turmas/:turmaId/alunos", TurmaController.getAlunos);
router.delete("/turmas/:turmaId/alunos/:alunoId", TurmaController.deleteAluno)

export default router;
