import express from 'express';
import { createRoom, deleteRoom,getAllRooms,updateRoom } from '../controllers/roomControllers.js';
import { verifyToken } from '../middlewares/auth.js';
import { verifyRole } from '../middlewares/authRBAC.js';
const router = express.Router();
//Admins can create rooms
router.post('/', verifyToken, verifyRole(['admin']), createRoom);
//Admins can update rooms
router.put('/:id', verifyToken, verifyRole(['admin']), updateRoom);
//Admins can delete rooms
router.delete('/:id', verifyToken, verifyRole(['admin']), deleteRoom);
//get all rooms
router.get('/', getAllRooms);

//receptionist and customers can create and read only
router.post('/', verifyToken, verifyRole(['admin', 'receptionist', 'customer']), createRoom);
//Admins can update rooms
router.put('/:id', verifyToken, verifyRole(['admin']), updateRoom);
//receptionist and customers can read rooms
router.get('/', verifyToken, verifyRole(['admin', 'receptionist', 'customer']), getAllRooms);
export default router;