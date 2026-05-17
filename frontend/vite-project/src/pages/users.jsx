import { useEffect,useState } from "react";
import axios from "axios";
export default function Users() {
    const [users, setUsers] = useState([]);
    const token = localStorage.getItem("token");
    //get users
    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await axios.get("http://localhost:5000/api/users", {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setUsers(response.data);
            }
            catch (error) {
                console.error("Error fetching users:", error);
            } 
        };
        fetchUsers();
    }, [token]);
    //delete user
    const handleDelete = async (id) => {
        try {
            await axios.delete(`http://localhost:5000/api/users/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            // Optionally, you can refresh the users list or show a success message
        }
        catch (error) {
            console.error("Error deleting user:", error);
        }   
    };
    //update user role
    const handleUpdateRole = async (id, role) => {
        try {
            await axios.put(`http://localhost:5000/api/users/${id}`, { role }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            // Optionally, you can refresh the users list or show a success message
        }
        catch (error) {
            console.error("Error updating user role:", error);
        }
    };  
    return (
        <div>
            <h2>Users</h2>  
            <ul>
                {users.map(user => (
                    <li key={user._id}>
                        {user.name} - {user.email} - {user.role}
                        <button onClick={() => handleDelete(user._id,user.role=="admin")}>Delete</button>
                        <button onClick={() => handleUpdateRole(user._id, user.role === "admin")}>
                            Update Role
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
