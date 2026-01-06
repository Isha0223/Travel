import { Navigate } from "react-router-dom";

export default function AdminRoute({ children }) {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  // must be logged in AND admin
  if (!token || user?.role !== "admin") {
    return <Navigate to="/login" />;
  }

  return children;
}
