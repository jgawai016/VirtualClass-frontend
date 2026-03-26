import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Lottie from "lottie-react";
import SuccessCheck from "../../Images/Success Check.json";

const Registration = () => {

  const [username, setUsername] = useState("");
  const [message,setMessage] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [userType, setUserType] = useState("");
  const [contact, setContact] = useState("");
  const [email, setEmail] = useState("");
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState("");
  const [error, setError] = useState("");
  const [showAnimation,setShowAnimation] = useState(false);

  const navigate = useNavigate();

  // Fetch students when GUARDIAN selected
  useEffect(() => {

    if (userType === "GUARDIAN") {

      axios
        .get("http://localhost:8080/api/students")
        .then((res) => setStudents(res.data))
        .catch((err) => console.error(err));

    } else {

      setStudents([]);
      setSelectedStudent("");

    }

  }, [userType]);



  const handleSubmit = async (e) => {

    e.preventDefault();
    setError("");

    // password validation
    if (password !== confirmPassword) {

      setError("Passwords do not match");
      return;

    }

    // guardian validation
    if (userType === "GUARDIAN" && !selectedStudent) {

      setError("Please select a student for Guardian");
      return;

    }

    try {

      const payload = {

        username,
        password,
        email,
        userType,
        ...(userType === "GUARDIAN" && { studentId: Number(selectedStudent) })

      };

      const url =
        userType === "GUARDIAN"
          ? "http://localhost:8080/api/guardian/register"
          : "http://localhost:8080/api/register";

      await axios.post(url, payload);

      // show success animation
      setMessage("Registration Successful");
      setShowAnimation(true);

      // clear fields
      setUsername("");
      setPassword("");
      setConfirmPassword("");
      setEmail("");
      setUserType("");
      setSelectedStudent("");

      // redirect
      setTimeout(() => {

        navigate("/");

      },2500);

    } catch (err) {

      if (err.response?.data?.message) {

        setError(err.response.data.message);

      } else if (err.response?.data?.error) {

        setError(err.response.data.error);

      } else {

        setError("Registration Failed");

      }

    }

  };

  return (
    <>

      {/* SUCCESS ANIMATION OVERLAY */}

      {showAnimation && (

        <div style={styles.overlay}>

          <Lottie
            animationData={SuccessCheck}
            loop={false}
            style={{ height:200 }}
          />

          <h2 style={styles.success}>{message}</h2>

        </div>

      )}

      <div style={styles.container}>

        <form onSubmit={handleSubmit} style={styles.form}>

          <h2>Create Account</h2>

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e)=>setUsername(e.target.value)}
            style={styles.input}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            style={styles.input}
            required
          />

          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e)=>setConfirmPassword(e.target.value)}
            style={styles.input}
            required
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            style={styles.input}
            required
          />
          <input
            type="text"
            placeholder="Contact Number"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            style={styles.input}
            required
          />

          <select
            value={userType}
            onChange={(e)=>setUserType(e.target.value)}
            style={styles.input}
            required
          >

            <option value="">Select User Type</option>
            <option value="ADMIN">Admin</option>
            <option value="TEACHER">Teacher</option>
            <option value="STUDENT">Student</option>
            <option value="GUARDIAN">Guardian</option>

          </select>

          {/* Guardian student dropdown */}

          {userType === "GUARDIAN" && (

            <select
              value={selectedStudent}
              onChange={(e)=>setSelectedStudent(e.target.value)}
              style={styles.input}
              required
            >

              <option value="">Select Student</option>

              {students.length === 0 ? (

                <option>No available students</option>

              ) : (

                students.map((student)=>(
                  <option key={student.id} value={student.id}>
                    {student.personalInfo?.fullName || student.username}
                  </option>
                ))

              )}

            </select>

          )}

          <button type="submit" style={styles.button}>

            Register

          </button>

          {error && <p style={styles.error}>{error}</p>}

        </form>

      </div>

    </>
  );

};

const styles = {

  container:{

    height:"150vh",
    display:"flex",
    justifyContent:"center",
    alignItems:"center"

  },

  form:{

    background:"#fff",
    padding:"40px",
    borderRadius:"10px",
    width:"320px",
    display:"flex",
    flexDirection:"column",
    gap:"15px"

  },

  input:{

    padding:"10px",
    borderRadius:"5px",
    border:"1px solid #ccc"

  },

  button:{

    padding:"10px",
    borderRadius:"5px",
    border:"none",
    background:"#134e4e",
    color:"white",
    cursor:"pointer",
    fontWeight:"bold"

  },

  error:{

    color:"red",
    fontSize:"14px"

  },

  overlay:{

    position:"fixed",
    top:0,
    left:0,
    width:"100%",
    height:"100%",
    backgroundColor:"rgba(0,0,0,0.9)",
    display:"flex",
    flexDirection:"column",
    justifyContent:"center",
    alignItems:"center",
    zIndex:9999

  },

  success:{

    color:"white",
    marginTop:"10px"

  }

};

export default Registration;