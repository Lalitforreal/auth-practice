const jwt = require("jsonwebtoken");

module.exports = function generateRefreshToken(user){
    return jwt.sign({email : user.email , id : user._id , role : user.role}, process.env.REFRESH_SECRET,
        {expiresIn : "7d"} //7d
    );
}