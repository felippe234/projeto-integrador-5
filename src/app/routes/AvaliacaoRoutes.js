import express from "express";
import AvaliacaoController from "../controller/AvaliacaoController.js";

const router = express.Router();

router.get("/avaliacoes", AvaliacaoController.index);
router.get("/avaliacoes/:id", AvaliacaoController.show);
router.post("/avaliacoes", AvaliacaoController.store);
router.put("/avaliacoes/:id", AvaliacaoController.update);
router.delete("/avaliacoes/:id", AvaliacaoController.delete);

export default router;
