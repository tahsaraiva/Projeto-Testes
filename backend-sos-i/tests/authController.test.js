const authController = require("../src/controllers/authController");
const pool = require("../src/models/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

jest.mock("../src/models/db");
jest.mock("bcrypt");
jest.mock("jsonwebtoken");

test("deve retornar token quando login for válido", async () => {

 const req = {
   body: {
     email: "admin@teste.com",
     senha: "123"
   }
 };

 const res = {
   status: jest.fn().mockReturnThis(),
   json: jest.fn()
 };

 pool.query.mockResolvedValue({
   rows: [{ id: 1, senha: "senha_hash" }]
 });

 bcrypt.compare.mockResolvedValue(true);

 jwt.sign.mockReturnValue("token_fake");

 await authController.login(req, res);

 expect(res.json).toHaveBeenCalledWith({
   token: "token_fake"
 });

});

test("deve retornar erro quando senha for inválida", async () => {

 const req = {
   body: {
     email: "admin@email.com",
     senha: "senha_errada"
   }
 };

 const res = {
   status: jest.fn().mockReturnThis(),
   json: jest.fn()
 };

 pool.query.mockResolvedValue({
   rows: [{ id: 1, senha: "senha_hash" }]
 });

 bcrypt.compare.mockResolvedValue(false);

 await authController.login(req, res);

 expect(res.status).toHaveBeenCalledWith(401);

});
