import user from "../models/user.js";
import bcrypt from "bcryptjs";  
import jwt from "jsonwebtoken";
export const register = async (req, res) => {
    const { name, email, password, role } = req.body;
    try {
        const existingUser = await user.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new user({ name, email, password: hashedPassword, role });
        await newUser.save();
        res.status(201).json({ message: 'User registered successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }   
};
//user login
export const login = async (req, res) => {
    const { email, password } = req.body;
    try {
        const existingUser = await user.findOne({ email }); 
        if (!existingUser) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }
        const isMatch = await bcrypt.compare(password, existingUser.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }
        const token = jwt.sign({ id: existingUser._id, role: existingUser.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
        res.status(200).json({ message: existingUser, token });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};