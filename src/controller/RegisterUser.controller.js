const usermodel = require('../model/register.model');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

async function registerUser(req , res){
    const {Username , email , password} = req.body;
    const existingUser= await usermodel.findOne({email , Username} );

    if(existingUser){
        return res.status(400).json({message: "User already exists"});
    }
    const hash = await bcrypt.hash(password , 10);
    const user = await usermodel.create({
        Username,
        email,
        password: hash,
    });
    const token = jwt.sign({id: user._id}, process.env.JWT_SECRET);
    res.cookie("token" , token);
    res.status(201).json({message: "User registered successfully", user: user ,token});
}
async function LoginUser(req , res){
    const {email , password} = req.body;
    const user = await usermodel.findOne({email});
    if(!user){
        return res.status(400).json({message: "Invalid email or password"});
    }
    const isMatch = await bcrypt.compare(password , user.password);
    if(!isMatch){
        return res.status(400).json({message: "Invalid email or password"});
    }
    const token = jwt.sign({id: user._id}, process.env.JWT_SECRET);
    res.cookie("token" , token);
    res.status(200).json({message: "Login successful", user: user ,token});
}
async function AllUsers(req , res){
    const users = await usermodel.find().populate('Username email');
    res.status(200).json({message: "All users retrieved successfully", users});
}
module.exports = {registerUser , LoginUser , AllUsers};