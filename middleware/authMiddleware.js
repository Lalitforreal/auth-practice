// Auth middleware = identity + token logic
// ensureAdmin = permission check only
const jwt = require('jsonwebtoken');
const userModel = require('../models/user-model');
const generateAccessToken = require('../utils/generateAccessToken');
module.exports = async function authMiddleware(req, res, next) {
    const accessToken = req.cookies.accessToken;
    const refreshToken = req.cookies.refreshToken;
    console.log(accessToken,refreshToken);
    
    try {
        const decoded = jwt.verify(accessToken, process.env.JWT_SECRET);
        req.user = decoded;
        return next();
    } catch (err) {
        if (err.name === "TokenExpiredError") {
            try {
                const decodedRefresh = jwt.verify(refreshToken, process.env.REFRESH_SECRET);


                const user = await userModel.findById(decodedRefresh.id);
                console.log("DB token:", user?.refreshToken);
                console.log("Cookie token:", refreshToken);
                
                if (!user || user.refreshToken !== refreshToken) {
                    return res.send("refresh token galat in auth middleware ig");
                }

                const newAccessToken = generateAccessToken(user);

                res.cookie("accessToken", newAccessToken, {
                    httpOnly: true,
                    secure: true,
                    sameSite: "Strict"
                });

                req.user = user;
                return next();

            } catch {
                console.log("auth middleware", err);
                return res.status(400);
            }
        }
        console.log("auth middleware", err);
        return res.status(401).send("refresh failer");
    }
}