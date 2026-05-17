import user from '../models/user.js';

//crated user
export const createUser = async (req, res) => {
    try {
        const newUser = new user(req.body);
        const savedUser = await newUser.save();
        res.status(201).json(savedUser);
    }
    catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};
export const getAllUsers = async (req, res) => {
    try {
        const allUsers = await user.find();
        res.status(200).json(allUsers);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};
export const getUserById = async (req, res) => {
    try {
        const userById = await user.findById(req.params.id);
        if (!userById) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json(userById);
    }
    catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};
export const updateUser = async (req, res) => {
    try {
        const updatedUser = await user.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedUser) {
            return res.status(404).json({ message: 'User not found' });
        }   
        res.status(200).json(updatedUser);
    } catch (error) { 
        res.status(500).json({ message: 'Server error' });
    } 
};
export const deleteUser = async (req, res) => {
    try {  
        const deletedUser = await user.findByIdAndDelete(req.params.id);
        if (!deletedUser) {
            return res.status(404).json({ message: 'User not found' });
        }   
        res.status(200).json({ message: 'User deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }   
};

