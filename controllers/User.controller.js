// import * as res from 'express/lib/response';
import User from '../models/User.model.js';
import bcrypt from 'bcrypt';
import  jwt from 'jsonwebtoken';
import Resume from '../models/Resume.model.js';


const generateToken = (userId)=>{
    const token = jwt.sign({userId}, process.env.JWT_SECRET, {expiresIn: '7d'})
    return token;
}


// controller for user registration
// POST: /api/users/register

export const registerUser = async (req,res) => {
    try {
        const {name, email, password} = req.body;
        // check required fields
        if(!name || !email || !password){
            return res.status(400).json({message: "All fields are required"})
        }
        // check if user already exists
        const existingUser = await User.findOne({email})
        if(existingUser){
            return res.status(400).json({message: "User already exists"})
        }
        // create new user
        const hashedPassword = await bcrypt.hash(password, 10)
        const newUser = await User.create({
            name,
            email,
            password: hashedPassword
        })
        // return success message
        const token = generateToken(newUser._id)
        newUser.password = undefined

        return res.status(201).json({message: "User created successfully", user: newUser, token})


        
    } catch (error) {
        return res.status(400).json({message: error.message})
        
    }

    
}



// controller for user login
// POST: /api/users/login

export const loginUser = async (req, res) => {
    try {
        const {email, password} = req.body;
        // check required fields
        if(!email || !password){
            return res.status(400).json({message: "All fields are required"})
        }
        // check if user exists
        const existingUser = await User.findOne({email})
        if(!existingUser){
            return res.status(400).json({message: "User does not exist"})
        }
        // check if password is correct
        const isPasswordCorrect = existingUser.comparePassword(password)
        if(!isPasswordCorrect){
            return res.status(400).json({message: "Invalid credentials"})
        }
        // return success message
        const token = generateToken(existingUser._id)
        existingUser.password = undefined

        return res.status(200).json({message: "User logged in successfully", user: existingUser, token})


    } catch (error) {
        return res.status(400).json({message: error.message})

    }


}

// controller for getting user by id
// GET: /api/users/userId

export const getUserById = async (req, res) => {
    try {
        const {id} = req.userId;
        // check if user exists
        const existingUser = await User.findById(id)
        if(!existingUser){
            return res.status(400).json({message: "User does not exist"})
        }
        // return success message
        existingUser.password = undefined

        return res.status(200).json({message: "User found", user: existingUser})


    } catch (error) {
        return res.status(400).json({message: error.message})

    }


}


// controller for getting user resumes
// GET: /api/users/resumes

export const getUserResumes = async (req, res) => {
    try {
        const {userId} = req.userId;
        // check if user exists
        const resumes = await Resume.find(userId)
        return res.status(200).json({resumes})


    } catch (error) {
        return res.status(400).json({message: error.message})

    }


}