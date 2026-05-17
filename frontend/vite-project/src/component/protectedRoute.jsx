import { UseContext } from "../context/userContex";
import { Navigate } from "react-router-dom";
const ProtectedRoute = ({ children }) => {
    const { token } = UseContext(UserContext);
    if (!token) {
        return <Navigate to="/login" />;
    }
    return children;
};
export default ProtectedRoute;