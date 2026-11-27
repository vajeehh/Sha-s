
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
    const token = localStorage.getItem("owner_access");

    if (!token) {
        return <Navigate to="/owner/login" replace />;
    }

    return children;
}

export default ProtectedRoute;
