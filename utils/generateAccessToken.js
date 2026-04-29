const jwt = require("jsonwebtoken");

module.exports = function generateAccessToken(user){
    return jwt.sign({email : user.email , id : user._id , role : user.role}, process.env.JWT_SECRET,
        {expiresIn : "10s"} //15 mins and 10s to check the refresh access token logic
    );
}
