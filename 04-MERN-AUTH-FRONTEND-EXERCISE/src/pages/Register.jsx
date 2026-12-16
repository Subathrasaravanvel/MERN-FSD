import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";

function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    age: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password.length < 8 ||
        !/[A-Z]/.test(form.password) ||
        !/[a-z]/.test(form.password) ||
        !/[^A-Za-z0-9]/.test(form.password)) {
      setError("Password must have 8 characters, uppercase, lowercase and special character.");
      return;
    }

    if (!Number.isInteger(Number(form.age)) || Number(form.age) < 18) {
      setError("Age must be a whole number of 18 or above.");
      return;
    }

    setLoading(true);

    try {
      await register({ ...form, age: Number(form.age) });
      navigate("/login", {
        state: { message: "Registration successful. Please log in." },
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Cannot reach the server. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Create Account</h1>
        <p>Register for Bank Loan Request System</p>

        {error && <p className="error">{error}</p>}

        <input name="name" placeholder="Full Name" value={form.name}
          onChange={handleChange} required />

        <input type="email" name="email" placeholder="Email Address"
          value={form.email} onChange={handleChange} required />

        <input type="password" name="password" placeholder="Password"
          value={form.password} onChange={handleChange} required />

        <input type="number" name="age" placeholder="Age" min="18"
          value={form.age} onChange={handleChange} required />

        <button type="submit" disabled={loading}>
          {loading ? "Please wait..." : "Register"}
        </button>

        <p>Already have an account? <Link to="/login">Login</Link></p>
      </form>
    </div>
  );
}

export default Register;

