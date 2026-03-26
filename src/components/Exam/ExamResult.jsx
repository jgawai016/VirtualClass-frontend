import { useEffect, useState } from "react";
import axios from "axios";

const ExamResults = ({ examId }) => {

  const [results, setResults] = useState([]);

  useEffect(()=>{

    axios
      .get(`http://localhost:8080/api/exam-attempt/results/${examId}`)
      .then(res => setResults(res.data));

  },[examId]);

  return(

    <div>

      <h2>Exam Results</h2>

      <table border="1">

        <thead>

          <tr>

            <th>Student ID</th>

            <th>Marks</th>

          </tr>

        </thead>

        <tbody>

          {results.map((r,index)=>(

            <tr key={index}>

              <td>{r.studentId}</td>

              <td>{r.obtainedMarks}/{r.totalMarks}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

};

export default ExamResults;