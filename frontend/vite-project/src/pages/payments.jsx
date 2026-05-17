import { useEffect ,useState} from "react";
import axios from "axios";
export default function Payments() {
    const [payments, setPayments] = useState([]);   
    const [formData, setFormData] = useState({
        bookingId: "",
        amount: "",
        method: "cash",
        status: "pending"
    });
    const token = localStorage.getItem("token");    
    //get payments
    useEffect(() => {
        const fetchPayments = async () => {
            try {
                const response = await axios.get("http://localhost:5000/api/payments", {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setPayments(response.data);
            } catch (error) {
                console.error("Error fetching payments:", error);
            }
        };

        fetchPayments();
    }, [token]);
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post("http://localhost:5000/api/payments", formData, {
                headers: { Authorization: `Bearer ${token}` }
            });
            // Optionally, you can refresh the payments list or show a success message
        } catch (error) {
            console.error("Error submitting payment:", error);
        }
    };
    //delete payment
    const handleDelete = async (id) => {
        try {
            await axios.delete(`http://localhost:5000/api/payments/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            // Optionally, you can refresh the payments list or show a success message
        } catch (error) {
            console.error("Error deleting payment:", error);
        }
    };
    //update payment status 
    const handleUpdateStatus = async (id, status) => {
        try {
            await axios.put(`http://localhost:5000/api/payments/${id}`, { status }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            // Optionally, you can refresh the payments list or show a success message
        } catch (error) {
            console.error("Error updating payment status:", error);
        }
    };  
    return (
        <div>
            <h2>Payments</h2>
            <form onSubmit={handleSubmit}>
                <input type="text" name="bookingId" placeholder="Booking ID" value={formData.bookingId} onChange={handleChange} required />
                <input type="number" name="amount" placeholder="Amount" value={formData.amount} onChange={handleChange} required /> 
                <select name="method" value={formData.method} onChange={handleChange}>
                    <option value="cash">Cash</option>
                    <option value="card">Card</option>
                    <option value="online">Online</option>
                </select>
                <select name="status" value={formData.status} onChange={handleChange}>
                    <option value="pending">Pending</option>
                    <option value="completed">Completed</option>
                    <option value="failed">Failed</option>      
                </select>
                <button type="submit">Add Payment</button>
            </form>
            <ul>
                {payments.map((payment) => (
                    <li key={payment._id}>  
                        <strong>Booking ID:</strong> {payment.bookingId} - <strong>Amount:</strong> ${payment.amount} - <strong>Method:</strong> {payment.method} - <strong>Status:</strong> {payment.status}
                        <button onClick={() => handleDelete(payment._id)}>Delete</button>
                        {payment.status !== "completed" && (    
                            <button onClick={() => handleUpdateStatus(payment._id, "completed")}>Mark as Completed</button>
                        )}
                    </li>   
                ))}
            </ul>
        </div>
    );
}
