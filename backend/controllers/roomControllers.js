import express from 'express';
import rooms from '../models/rooms.js';
const router =  express.Router();
//create room only for admin
export const createRoom = async (req, res) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Access denied. Insufficient permissions.' });
    }   
    try {
        const newRoom = new rooms(req.body);
        const savedRoom = await newRoom.save();
        res.status(201).json(savedRoom);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};
//get all rooms
export const getAllRooms = async (req, res) => {
    try {
        const allRooms = await rooms.find();
        res.status(200).json(allRooms);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};
 //get room by id
export const getRoomById = async (req, res) => {
    try {
        const room = await rooms.findById(req.params.id);
        if (!room) {
            return res.status(404).json({ message: 'Room not found' });
        }
        res.status(200).json(room);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }   
};
//update room only for admin
export const updateRoom = async (req, res) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Access denied. Insufficient permissions.' });
    }
    try {
        const room = await rooms.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!room) {
            return res.status(404).json({ message: 'Room not found' });
        }
        res.status(200).json(room);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};
//delete room only for admin
export const deleteRoom = async (req, res) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Access denied. Insufficient permissions.' });
    }
    try {
        const room = await rooms.findByIdAndDelete(req.params.id);
        if (!room) {
            return res.status(404).json({ message: 'Room not found' });
        }
        res.status(200).json({ message: 'Room deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }  
};