import { useEffect,useState } from "react";
import axios from "axios";
export default function Rooms() {
    const [rooms, setRooms] = useState([]);
    const [formData, setFormData] = useState({
        roomNumber: "",
        type: "",
        price: "",
        capacity: ""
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
            await axios.post("http://localhost:5000/api/rooms", formData, {
                headers: { Authorization: `Bearer ${token}` }
            });
            alert("Room added successfully");
            setFormData({ roomNumber: "", type: "", price: "", capacity: "" });
            getRooms();
        } catch (error) {
            alert("Failed to add room");
           
        }   
    };
    //delete room
    const handleDelete = async (id) => {
        try {
            await axios.delete(`http://localhost:5000/api/rooms/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            getRooms();
        } catch (error) {
            alert("Failed to delete room");
        }
    };
    return (
        <div>   
            <h2>Rooms</h2>
            <form onSubmit={handleSubmit}>
                <input type="text" name="roomNumber" placeholder="Room Number" value={formData.roomNumber} onChange={handleChange} required />
                <input type="text" name="type" placeholder="Room Type" value={formData.type} onChange={handleChange} required />
                <input type="number" name="price" placeholder="Price" value={formData.price} onChange={handleChange} required />
                <input type="number" name="capacity" placeholder="Capacity" value={formData.capacity} onChange={handleChange} required />
                <button type="submit">Add Room</button>
            </form>
           {/*rooms list */}
           <div>
               <h3>Existing Rooms</h3>
               <ul>
                   {rooms.map((room) => (
                       <li key={room._id}>
                           <strong>Room {room.roomNumber}</strong> - {room.type} (${room.price}/night) - Capacity: {room.capacity}
                           <button onClick={() => handleDelete(room._id)}>Delete</button>
                       </li>
                   ))}
               </ul>

           </div>
        </div>
    );
}
