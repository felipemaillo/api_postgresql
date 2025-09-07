require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  port: process.env.DB_PORT,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
});

module.exports = pool;

// Função de teste de conexão
if (require.main === module) {
  (async () => {
    try {
      const result = await pool.query('SELECT NOW()');
      console.log(
        'Conexão bem-sucedida! Data/hora do banco:',
        result.rows[0].now
      );
    } catch (err) {
      console.error('Erro ao conectar no banco:', err);
    } finally {
      await pool.end();
    }
  })();
}
