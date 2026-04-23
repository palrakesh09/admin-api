const express = require("express");
const router = express.Router();

const controller = require("../../controllers/api/authApiController");

router.post("/login", controller.login);

module.exports = router;