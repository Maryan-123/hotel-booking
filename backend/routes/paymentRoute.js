import express from 'express';
import { createPayment, deletePayment,getAllPayments,updatePayment } from '../controllers/paymentController.js';
import { verifyToken } from '../middlewares/auth.js';
import { verifyRole } from '../middlewares/authRBAC.js';
const router = express.Router();
//user can make CRUD 
router.post('/', verifyToken, verifyRole(['user']), createPayment);
router.put('/:id', verifyToken, verifyRole(['user']), updatePayment);
router.delete('/:id', verifyToken, verifyRole(['user']), deletePayment);
//admin can make CRUD
router.get('/', verifyToken, verifyRole(['admin']), getAllPayments);
router.get('/:id', verifyToken, verifyRole(['admin']), createPayment);
router.put('/:id', verifyToken, verifyRole(['admin']), updatePayment);
router.delete('/:id', verifyToken, verifyRole(['admin']), deletePayment);

//receptionist can only read payments
router.get('/', verifyToken, verifyRole(['admin', 'receptionist']), getAllPayments);
export default router;
