import AvaliacaoRepository from "../repositories/AvaliacaoRepository.js";



class AvaliacaoController {
  // 🔹 Listar todas as avaliações com nomes completos
  async index(req, res) {
    try {
      const avaliacoes = await AvaliacaoRepository.listarTodosComNomes();
      
      res.status(200).json(avaliacoes);
    } catch (err) {
      console.error(err);
      res.status(500).json({ erro: "Erro ao buscar avaliações" });
    }
  }

  // 🔹 Buscar avaliação por ID
  async show(req, res) {
    const { id } = req.params;
    try {
      const avaliacao = await AvaliacaoRepository.buscarPorIdComNomes(id);
      if (!avaliacao) return res.status(404).json({ msg: "Avaliação não encontrada" });
          res.status(200).json(avaliacao);
    } catch (err) {
      console.error(err);
      res.status(500).json({ erro: "Erro ao buscar avaliação" });
    }
  }

  // 🔹 Criar nova avaliação
  async store(req, res) {
    const { turma_id, professor_id, aluno_id, tipo, data, peso, nota, prova, trabalho ,disciplina} = req.body;

    // Verifica campos obrigatórios
    if (!turma_id || !professor_id || !aluno_id || !tipo || !data || peso  == null  ||!disciplina ) {
      return res.status(400).json({
        erro: "Campos 'turma_id', 'professor_id', 'aluno_id', 'tipo', 'data' , 'peso' e 'disciplina' são obrigatórios"
      });
    }

    try {
      const novaAvaliacao = await AvaliacaoRepository.criar({
        turma_id,
        professor_id,
        aluno_id,
        tipo,
        data,
        peso,
        nota,
        prova,
        trabalho,
        disciplina
      });
      res.status(201).json(novaAvaliacao);
    } catch (err) {
      console.error(err);
      res.status(500).json({ erro: "Erro ao cadastrar avaliação" });
    }
  }

  // 🔹 Atualizar avaliação
  async update(req, res) {
    const { id } = req.params;
    console.log(req.body);
    const {  aluno_id, prova, trabalho ,nota, peso} = req.body;

    if ( !aluno_id || !prova || !trabalho || !nota || !peso ) {
      return res.status(400).json({
        erro: "Campos  'aluno_id', 'prova', 'trabalho', 'nota' e 'peso' são obrigatórios"
      });
    }

    try {
      const linhasAfetadas = await AvaliacaoRepository.atualizar(id, {
       
        aluno_id,        
        prova,
        trabalho,
        nota,
        peso
      });

      if (linhasAfetadas === 0) return res.status(404).json({ msg: "Avaliação não encontrada" });

      const avaliacaoAtualizada = await AvaliacaoRepository.buscarPorIdComNomes(id);
      res.status(200).json(avaliacaoAtualizada);
    } catch (err) {
      console.error(err);
      res.status(500).json({ erro: "Erro ao atualizar avaliação" });
    }
  }

  // 🔹 Deletar avaliação
  async delete(req, res) {
    const { id } = req.params;
    console.log("🗑️ Requisição para excluir avaliação:", { id });
    try {
      const linhasAfetadas = await AvaliacaoRepository.deletar(id);
       console.log("📊 Resultado do DELETE no banco:", { id, linhasAfetadas });
      if (linhasAfetadas === 0) return res.status(404).json({ msg: "Avaliação não encontrada" });
      res.status(200).json({ msg: `Avaliação ${id} excluída com sucesso!` });
    } catch (err) {
      console.error(err);
      res.status(500).json({ erro: "Erro ao excluir avaliação" });
    }
  }
}

export default new AvaliacaoController();
