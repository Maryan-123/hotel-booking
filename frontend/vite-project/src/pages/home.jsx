import { useNavigate } from "react-router";
export default function Home() {
    const navigate = useNavigate();
    return (
        <div>
            <h2>Welcome to Our Hotel Booking App</h2>
            <button onClick={() => navigate('/login')}>Get Started</button>
        </div>

    );
}