import { useEffect, useState } from "react";
import api from "../Home/API";
import { FaDownload } from "react-icons/fa";
import "../../style/AssignmentList.css";

const AssignmentList = ({ classCode }) => {

  const [assignments, setAssignments] = useState([]);

  useEffect(() => {

    if (!classCode) return;

    const fetchAssignments = async () => {
      try {

        const res = await api.get(
          `/api/assignments/class/${classCode}`
        );

        setAssignments(res.data);

      } catch (error) {
        console.error(error);
      }
    };

    fetchAssignments();

  }, [classCode]);

  return (
    <div className="assignment-container">

      <h2 className="assignment-title">📚 Assignments</h2>

      {assignments.length === 0 ? (
        <p>No assignments yet.</p>
      ) : (

        <table className="assignment-table">

          <thead>
            <tr>
              <th>Title</th>
              <th>Description</th>
              <th>Deadline</th>
              <th>File</th>
            </tr>
          </thead>

          <tbody>

            {assignments.map((a) => (

              <tr key={a.id}>
                <td>{a.title}</td>
                <td>{a.description}</td>
                <td className="deadline">
                  {a.deadline ? new Date(a.deadline).toLocaleString() : "N/A"}
                </td>

              <td>
                {a.filePath ? (
                  <a
                    className="download-btn"
                    href={`${api.defaults.baseURL}/api/files/download?filePath=${encodeURIComponent(a.filePath)}`}
                  >
                    <FaDownload /> Download
                  </a>
                ) : (
                  <span>No file</span>
                )}
              </td>
              </tr>

            ))}

          </tbody>

        </table>

      )}

    </div>
  );
};

export default AssignmentList;