import React from 'react';
import {useNavigate} from "react-router-dom";
import Rooms from '../../pages/Rooms';
import Payments from '../../pages/payments';
import Users from '../../pages/users.jsx';
import Customers from '../../pages/customers';
import Bookings from '../../pages/booking.jsx';

function Dashboard() {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    }
  return (
    
    <div>
      <h1>Welcome to the Dashboard</h1>
      <button onClick={() => navigate("/room")}>View Rooms</button>
      <button onClick={() => navigate("/payments")}>View Payments</button>
      <button onClick={() => navigate("/users")}>View Users</button>
      <button onClick={() => navigate("/customers")}>View Customers</button>
      <button onClick={() => navigate("/bookings")}>View Bookings</button>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}
export default Dashboard;
