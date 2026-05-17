import payment from "../models/payment.js";
//create payment
export const createPayment = async (req, res) => {
    try {
        const newPayment = new payment({...req.body, status: 'paid', date: new Date() });
        const savedPayment = await newPayment.save();
        res.status(201).json(savedPayment);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};
//get all payments
export const getAllPayments = async (req, res) => {
    try {
        const allPayments = await payment.find();
        res.status(200).json(allPayments);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};
//get payment by id
export const getPaymentById = async (req, res) => {
    try {
        const paymentById = await payment.findById(req.params.id);
        if (!paymentById) {
            return res.status(404).json({ message: 'Payment not found' });
        }
        res.status(200).json(paymentById);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }   
};
//update payment
export const updatePayment = async (req, res) => {
    try {
        const updatedPayment = await payment.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedPayment) {
            return res.status(404).json({ message: 'Payment not found' });
        }
        res.status(200).json(updatedPayment);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};
//delete payment
export const deletePayment = async (req, res) => {
    try{
        const deletedPayment = await payment.findByIdAndDelete(req.params.id);
        if (!deletedPayment) {
            return res.status(404).json({ message: 'Payment not found' });
        }
        res.status(200).json({ message: 'Payment deleted successfully' });
        
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};
