
const userModel = require("../models/user-model");
const bcrypt = require("bcrypt");
const generateAccessToken = require("../utils/generateAccessToken");
const generateRefreshToken = require("../utils/generateRefreshToken");
const jwt = require("jsonwebtoken");


async function registerUser(req,res) {
    let {name,email,password} = req.body;
    if(!name || !email || !password){
        return res.status(400).send("Missing fields");
    }
    const user = await userModel.findOne({email});
    if (user) {
        return res.status(400).send("User already exists");
    }else{ 
        try{
            const salt = await bcrypt.genSalt(10);
            const hash = await bcrypt.hash(password,salt);
            const newUser = await userModel.create({
                name,
                email,
                password : hash,
                role : "user"
            });
             //instead of just token user access and refresh token 
             //access for middleware access and store teh refresh token as cookies or maybe in DB
             const accessToken = generateAccessToken(newUser);
             const refreshToken = generateRefreshToken(newUser);

             //save refreshToken to DB
             newUser.refreshToken = refreshToken;
             await newUser.save();

             res.cookie("accessToken",accessToken,{
                httpOnly : true,
                secure : true,
                sameSite : "Strict"
             });
             res.cookie("refreshToken",refreshToken,{
                httpOnly : true,
                secure : true,
                sameSite : "Strict"
             });

             return res.status(201).send("User registered");

        }catch(err){
            console.log(err);
            return res.status(400).redirect('/user/login');
        }

    }
}

async function loginUser(req,res) {
    try{
        let{email, password } = req.body;
        if(!email || !password){
            return res.status(400).send("Missing fields");
        }
    
        const user = await userModel.findOne({email});
        if(!user){
            return res.status(400).redirect("/register");
        }else{
            const isMatch = bcrypt.compare(req.body.password, user.password);
            if(!isMatch){
                return res.status(401).send("Invalid creds");
            }
            const accessToken = generateAccessToken(user);
            const refreshToken = generateRefreshToken(user);

            await userModel.findOneAndUpdate({email},{refreshToken : refreshToken}, {new : true});

            res.cookie("accessToken", accessToken, {
                httpOnly : true,
                secure : true,
                sameSite : "Strict"
            });

            res.cookie("refreshToken", refreshToken, {
                httpOnly : true,
                secure : true,
                sameSite : "Strict"
            });

            return res.status(201).send("User logged in", accessToken, refreshToken);

        }

    }catch(err){
        console.log(err);
        return res.send(err);
    }
}

async function userInfo(req,res){
    try{
        const accessToken = req.cookies.accessToken;
        if(!accessToken){
            return res.status(401).send("no token baba (/me route)");
        }
        //here dont verify again using jwt cause already done in auth middleware and you can use req.user

        
        const user = await userModel.findOne({email : req.user.email});
        if(!user){
            return res.status(404).send("not found");
        }
        return res.status(200).send(user);
    }catch(err){
        console.log(err);
        return res.status(401).send("/me catch block");
    }
}

module.exports = {registerUser, loginUser, userInfo};