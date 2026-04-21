// server/controllers/userController.js
const User = require('../models/User');
const jwt = require('jsonwebtoken'); 

// 📝 REGISTER A NEW USER
const registerUser = async (req, res) => {
    try {
        const { email, password, role } = req.body; 

        // 1. Check if user exists
        const existingUser = await User.findOne({ email });
        if (existingUser) return res.status(400).json({ error: 'User already exists' });

        // 2. Create the new user
        const newUser = new User({ email, password, role });
        await newUser.save(); 

        res.status(201).json({ message: 'User registered successfully!' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to register User' });
    }
};

// 🔑 LOGIN USER
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Find user by email
        const user = await User.findOne({ email });
        
        // 2. Check if user exists AND passwords match (In real app, NEVER store plain text passwords!)
        if (user && user.password === password) {
            
            // 3. Generate token
            const token = jwt.sign(
                { userId: user._id, role: user.role }, 
                process.env.JWT_SECRET, 
                { expiresIn: '1h' }
            );
            
            res.status(200).json({ message: 'Login success!', token: token, role: user.role });
        } else {
            res.status(401).json({ error: 'Invalid email or password' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Failed to login' });
    }
};

module.exports = { registerUser, loginUser };
