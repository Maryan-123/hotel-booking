export default function Navbar() {
    const {logout} = UseContext(UserContext);
    
    return (
        <nav>
            <h1>Hotel Booking App</h1>
            <button onClick={logout}>Logout</button>
        </nav>
    );
}