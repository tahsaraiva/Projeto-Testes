const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const osRoutes = require("./routes/osRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/os", osRoutes);

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});
