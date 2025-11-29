import express from "express";
import cors from "cors";
import avaliacaoRoutes from "./app/routes/AvaliacaoRoutes.js"; // <-- faltou isso!


const app = express();
const port = 4000;

// ✅ Middleware para permitir requisições de outros domínios
app.use(cors({
  origin: ["http://localhost:3000","http://192.168.0.27:3000"],
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));
// Middleware para ler JSON
app.use(express.json());

// Rotas
app.use(avaliacaoRoutes);

// Inicia servidor
app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});

export default app;
