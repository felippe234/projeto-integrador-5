import conexao from "../database/conexao.js";

class TurmaRepository {
  async listarTodos() {
    const [rows] = await conexao.execute("SELECT * FROM turma");
    return rows;
  }

  async buscarPorId(id) {
    const [rows] = await conexao.execute("SELECT * FROM turma WHERE id = ?", [id]);
    return rows[0];
  }

  async criar(turma) {
    const [result] = await conexao.execute(
      `INSERT INTO turma (nome, ano_letivo, turno, sala, status)
       VALUES (?, ?, ?, ?, ?)`,
      [turma.nome, turma.ano_letivo, turma.turno, turma.sala, turma.status]
    );
    return { id: result.insertId, ...turma };
  }

  async atualizar(id, turma) {
    const [result] = await conexao.execute(
      `UPDATE turma
       SET nome = ?, ano_letivo = ?, turno = ?, sala = ?, status = ?
       WHERE id = ?`,
      [turma.nome, turma.ano_letivo, turma.turno, turma.sala, turma.status, id]
    );
    return result.affectedRows;
  }

  async deletar(id) {
    const [result] = await conexao.execute("DELETE FROM turma WHERE id = ?", [id]);
    return result.affectedRows;
  }

  // 🔹 RELAÇÃO ALUNOS
  async adicionarAlunoNaTurma(turmaId, alunoId) {
    const [result] = await conexao.execute(
      `INSERT INTO aluno_turma (aluno_id, turma_id)
       VALUES (?, ?)`,
      [alunoId, turmaId]
    );
    return { id: result.insertId, alunoId, turmaId };
  }

  async listarAlunosDaTurma(turmaId) {
    console.log(turmaId);
    const [rows] = await conexao.execute(
      `SELECT a.id, a.nome
       FROM aluno a
       JOIN aluno_turma at ON a.id = at.aluno_id
       WHERE at.turma_id = ?`,
      [turmaId]
    );
    
    return rows;
  }
   async deletarAluno(turmaId,alunoId) {
    const [result] = await conexao.execute(`DELETE FROM aluno_turma   WHERE turma_id = ?  AND aluno_id = ?`, [turmaId,alunoId]);
    return result.affectedRows;
  }
}

export default new TurmaRepository();
