import express from 'express';
import { createBooking , deleteBooking,getAllBookings,updateBooking } from '../controllers/bookingController.js';
import { verifyToken } from '../middlewares/auth.js';
import { verifyRole } from '../middlewares/authRBAC.js';
const router = express.Router();
//user  can make CRUD 
router.post('/', verifyToken, verifyRole(['user']), createBooking);
router.put('/:id', verifyToken, verifyRole(['user']), updateBooking);
router.delete('/:id', verifyToken, verifyRole(['user']), deleteBooking);
//admin / reciptionist make CRUD
router.get('/', verifyToken, verifyRole(['admin', 'receptionist']), getAllBookings);
router.get('/:id', verifyToken, verifyRole(['admin', 'receptionist']), createBooking);
router.put('/:id', verifyToken, verifyRole(['admin', 'receptionist']), updateBooking);
router.delete('/:id', verifyToken, verifyRole(['admin', 'receptionist']), deleteBooking);
// read all
router.get('/', verifyToken, verifyRole(['admin', 'receptionist', 'customer']), getAllBookings);
export default router;