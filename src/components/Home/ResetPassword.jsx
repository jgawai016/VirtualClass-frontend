import React, { useState } from "react";
import axios from "axios";
import "../../style/ResetPassword.css";

const ResetPassword = () => {

  const [formData, setFormData] = useState({
    username: "",
    newPassword: "",
    confirmPassword: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.newPassword !== formData.confirmPassword) {
      setMessage("Passwords do not match");
      return;
    }

    try {

      const response = await axios.post("http://localhost:8080/api/reset-password", {
          username: formData.username,
          newPassword: formData.newPassword
        });

      setMessage("Password updated successfully!");

    } catch (error) {
        console.error(error);
        setMessage(error.response?.data || "Error resetting password");
      }
  };

  return (
    <div className="reset-container">

      <form className="reset-card" onSubmit={handleSubmit}>

        <h2>Reset Password</h2>

        <input
          type="text"
          name="username"
          placeholder="Enter Username"
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="newPassword"
          placeholder="New Password"
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          onChange={handleChange}
          required
        />

        <button type="submit">Reset Password</button>

        {message && <p className="message">{message}</p>}

      </form>

    </div>
  );
};

export default ResetPassword;