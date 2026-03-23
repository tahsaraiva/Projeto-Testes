const express = require("express");
const router = express.Router();

const osController = require("../controllers/osController");

router.get("/", osController.getOS);
router.post("/", osController.createOS);

module.exports = router;
