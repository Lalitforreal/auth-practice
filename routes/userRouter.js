const express = require("express");
const router = express.Router();

const {registerUser, loginUser, userInfo} = require("../controllers/newAuth");

const authMiddleware = require('../middleware/authMiddleware');
router.post('/register', registerUser);
router.post('/login', loginUser);

router.get('/me', authMiddleware, userInfo);


module.exports = router;