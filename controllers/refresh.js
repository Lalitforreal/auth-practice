const generateAccessToken = require("../utils/generateAccessToken");

async function refreshTokenHandler(req,res) {
    try{
        const refreshToken = req.cookies.refreshToken;

        if(!refreshToken){
            return res.status(401).send("No refreshToken");
        }

        //verify refresh token 
        const decoded = jwt.verify(refreshToken,process.env.JWT_SECRET);
        const user = await userModel.findOne({email : decoded.email});

        if(!user || !user.refreshToken !== refreshToken){
            res.status(403).send("Invalid token");
        }

        const newAccessToken =generateAccessToken(user);
        res.cookie("accessToken", newAccessToken, {
            hhtpOnly : true,
            secure : true,
            sameSite : "Strict"
        })
        return res.status(200).send("Access token refreshed");
    }catch(err){
        return res.status(403).send("Refresh failed");
    }
}