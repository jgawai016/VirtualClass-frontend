import { useState } from "react";
import "../../style/UpdateProfile.css";
import axios from "axios";
import { FaUserCircle, FaCamera } from "react-icons/fa";
import { useEffect } from "react";

const UpdateProfile = () => {

    const userId = localStorage.getItem("userId");
    const token = localStorage.getItem("token");
    const [profileImage, setProfileImage] = useState(null);
    const [message,setMessage] = useState("");
    const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    contact: "",
    course: ""
  });

   useEffect(() => {
    axios
      .get(`http://localhost:8080/api/personalinfo/user/${userId}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then((res) => {
        if (res.data) {
          setFormData({
            fullName: res.data.fullName || "",
            email: res.data.email || "",
            contact: res.data.contact || "",
            course: res.data.course || ""
          });
        }
      })
      .catch((err) => console.log(err));
  }, [userId, token]);
 
  //handle Image change
  const handleImageChange = (e) => {
      const file = e.target.files[0];
      if(file){
        setProfileImage(URL.createObjectURL(file));
      }
    };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
 
   // Update data
   const handleSubmit = async (e) => {
   e.preventDefault();
 
   try {
     const response = await axios.put(
       `http://localhost:8080/api/personalinfo/update/${userId}`,
       formData,
       {
         headers: { Authorization: `Bearer ${token}` }
       }
     );
 
     if(response.status === 200){
      setMessage("Profile updated successfully");
    }
    
     // Important part
     setFormData({
       fullName: response.data.fullName || "",
       email: response.data.email || "",
       contact: response.data.contact || "",
       course: response.data.course || ""
     });
 
     setMessage("Profile updated successfully");
 
   } catch (error) {
     console.error(error);
     setMessage("Update failed");
   }
 };

  return (
    <div className="update-container">
      <div className="update-card">

        {/* Profile Header */}
        <div className="profile-header">
          <div className="profile-image-wrapper">
            {profileImage ? (
              <img src={profileImage} alt="Profile" className="profile-image" />
            ) : (
              <FaUserCircle className="default-icon" />
            )}

            <label className="upload-icon">
              <FaCamera />
              <input type="file" hidden onChange={handleImageChange} />
            </label>
          </div>

          <h3>Update Profile</h3>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
              {message && <p className="update-message">{message}</p>}
          <input
            type="text"
            name="fullName"
            placeholder="Enter Full Name"
            value={formData.fullName}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={formData.email}
            onChange={handleChange}
          />

          <input
            type="text"
            name="contact"
            placeholder="Enter Contact Number"
            value={formData.contact}
            onChange={handleChange}
          />

          <input
            type="text"
            name="course"
            placeholder="Enter Course"
            value={formData.course}
            onChange={handleChange}
          />

          <button type="submit">
            Save Changes
          </button>

        </form>
      </div>
    </div>
  );
};

export default UpdateProfile;