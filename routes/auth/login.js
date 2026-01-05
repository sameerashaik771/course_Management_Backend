import express from "express";
import bcrypt  from "bcryptjs";
import jwt from "jsonwebtoken";
import { findUserByEmail } from "../../models/userModel.js";

const router = express.Router();

router.post("/login",async (req,res)=>{
    const {email, password} = req.body;
    const user = await findUserByEmail(email);
    if(!user){
        return res.status(400).json({message: "Invaid credentials"});
    }
    
    const isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch){
        return res.status(400).json({message: "Invalid credentials"});
    }

    const token = jwt.sign({id: user.id}, "SECRET_KEY", {expiresIn: "1h"});
    res.json({token});
});

export default router;