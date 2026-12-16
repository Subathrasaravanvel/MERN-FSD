import { useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch {
      alert("Logout failed. Please try again.");
    }
  };

  return (
    <div className="dashboard">
      <h1>Bank Loan Request System</h1>
      <h2>{user?.role === "ADMIN" ? "Admin Dashboard" : "Customer Dashboard"}</h2>

      <h3>Welcome, {user?.name || "User"}!</h3>

      <div className="profile-card">
        <h3>My Profile</h3>
        <p><strong>Name:</strong> {user?.name || "N/A"}</p>
        <p><strong>Email:</strong> {user?.email || "N/A"}</p>
        <p><strong>Age:</strong> {user?.age ?? "N/A"}</p>
        <p><strong>Role:</strong> {user?.role || "USER"}</p>
      </div>

      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Dashboard;
