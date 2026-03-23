const request = require("supertest");
const app = require("../../src/server");

describe("Teste de integração - Login", () => {

 test("deve retornar erro para login inválido", async () => {

   const response = await request(app)
     .post("/api/auth/login")
     .send({
       email: "usuario@teste.com",
       senha: "senha_errada"
     });

   expect(response.statusCode).toBe(401);

 });

});
