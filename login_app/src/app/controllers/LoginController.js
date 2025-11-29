import bcrypt from "bcrypt";
import sendEmail from "../utils/sendEmail.js";
import db from "../database/conexao.js"; // conexão direta com login
import axios from "axios"; // para chamar APIs externas

export class LoginController {
  // 🔹 Login tradicional
  async login(req, res) {
    const { email, senha } = req.body;
    try {
      const [rows] = await db.query("SELECT * FROM login WHERE email = ? LIMIT 1", [email]);
      const loginUser = rows[0];
      if (!loginUser) return res.status(404).json({ erro: "Usuário não encontrado" });
       
      const senhaCorreta = await bcrypt.compare(  senha,loginUser.senha); // comparação direta
      if (!senhaCorreta) return res.status(401).json({ erro: "Senha incorreta" });

      res.status(200).json({
        msg: "Login bem-sucedido",
        usuario: {
          usuario_id: loginUser.usuario_id,
          email: loginUser.email,
          tipo_usuario: loginUser.tipo_usuario,
          primeira_senha: loginUser.primeira_senha
        }
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ erro: "Erro ao processar login" });
    }
  }

  // 🔹 Alterar senha
  async alterarSenha(req, res) {
    const { usuario_id, nova_senha } = req.body;
    if (!nova_senha || nova_senha.length < 4) {
      return res.status(400).json({ erro: "Nova senha inválida" });
    }
    try {
      const [result] = await db.query(
        "UPDATE login SET senha = ? WHERE usuario_id = ?",
        [await bcrypt.hash(nova_senha,10), usuario_id]
      );
      if (result.affectedRows === 0) return res.status(404).json({ erro: "Usuário não encontrado" });

      // Atualiza flag primeira senha
      const [rows] = await db.query("SELECT primeira_senha FROM login WHERE usuario_id = ?", [usuario_id]);
      if (rows[0] && rows[0].primeira_senha === 1) {
        await db.query("UPDATE login SET primeira_senha = 0 WHERE usuario_id = ?", [usuario_id]);
      }

      res.status(200).json({ msg: "Senha alterada com sucesso" });
    } catch (err) {
      console.error(err);
      res.status(500).json({ erro: "Erro ao alterar senha" });
    }
  }

  // 🔹 Solicitar recuperação de senha
  async solicitarRecuperacao(req, res) {
    const { email } = req.body;
    try {
      const [rows] = await db.query("SELECT * FROM login WHERE email = ? LIMIT 1", [email]);
      const loginUser = rows[0];
      if (!loginUser) return res.status(404).json({ erro: "Usuário não encontrado" });

      const token = crypto.randomBytes(20).toString("hex");
      await db.query(
        "UPDATE login SET reset_token = ?, reset_token_expira = DATE_ADD(NOW(), INTERVAL 1 HOUR) WHERE usuario_id = ?",
        [token, loginUser.usuario_id]
      );

      const link = `http://localhost:3000/recuperar-senha/${token}`;
      await sendEmail(email, "Recuperação de senha", `Clique aqui: ${link}`);

      res.status(200).json({ msg: "Email de recuperação enviado" });
    } catch (err) {
      console.error(err);
      res.status(500).json({ erro: "Erro ao solicitar recuperação" });
    }
  }

  // 🔹 Redefinir senha via token
  async redefinirSenha(req, res) {
    const { token, nova_senha } = req.body;
    if (!nova_senha || nova_senha.length < 4) {
      return res.status(400).json({ erro: "Nova senha inválida" });
    }
    try {
      const [rows] = await db.query(
        "SELECT * FROM login WHERE reset_token = ? AND reset_token_expira > NOW() LIMIT 1",
        [token]
      );
      const loginUser = rows[0];
      if (!loginUser) return res.status(404).json({ erro: "Token inválido ou expirado" });

      await db.query("UPDATE login SET senha = ?, reset_token = NULL, reset_token_expira = NULL WHERE usuario_id = ?", [
        await bcrypt.hash(nova_senha,10),
        loginUser.usuario_id
      ]);

      res.status(200).json({ msg: "Senha redefinida com sucesso" });
    } catch (err) {
      console.error(err);
      res.status(500).json({ erro: "Erro ao redefinir senha" });
    }
  }

  // 🔹 Sincronizar logins de Alunos e Professores
  async sincronizarUsuarios(req, res) {
    try {
      this.sincronizar();
      res.status(200).json({ msg: "Sincronização concluída com sucesso!" });
    } catch (err) {
      console.error(err);
      res.status(500).json({ erro: "Erro ao sincronizar usuários" });
    }
  }
  async sincronizar(){
     
      // 🔹 Pegar alunos
      const { data: alunos } = await axios.get("http://localhost:4001/alunos"); // ajuste a URL conforme sua API
      // 🔹 Pegar professores
      const { data: professores } = await axios.get("http://localhost:4002/professores"); // ajuste a URL conforme sua API

      // Função para criar ou atualizar login
      const upsertLogin = async (usuario, tipo_usuario) => {
        const [rows] = await db.query("SELECT * FROM login WHERE usuario_id = ? AND tipo_usuario = ? LIMIT 1", [
          usuario.id,
          tipo_usuario
        ]);
        if (rows[0]) {
          // atualizar email caso tenha mudado
          await db.query("UPDATE login SET email = ? WHERE usuario_id = ? AND tipo_usuario = ?", [
            usuario.email,
            usuario.id,
            tipo_usuario
          ]);
        } else {

          // Usa o número de telefone como senha inicial
    const senhaInicial =await bcrypt.hash(usuario.telefone || "1234",10) ; // fallback se não tiver telefone
          // criar login novo
          await db.query(
            "INSERT INTO login (usuario_id, email, senha, tipo_usuario, primeira_senha) VALUES (?, ?, ?, ?, ?)",
            [usuario.id, usuario.email, senhaInicial, tipo_usuario, 1]
          );
        }
      };

      // 🔹 Sincronizar todos os alunos
      for (const aluno of alunos) {
        await upsertLogin(aluno, "aluno");
      }

      // 🔹 Sincronizar todos os professores
      for (const prof of professores) {
        await upsertLogin(prof, "professor");
      }

      
    
  

    }
    


  


}

export default new LoginController();
