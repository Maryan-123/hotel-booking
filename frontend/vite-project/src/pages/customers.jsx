import { useEffect,useState } from "react";
import axios from "axios";
export default function Customers() {
    const [customers, setCustomers] = useState([]);
    useEffect(() => {
        axios.get("http://localhost:5000/api/customers")
            .then(response => { 
                setCustomers(response.data);
            })
            .catch(error => {
                console.error("Error fetching customers:", error);
            });
    }, []);
    //add user only admin can add user
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        role: "customer"
    });
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };  
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post("http://localhost:5000/api/auth/register", formData);
            alert("Customer added successfully");
            setFormData({ name: "", email: "", password: "", role: "customer" });
        } catch (error) {
            alert("Failed to add customer");
        }
    };
    //delete user only admin can delete user
    const handleDelete = async (id) => {
        try {
            await axios.delete(`http://localhost:5000/api/customers/${id}`);
            setCustomers(customers.filter(customer => customer._id !== id));
        } catch (error) {
            alert("Failed to delete customer");
        }
    };
    // update user role only admin can update user role
    const handleUpdateRole = async (id, role) => {
        try {
            await axios.put(`http://localhost:5000/api/customers/${id}`, { role });
            setCustomers(customers.map(customer => customer._id === id ? { ...customer, role } : customer));
        } catch (error) {
            alert("Failed to update customer role");
        }
    };
    return (
        <div>
            <h2>Customers</h2>
            <form onSubmit={handleSubmit}>
                <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
                <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
                <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} required />
                <button type="submit">Add Customer</button>
            </form>
            <ul>
                {customers.map(customer => (
                    <li key={customer._id}>
                        <span>{customer.name} - {customer.email}</span>
                        <button onClick={() => handleDelete(customer._id)}>Delete</button>
                        <select value={customer.role} onChange={(e) => handleUpdateRole(customer._id, e.target.value)}>
                            <option value="customer">Customer</option>
                            <option value="admin">Admin</option>
                        </select>
                    </li>
                ))}
            </ul>
        </div>
    );
}