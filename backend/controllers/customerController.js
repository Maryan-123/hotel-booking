import customers from "../models/customers.js";
// creating customer
export const createCustomer = async (req, res) => {
    try {
        const newCustomer = new customers(
           req.body);
        const savedCustomer = await newCustomer.save();
        res.status(201).json(savedCustomer);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

// get all customers
export const getAllCustomers = async (req, res) => {
    try {
        const allCustomers = await customers.find();
        res.status(200).json(allCustomers);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};
// get customer by id
export const getCustomerById = async (req, res) => {
    try {
        const customerById = await customers.findById(req.params.id);
        if (!customerById) {
            return res.status(404).json({ message: 'Customer not found' });
        }
        res.status(200).json(customerById);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};
// update customer
export const updateCustomer = async (req, res) => {
    try {
        const updatedCustomer = await customers.findByIdAndUpdate(req.params.id
            , req.body, { new: true });
        if (!updatedCustomer) {
            return res.status(404).json({ message: 'Customer not found' });
        }
        res.status(200).json(updatedCustomer);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }  
};
// delete customer
export const deleteCustomer = async (req, res) => {
    try {
        const deletedCustomer = await customers.findByIdAndDelete(req.params.id);
        if (!deletedCustomer) {
            return res.status(404).json({ message: 'Customer not found' });
        }
        res.status(200).json({ message: 'Customer deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};