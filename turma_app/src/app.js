import express from "express";
import cors from "cors";
import TurmaRoutes from "./app/routes/TurmaRoutes.js";

const app = express();
const port = 4004;

// ✅ Adiciona o middleware CORS
app.use(cors({
  origin: [
    "http://localhost:3000",
    "http://192.168.0.27:3000",
    "http://192.168.0.30:3000"
  ],
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());
app.use(TurmaRoutes);

app.listen(4004, () => console.log("Servidor rodando em 4004"));

export default app;
