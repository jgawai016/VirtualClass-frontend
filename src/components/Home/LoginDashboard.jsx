import { useState } from "react";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
  e.preventDefault();
  setMessage("");

  try {
    const endpoint =
      userType.toUpperCase() === "GUARDIAN"
        ? "http://localhost:8080/api/guardian/login"
        : "http://localhost:8080/api/login";

    const response = await axios.post(endpoint, {
      username,
      password,
      user_type: userType,
    });

    console.log("Login response:", response);

    // Safe destructuring
    const data = response?.data;
    if (!data) {
      setMessage("No response from server");
      return;
    }

    const { token, id, userType: roleFromServer } = data;

    if (!token || !id) {
      setMessage("Login failed - missing token or user ID");
      return;
    }

    // Store in localStorage
    localStorage.setItem("token", token);
    localStorage.setItem("userId", id);
    localStorage.setItem("username", username);
    localStorage.setItem("loginTime", new Date().getTime());

    const role = roleFromServer ? roleFromServer.toUpperCase() : userType.toUpperCase();

    // Navigate
    if (role === "ADMIN") navigate("/admindashboard");
    else if (role === "TEACHER") navigate("/teacher");
    else if (role === "STUDENT") navigate("/studentdashboard");
    else if (role === "GUARDIAN") navigate("/guardiandashboard");
    else setMessage("Invalid role");

  } catch (error) {
    console.error("Login error:", error);
    setMessage(error.response?.data || "Invalid credentials");
  }
};

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit} className="auth-form">
        <h2>Login</h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={styles.input}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
          required
        />

        <select
          value={userType}
          onChange={(e) => setUserType(e.target.value)}
          style={styles.input}
          required
        >
          <option value="">Select User Type</option>
          <option value="ADMIN">Admin</option>
          <option value="TEACHER">Teacher</option>
          <option value="STUDENT">Student</option>
          <option value="GUARDIAN">Guardian</option>
        </select>

        <button type="submit" style={styles.button}>
          Login
        </button>

        <p
          style={{ marginTop: "10px", cursor: "pointer", color: "#2563eb" }}
          onClick={() => navigate("/reset-password")}
        >
          Forgot / Reset Password?
        </p>

        {message && <p>{message}</p>}
      </form>
    </div>
  );
};

const styles = {
 container: {
    height: "150vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#fff",
  },
  form: {
    background: "#fff",
    padding: "40px",
    borderRadius: "10px",
    width: "300px",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  input: {
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "10px",
    borderRadius: "5px",
    border: "none",
    background: "#134e4e",
    color: "white",
    cursor: "pointer",
  },
  error: {
    color: "red",
    fontSize: "14px",
  },
};

export default Login;