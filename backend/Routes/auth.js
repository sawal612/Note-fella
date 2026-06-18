import express from 'express';
import User from '../models/User.js';
import jwt from 'jsonwebtoken';
import {protect} from '../middleware/auth.js';

const authRoutes = express.Router();

// user registration route
authRoutes.post('/register' , async (req,res ) => {
    const {username , email , password} = req.body;
    try {
        if (!username || !email || !password) {
            return res.status(400).json({ message: 'Please provide all required fields' });
        }
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }
       const user =  await User.create({ username, email, password });
       const token = generateToken(user._id); // here we are generating a token for the user after successful registration and we are sending the token in the response header so that the client can store it and use it for subsequent requests to protected routes
        res.status(201).json({ 
            id : user._id,
            username : user.username,
            email : user.email,
            token : token
        });
    } catch (error) {
        console.error('Error registering user:', error);
        res.status(500).json({ message: error.message });
    }
});
// login route
authRoutes.post('/login' , async (req,res) => {
    const {email , password} = req.body;
    try {
        if (!email || !password) {
            return res.status(400).json({ message: 'Please provide all required fields' });
        }
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }
        const isMatch = await user.matchPassword(password); // matchPassword is a method defined in the user model to compare the entered password with the hashed password in the database in the user model 
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }
        res.status(200).json({
            id : user._id,
            username : user.username,
            email : user.email,
            token : generateToken(user._id) // here we are generating a token for the user after successful login and we are sending the token in the response header so that the client can store it and use it for subsequent requests to protected routes
        });
    } catch (error) {
        console.error('Error logging in user:', error);
        res.status(500).json({ message: error.message });
    }
});
// me route to get the user details of the logged in user
authRoutes.get('/me' , protect , async (req,res) => {
    // in a real application we would get the user details from the token that we send in the request header and then we would find the user in the database and return the user details
    res.status(200).json(req.user);    
})
// generate jwt token route
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' }); // here we are generating a token by signing the user id with the secret key and setting the expiration time for the token to 30 days
}

export default authRoutes;