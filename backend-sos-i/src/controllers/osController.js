const pool = require("../models/db");

exports.createOS = async (req, res) => {

 const { titulo, descricao } = req.body;

 if (!titulo) {
   return res.status(400).json({ erro: "titulo obrigatório" });
 }

 const result = await pool.query(
   "INSERT INTO ordens_servico (titulo,descricao,status) VALUES ($1,$2,$3) RETURNING *",
   [titulo, descricao, "aberta"]
 );

 res.json(result.rows[0]);
};
