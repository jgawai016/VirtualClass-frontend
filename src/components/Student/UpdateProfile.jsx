import { useEffect, useState } from "react";
import api from "../Home/API";

const StudentProfile = () => {
  const userId = localStorage.getItem("userId");

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    contact: "",
    course: ""
  });

  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Load existing profile data
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get(`/api/personalinfo/getInfoById/${userId}`);
        if (res.data) {
          setFormData({
            fullName: res.data.fullName || "",
            email: res.data.email || "",
            contact: res.data.contact || "",
            course: res.data.course || ""
          });
        }
      } catch (err) {
        console.error("Failed to fetch profile:", err);
        setMessage("Failed to load profile ❌");
      }
    };
    fetchProfile();
  }, [userId]);

  // Auto-hide messages after 4 seconds
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(""), 4000);
    return () => clearTimeout(timer);
  }, [message]);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Update profile
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await api.put(`/api/personalinfo/update/${userId}`, formData);
      setFormData({
        fullName: res.data.fullName || "",
        email: res.data.email || "",
        contact: res.data.contact || "",
        course: res.data.course || ""
      });
      setMessage("Profile updated successfully ✅");
    } catch (error) {
      console.error("Update failed:", error);
      setMessage("Update failed ❌");
    }
    setSubmitting(false);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.heading}>Student Profile</h2>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <input
            type="text"
            name="contact"
            placeholder="Contact Number"
            value={formData.contact}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <input
            type="text"
            name="course"
            placeholder="Course"
            value={formData.course}
            onChange={handleChange}
            style={styles.input}
          />

          <button type="submit" style={styles.button} disabled={submitting}>
            {submitting ? "Updating..." : "Update Profile"}
          </button>

          {message && <p style={styles.message}>{message}</p>}
        </form>
      </div>
    </div>
  );
};

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(to right, #134e4e, #0f766e)"
  },
  card: {
    background: "#ffffff",
    padding: "40px",
    borderRadius: "15px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
    width: "400px"
  },
  heading: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#134e4e"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px"
  },
  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "14px"
  },
  button: {
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    background: "#134e4e",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "0.3s"
  },
  message: {
    textAlign: "center",
    marginTop: "10px",
    fontWeight: "bold"
  }
};

export default StudentProfile;