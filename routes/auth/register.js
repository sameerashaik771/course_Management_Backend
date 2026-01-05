import express from "express";
import bcrypt from "bcryptjs";
import {body, validationResult} from "express-validator";
import {createUser, findUserByEmail} from "../../models/userModel.js";

const router = express.Router();

router.post(
    "/register",
    [
        body("name").notEmpty(),
        body("email").isEmail(),
        body("password").isLength({min: 6})
    ],
    async (req, res)=>{
        try{
            console.log("Register body:", req.body);
        const errors = validationResult(req);
        if(!errors.isEmpty()){
            return res.status(400).json({errors: errors.array()});
        }
        
        const {name, email, password} = req.body;
        const existingUser = await findUserByEmail(email);
        if(existingUser){
            return res.status(400).json({message: "Email already exists"});
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        await createUser(name, email, hashedPassword);
        res.status(201).json({message: "User registered successfully"});
        } catch(err){
            console.log(err);
            res.status(500).json({message:"Internal Server Error"});
        }
    }
);

export default router;
