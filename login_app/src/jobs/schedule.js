import cron from "node-cron";
import {LoginController} from "../app/controllers/LoginController.js";

const controller = new LoginController();
let emExecucao = false;

cron.schedule("* * * * *", async () => {
  if (emExecucao) {
    console.log("⏳ Sincronização em andamento, aguarde...");
    return;
  }

  emExecucao = true;
  try {
    console.log("🚀 Iniciando sincronização...");
    await controller.sincronizar();
    console.log("✅ Sincronização concluída!");
  } catch (err) {
    console.error("❌ Erro na sincronização:", err);
  } finally {
    emExecucao = false;
  }
}, { timezone: "America/Sao_Paulo" });
