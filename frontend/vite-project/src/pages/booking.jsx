import { useEffect,useState } from "react";
import axios from "axios";
export default function Booking() {
    const [rooms, setRooms] = useState([]);
    const [formData, setFormData] = useState({
        userId: "",
        roomNumber: "",
        checkInDate: "",
        checkOutDate: ""
    });
    const token = localStorage.getItem("token");
    useEffect(() => {
        const fetchRooms = async () => {
            try {
                const response = await axios.get("http://localhost:5000/api/rooms", {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setRooms(response.data);
            } catch (error) {
                console.error("Error fetching rooms:", error);
            }
        };
        fetchRooms();
    }, [token]);
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post("http://localhost:5000/api/bookings", formData, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setFormData({
                userId: "",
                roomNumber: "",
                checkInDate: "",
                checkOutDate: ""
            });
        } catch (error) {
            console.error("Error submitting booking:", error);
        }
    };  
    //delete booking
    const handleDelete = async (id) => {
        try {   
            await axios.delete(`http://localhost:5000/api/bookings/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
        } catch (error) {
            console.error("Error deleting booking:", error);
        }
    };      
    //update booking
    const handleUpdate = async (id, updatedData) => {
        try {
            await axios.put(`http://localhost:5000/api/bookings/${id}`, updatedData, {
                headers: { Authorization: `Bearer ${token}` }
            }); 
        } catch (error) {
            console.error("Error updating booking:", error);
        }
    };
    return (
        <div>
            <h2>Book a Room</h2>
            <form onSubmit={handleSubmit}>
                <input type="text" name="userId" placeholder="User ID" value={formData.userId} onChange={handleChange} required />
                <select name="roomNumber" value={formData.roomNumber} onChange={handleChange} required>
                    <option value="">Select a room</option>
                    {rooms.map(room => (
                        <option key={room._id} value={room.roomNumber}>
                            {room.roomNumber} - {room.type}
                        </option>
                    ))}
                </select>
                <input type="date" name="checkInDate" placeholder="Check-in Date" value={formData.checkInDate} onChange={handleChange} required />
                <input type="date" name="checkOutDate" placeholder="Check-out Date" value={formData.checkOutDate} onChange={handleChange} required />
                <button type="submit">Book Room</button>
            </form>
        </div>
    );
}