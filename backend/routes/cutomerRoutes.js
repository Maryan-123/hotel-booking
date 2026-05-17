import express from 'express';
import {createCustomer, deleteCustomer,getAllCustomers,updateCustomer } from '../controllers/customerController.js';
import { verifyToken } from '../middlewares/auth.js';
import { verifyRole } from '../middlewares/authRBAC.js';
import customers from '../models/customers.js';
const router = express.Router();
//Admins and receptionists can create customers
router.post('/', verifyToken, verifyRole(['admin', 'receptionist']), createCustomer);
//Admins can update customers
router.put('/:id', verifyToken, verifyRole(['admin']), updateCustomer);
//Admins can delete customers
router.delete('/:id', verifyToken, verifyRole(['admin']), deleteCustomer);
//get all customers
router.get('/', verifyToken, verifyRole(['admin', 'receptionist', 'customer']), getAllCustomers);
export default router;
