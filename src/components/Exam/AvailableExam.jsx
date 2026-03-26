import { useEffect, useState } from "react";
import axios from "axios";

const AvailableExams = ({ classCode, studentId }) => {

  const [exams, setExams] = useState([]);

  useEffect(() => {

    axios
      .get(`http://localhost:8080/api/exams/class/${classCode}`)
      .then((res) => setExams(res.data));

  }, [classCode]);

  return (
    <div>
      <h2>Available Exams</h2>

      {exams.map((exam) => (

        <div key={exam.id} style={{border:"1px solid gray",padding:"10px",margin:"10px"}}>

          <h3>{exam.title}</h3>

          <p>{exam.description}</p>

          <p>Start : {exam.startTime}</p>

          <p>End : {exam.endTime}</p>

          <button
            onClick={() =>
              window.location.href=`/start-exam/${exam.id}/${studentId}`
            }
          >
            Start Exam
          </button>

        </div>

      ))}
    </div>
  );
};

export default AvailableExams;