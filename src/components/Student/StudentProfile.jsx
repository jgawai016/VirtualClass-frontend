import { useEffect, useState } from "react";
import axios from "axios";
import "../../style/StudentProfile.css";

const StudentProfile = () => {

  const userId = localStorage.getItem("userId");
  const token = localStorage.getItem("token");

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    contact: "",
    course: ""
  });

  const [message, setMessage] = useState("");

  /* Load existing profile */

  useEffect(() => {

    axios.get(
      `http://localhost:8080/api/personalinfo/getInfoByUserId/${userId}`,
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    )
    .then(res => {

      if(res.data){
        setFormData({
          fullName: res.data.fullName || "",
          email: res.data.email || "",
          contact: res.data.contact || "",
          course: res.data.course || ""
        });
      }

    })
    .catch(err => console.error(err));

  }, [userId, token]);

  /* Handle input change */

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };

  /* Update profile */

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const res = await axios.put(
        `http://localhost:8080/api/personalinfo/update/${userId}`,
        formData,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      setFormData(res.data);
      setMessage("Profile updated successfully ✅");

    } catch (error) {

      setMessage("Update failed ❌");

    }

  };

  return (

    <div className="profile-container">

      <div className="profile-card">

        <h2>Student Profile</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
          />

          <input
            type="text"
            name="contact"
            placeholder="Contact"
            value={formData.contact}
            onChange={handleChange}
          />

          <input
            type="text"
            name="course"
            placeholder="Course"
            value={formData.course}
            onChange={handleChange}
          />

          <button type="submit">
            Update Profile
          </button>

          {message && (
            <p className="profile-message">{message}</p>
          )}

        </form>

      </div>

    </div>

  );

};

export default StudentProfile;