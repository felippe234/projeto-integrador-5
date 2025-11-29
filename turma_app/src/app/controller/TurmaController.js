import TurmaRepository from "../repositories/TurmaRepository.js";
import fetch from "node-fetch"; // precisa instalar: npm i node-fetch

class TurmaController {
  async index(req, res) {
    try {
      const turmas = await TurmaRepository.listarTodos();
      res.status(200).json(turmas);
    } catch (err) {
      console.error(err);
      res.status(500).json({ erro: "Erro ao buscar turmas" });
    }
  }

  async show(req, res) {
    const { id } = req.params;
    try {
      const turma = await TurmaRepository.buscarPorId(id);
      if (!turma) return res.status(404).json({ msg: "Turma não encontrada" });
      res.status(200).json(turma);
    } catch (err) {
      console.error(err);
      res.status(500).json({ erro: "Erro ao buscar turma" });
    }
  }

  async store(req, res) {
    const { nome, ano_letivo, turno, sala, status } = req.body;
    if (!nome || !ano_letivo || !turno || !sala || !status) {
      return res.status(400).json({
        erro: "Campos obrigatórios: nome, ano_letivo, turno, sala, status"
      });
    }

    try {
      const novaTurma = await TurmaRepository.criar({
        nome,
        ano_letivo,
        turno,
        sala,
        status
      });
      res.status(201).json(novaTurma);
    } catch (err) {
      console.error(err);
      res.status(500).json({ erro: "Erro ao cadastrar turma" });
    }
  }

  async update(req, res) {
    const { id } = req.params;
    const { nome, ano_letivo, turno, sala, status } = req.body;
    if (!nome || !ano_letivo || !turno || !sala || !status) {
      return res.status(400).json({
        erro: "Campos obrigatórios: nome, ano_letivo, turno, sala, status"
      });
    }

    try {
      const linhasAfetadas = await TurmaRepository.atualizar(id, {
        nome,
        ano_letivo,
        turno,
        sala,
        status
      });
      if (linhasAfetadas === 0)
        return res.status(404).json({ msg: "Turma não encontrada" });
      res.status(200).json({ id, nome, ano_letivo, turno, sala, status });
    } catch (err) {
      console.error(err);
      res.status(500).json({ erro: "Erro ao atualizar turma" });
    }
  }

  async delete(req, res) {
    const { id } = req.params;
    try {
      const linhasAfetadas = await TurmaRepository.deletar(id);
      if (linhasAfetadas === 0)
        return res.status(404).json({ msg: "Turma não encontrada" });
      res.status(200).json({ msg: `Turma ${id} excluída com sucesso!` });
    } catch (err) {
      console.error(err);
      res.status(500).json({ erro: "Erro ao excluir turma" });
    }
  }

  // 🔹 Novo: Adicionar aluno a uma turma
  async addAluno(req, res) {
    const { turmaId } = req.params;
    const { alunoId } = req.body;

    try {
      
     
      const alunoTurma = await TurmaRepository.adicionarAlunoNaTurma(
        turmaId,
        alunoId
       
      );

      res.status(201).json(alunoTurma);
    } catch (err) {
      console.error(err);
      res.status(500).json({ erro: "Erro ao adicionar aluno na turma" });
    }
  }

  // 🔹 Novo: Listar alunos da turma
  async getAlunos(req, res) {
    const { turmaId } = req.params;
    try {
      const alunos = await TurmaRepository.listarAlunosDaTurma(turmaId);
      res.status(200).json(alunos);
    } catch (err) {
      console.error(err);
      res.status(500).json({ erro: "Erro ao buscar alunos da turma" });
    }
  }
   async deleteAluno(req, res) {
    const { turmaId,alunoId } = req.params;
    try {
      const linhasAfetadas = await TurmaRepository.deletarAluno(turmaId,alunoId);
      if (linhasAfetadas === 0)
        return res.status(404).json({ msg: "Aluno não encontrado" });
      res.status(200).json({ msg: `Aluno ${id} excluído com sucesso!` });
    } catch (err) {
      console.error(err);
      res.status(500).json({ erro: "Erro ao excluir aluno" });
    }
  }
}


export default new TurmaController();
