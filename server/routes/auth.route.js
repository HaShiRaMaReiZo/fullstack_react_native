const router = require("express").Router();
const User = require("../models/user.model.js");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

router.post("/register", async (req, res)=>{
    try {
        const hashedPassword = await bcrypt.hashSync(req.body.password, 10);
        const newUser = new User({
            username: req.body.username,
            email: req.body.email,
            password: hashedPassword,
        });
        if(newUser.username){
            return res.status(402).json({
                message: "Username is is already taken",
            });
        }
        if(newUser.email){
            return res.status(402).json({
                message: "Email is is already in registered",
            });
        }

        await newUser.save();

        const {password, ...info} = newUser._doc;
        res.status(200).json({
            message: "User has been registered successfully",
            data: info,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "User registration failed",
            error: error.message,
        });
    }
});

router.post("/login", async (req, res)=>{
    try{
        const user = await User.findOne({email: req.body.email});
        if(!user){
            return res.status(404).json({
                message: "Email not found, please register",
            });
        }
        const comparePassword = bcrypt.compare(
            req.body.password,
            user.password);
        if(!comparePassword){
            return res.status(404).json({
                message: "Invalid password, please try again",
            });
        }
        const token = jwt.sign(
            {
                userId: user._id,
                isAdmin: user.isAdmin,
            },
            process.env.JWT_KEY,
            {expiresIn: "5d"} 
        ); 
        const {password, ...info} = newUser._doc;

        res.status(200).json({
            data: {info, token},
            message: "Login successful",
        });
    }catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Login failed",
            error: error.message,
        });
    }
    
    
})

module.exports = router;
