const osController = require("../src/controllers/osController");

test("deve retornar erro se titulo não for informado", async () => {

 const req = {
   body: { descricao: "problema no computador" }
 };

 const res = {
   status: jest.fn().mockReturnThis(),
   json: jest.fn()
 };

 await osController.createOS(req, res);

 expect(res.status).toHaveBeenCalledWith(400);

});
