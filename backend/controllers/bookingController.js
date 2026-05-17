import booking from "../models/booking.js";
export const createBooking = async (req, res) => {
    try {
        const newBooking = new booking({
            userId: req.user.id,
            roomId: req.body.roomId,
            checkIn: req.body.checkIn,
            checkOut: req.body.checkOut
        });
        const savedBooking = await newBooking.save();
        res.status(201).json(savedBooking);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};
export const getAllBookings = async (req, res) => {
    try { 
        const allBookings = await booking.find();
        res.status(200).json(allBookings);
    }   
    catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};
export const getBookingById = async (req, res) => {
    try {
        const bookingById = await booking.findById(req.params.id);
        if (!bookingById) {
            return res.status(404).json({ message: 'Booking not found' });
        }
        res.status(200).json(bookingById);
    }   
    catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};
export const updateBooking = async (req, res) => {
    try {
        const updatedBooking = await booking.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedBooking) {
            return res.status(404).json({ message: 'Booking not found' });
        }
        res.status(200).json(updatedBooking);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }   
};
export const deleteBooking = async (req, res) => {
    try { 
        const deletedBooking = await booking.findByIdAndDelete(req.params.id);
        if (!deletedBooking) {
            return res.status(404).json({ message: 'Booking not found' });
        }  
        res.status(200).json({ message: 'Booking deleted successfully' });
    }
    catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};
