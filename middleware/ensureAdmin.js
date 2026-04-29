const jwt = require("jsonwebtoken");
const bcypt = require("bcrypt");

function ensureAdmin(req,res,next){
    try{
        console.log(req.cookies);
        const token = req.cookies.token;
        if(!token){
            return res.status(401).send("Invalid token");
        }
        console.log("middleware hit, token :", token);
        const decoded = jwt.verify(token, process.env.JWT_SECRET); 
        req.user = decoded;
        
    
        if(req.user.role !== "admin"){
            return res.status(403).send("forbidden");
        }
        next(); 

    }catch(err){
        console.log(err);
        return res.status(401).send("Invalid token");
    }
}

module.exports = ensureAdmin;