
import axios from "axios";
import config from "../../config_turma/index.js";

export async function getTurmaData(turmaId) {
  try {
    const response = await axios.get(`${config.api.base_url}/turmas/${turmaId}`);
    return response.data;
  } catch (error) {
    console.error("Falha ao consultar dados da turma:", error.message);
    throw error;
  }
}
