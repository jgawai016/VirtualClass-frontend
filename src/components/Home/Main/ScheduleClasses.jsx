import { useState,useEffect } from "react";
import axios from "axios";
import "../../../style/ScheduleClasses.css";
import Loading from '../Loading';

const SceduleClasses = () => {

    const [classes, setClasses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchAllClasses();
        setTimeout(()=>{
      setLoading(false);
    },2000);
    }, []);

    const fetchAllClasses = async () => {
        try {
        const response = await axios.get(
            "http://localhost:8080/api/classes/allclass"
        );
        setClasses(response.data);
        console.log(classes);
        } catch (err) {
        setError("Failed to load classes.");
        console.error(err);
        } finally {
        setLoading(false);
        }
    };

    return(
       <div className="all-classes-container">
      <h2 className="page-title">All Classes</h2>

      {loading && <p className="status-message">{<Loading />}</p>}

      {error && <p className="error-message">{error}</p>}

      {!loading && classes.length === 0 && (
        <p className="status-message">No classes available.</p>
      )}

      <div className="classes-grid">
        {classes.map((cls) => (
          <div key={cls.id} className="class-card">
            <div className="card-header">
              <h4>{cls.className}</h4>
              <span className="class-code">{cls.classCode}</span>
            </div>

            <p className="subject">
              <strong>Subject:</strong> {cls.subject}
            </p>

            <p className="teacher">
                <strong>Teacher:</strong> {cls.teacherName}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SceduleClasses