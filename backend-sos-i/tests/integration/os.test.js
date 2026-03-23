const request = require("supertest");
const app = require("../../src/server");

describe("Teste de integração - Ordem de Serviço", () => {

 test("deve criar uma nova ordem de serviço", async () => {

   const response = await request(app)
     .post("/api/os")
     .send({
       titulo: "Computador não liga",
       descricao: "Equipamento do setor financeiro"
     });

   expect(response.statusCode).toBe(200);
   expect(response.body.titulo).toBe("Computador não liga");

 });

});
