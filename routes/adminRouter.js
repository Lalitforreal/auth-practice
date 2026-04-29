const express = require("express");
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');

const ensureAdmin = require("../middleware/ensureAdmin");

router.get('/addProduct',authMiddleware, ensureAdmin, (req,res)=>{
    res.status(200).send("good stuff ADD PRODUCT");
})

module.exports = router;