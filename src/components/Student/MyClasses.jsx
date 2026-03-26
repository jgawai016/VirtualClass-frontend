import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import { MdClass } from "react-icons/md";
import { FaBook } from "react-icons/fa";
import { FiHash } from "react-icons/fi";
import { FiArrowRight } from "react-icons/fi";

import "../../style/MyClasses.css";

const MyClasses = () => {

  const [classes, setClasses] = useState([]);
  const navigate = useNavigate();

  const studentId = localStorage.getItem("userId");

  useEffect(() => {

    axios.get(
      `http://localhost:8080/api/enrollment/student/${studentId}/classes`
    )
    .then(res => setClasses(res.data))
    .catch(err => console.error(err));

  }, [studentId]);

  return (

   <div className="myclasses-container">

          <h2 className="page-title">
            <MdClass className="title-icon"/> My Classes
          </h2>

          {classes.length === 0 ? (
            <p className="empty-text">
              You are not enrolled in any classes.
            </p>
          ) : (
            <div className="classes-grid">
              {classes.map(cls => (
                <div key={cls.id} className="class-card">

                  {/* Card Header */}
                  <div className="card-header">
                    <MdClass className="class-icon"/>
                    <h3>{cls.className}</h3>
                  </div>

                  {/* Subject Info */}
                  <p className="subject">
                    <FaBook className="info-icon"/>
                    <strong> Subject:</strong> {cls.subject}
                  </p>

                  {/* Extra Info */}
                  <p className="teacher-info">
                    <strong>Teacher:</strong> {cls.teacherName || "N/A"}
                  </p>
                  <p className="enrolled-info">
                    <strong>Enrolled Students:</strong> {cls.studentCount || 0}
                  </p>

                  {/* Footer */}
                  <div className="card-footer">
                    <span className="class-code">
                      <FiHash /> {cls.classCode}
                    </span>
                    <button
                      className="view-btn"
                      onClick={() =>
                        navigate(`/studentdashboard/classDetail/${cls.classCode}`)
                      }
                    >
                      View <FiArrowRight/>
                    </button>
                  </div>

                </div>
              ))}
            </div>
          )}
        </div>


  );
};

export default MyClasses;