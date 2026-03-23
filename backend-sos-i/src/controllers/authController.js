const pool = require("../models/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.login = async (req, res) => {

    const { email, senha } = req.body;

    const user = await pool.query(
        "SELECT * FROM usuarios WHERE email=$1",
        [email]
    );

    if (user.rows.length === 0) {
        return res.status(401).json({ message: "Usuário não encontrado" });
    }

    const valid = await bcrypt.compare(senha, user.rows[0].senha);

    if (!valid) {
        return res.status(401).json({ message: "Senha inválida" });
    }

    const token = jwt.sign(
        { id: user.rows[0].id },
        "segredo",
        { expiresIn: "1d" }
    );

    res.json({ token });
};


