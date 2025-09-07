const pool = require('../config/connection.js');

class UserController {
  async listAllUsers(req, res) {
    try {
      const result = await pool.query('SELECT * FROM tecnicos');

      return res.status(200).json(result.rows);
    } catch (error) {
      return res
        .status(500)
        .json({ message: 'Erro ao listar os técnicos', error: error.message });
    }
  }

  async listUser(req, res) {
    try {
      const { id } = req.params;
      const result = await pool.query(
        `SELECT * FROM tecnicos WHERE codigo = ${id}`
      );

      if (!result.rows) {
        return res.status(404).json({ message: 'Técnico não encontrado' });
      }

      return res.status(200).json(result.rows);
    } catch (error) {
      return res.status(500).json({ message: 'Erro ao listar o técnico' });
    }
  }

  async insertUser(req, res) {
    try {
      const { nome } = req.body;

      if (!nome) {
        return res
          .status(400)
          .json({ message: 'Campo obrigatório não preenchido' });
      }

      const result = await pool.query(
        `INSERT INTO tecnicos (nome) VALUES ('${nome}') RETURNING *`
      );
      const createdUser = result.rows[0];

      return res.status(201).json(createdUser);
    } catch (error) {
      return res.status(500).json({ message: 'Erro ao cadastrar o técnico' });
    }
  }

  async updateUser(req, res) {
    try {
      const { id } = req.params;
      const { nome } = req.body;

      const result = await pool.query(
        `SELECT * FROM tecnicos WHERE codigo = ${id}`
      );
      const user = result.rows[0];

      if (!user) {
        return res.status(404).json({ message: 'Técnico não encontrado' });
      }

      if (!nome) {
        return res
          .status(400)
          .json({ message: 'Campo obrigatório não preenchido' });
      }

      const updateResult = await pool.query(
        `UPDATE tecnicos SET nome = '${nome}' WHERE codigo = ${id} RETURNING *`
      );
      const updatedUser = updateResult.rows[0];

      return res.status(200).json(updatedUser);
    } catch (error) {
      return res.status(500).json({ message: 'Erro ao atualizar o técnico' });
    }
  }

  async deleteUser(req, res) {
    try {
      const { id } = req.params;

      const result = await pool.query(
        `SELECT * FROM tecnicos WHERE codigo = ${id}`
      );
      const user = result.rows[0];

      if (!user) {
        return res.status(404).json({ message: 'Técnico não encontrado' });
      }

      await pool.query(`DELETE FROM tecnicos WHERE codigo = ${id}`);

      return res.status(200).json({ message: 'Técnico deletado' });
    } catch (error) {
      return res.status(500).json({ message: 'Erro ao deletar o técnico' });
    }
  }
}

module.exports = new UserController();
