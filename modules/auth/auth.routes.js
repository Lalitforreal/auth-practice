const express = require("express");
const router = express.Router();
const {registerUser} = require("../../controllers/newAuth");

router.post("/register", registerUser);

module.exports = router;