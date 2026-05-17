import express from 'express';
import { createUser, deleteUser,getAllUsers,updateUser } from '../controllers/userController.js';
import { verifyToken } from '../middlewares/auth.js';
import { verifyRole } from '../middlewares/authRBAC.js';
const router = express.Router();
//Admins can make CRUD
router.post('/register', verifyToken, verifyRole(['admin']), createUser);
router.put('/:id', verifyToken, verifyRole(['admin']), updateUser);
router.delete('/:id', verifyToken, verifyRole(['admin']), deleteUser);
router.get('/', verifyToken, verifyRole(['admin']), getAllUsers);
//receptionist can only read users
router.get('/', verifyToken, verifyRole(['admin', 'receptionist']), getAllUsers);
export default router;