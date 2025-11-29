import conexao from "../database/conexao.js";

class AvaliacaoRepository {
     async listarTodosComNomes() {
    const sql = `
      SELECT 
        a.*,        
        t.nome AS turma_nome,        
        p.nome AS professor_nome,        
        al.nome AS aluno_nome      
      FROM avaliacao a
      LEFT JOIN turma t ON a.turma_id = t.id
      LEFT JOIN professor p ON a.professor_id = p.id
      LEFT JOIN aluno al ON a.aluno_id = al.id
      ORDER BY a.id DESC
    `;
    const [rows] = await conexao.query(sql);
    return rows;
  }

  // 🔹 Buscar avaliação por ID com os nomes relacionados
  async buscarPorIdComNomes(id) {
    const sql = `
      SELECT 
        a.*,        
        t.nome AS turma_nome,       
        p.nome AS professor_nome,        
        al.nome AS aluno_nome        
      FROM avaliacao a
      LEFT JOIN turma t ON a.turma_id = t.id
      LEFT JOIN professor p ON a.professor_id = p.id
      LEFT JOIN aluno al ON a.aluno_id = al.id
      WHERE a.id = ?
    `;
    const [rows] = await conexao.query(sql, [id]);
    return rows[0];
  }


    async listarTodos() {
        const [rows] = await conexao.execute("SELECT * FROM avaliacao");
        return rows;
    }

    async buscarPorId(id) {
        const [rows] = await conexao.execute(
            "SELECT * FROM avaliacao WHERE id = ?",
            [id]
        );
        return rows[0];
    }

   // 🔹 Criar uma nova avaliação
  async criar({
    turma_id,
    disciplina,
    professor_id,
    aluno_id,
    tipo,
    data,
    peso,
    nota,
    prova,
    trabalho
  }) {
    const sql = `
      INSERT INTO avaliacao
      (turma_id, disciplina, professor_id, aluno_id, tipo, data, peso, nota, prova, trabalho)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const [result] = await conexao.query(sql, [
      turma_id,
      disciplina,
      professor_id,
      aluno_id,
      tipo,
      data,
      peso,
      nota,
      prova,
      trabalho
    ]);

    return this.buscarPorIdComNomes(result.insertId);
  }

  // 🔹 Atualizar uma avaliação existente
  async atualizar(id, { aluno_id, prova, trabalho, nota, peso }) {
    const sql = `
      UPDATE avaliacao
      SET aluno_id = ?, prova = ?, trabalho = ?, nota = ?, peso = ?
      WHERE id = ?
    `;
    const [result] = await conexao.query(sql, [aluno_id, prova, trabalho, nota, peso, id]);
    return result.affectedRows;
  }
    async deletar(id) {
        const [result] = await conexao.execute(
            "DELETE FROM avaliacao WHERE id = ?",
            [id]
        );
        return result.affectedRows;
    }
}

export default new AvaliacaoRepository();