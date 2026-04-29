const express = require('express');
const app = express();

//to make the incoming data readable use 
app.use(express.json());
app.use(express.urlencoded({extended : true})); //form data
const connectDB = require("./config/mongoose.connection");
const dotenv = require("dotenv");

const cookieParser = require("cookie-parser");
app.use(cookieParser()); //without this cookies wont be assigned on routes and will be undefined
dotenv.config();
connectDB();

app.set("view engine", "ejs");
app.set('views','./views'); //set ejs

app.get("/ping", (req, res) => {
    res.send("pong");
});

app.use("/", require('./routes/viewRoutes') );
app.use("/user", require("./routes/userRouter"));
app.use("/admin", require("./routes/adminRouter"));
app.listen(3000, (req,res)=>{
    console.log("Connected @ 3000");
})