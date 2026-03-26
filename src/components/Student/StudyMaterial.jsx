import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaFilePdf, FaDownload } from "react-icons/fa";
import { FaEye } from "react-icons/fa";

const StudyMaterial = () => {
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/study-materials") // Replace with your API
      .then((res) => {
        setMaterials(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError("Failed to fetch study materials");
        setLoading(false);
      });
  }, []);

  if (loading)
    return (
      <p className="text-center mt-20 text-gray-500 text-lg animate-pulse">
        Loading materials...
      </p>
    );
  if (error)
    return (
      <p className="text-center mt-20 text-red-500 font-semibold">{error}</p>
    );

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">
        Study Materials
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {materials.map((mat) => (
          <div
            key={mat.id}
            className="bg-white border rounded-xl shadow-md p-5 hover:shadow-xl transition duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center mb-3">
                <FaFilePdf className="text-red-600 text-3xl mr-3" />
                <h3 className="text-xl font-semibold text-gray-800">
                  {mat.title}
                </h3>
              </div>
              <p className="text-gray-600 mb-2">{mat.description}</p>
              <p className="text-gray-400 text-sm">
                Uploaded: {new Date(mat.uploadedAt).toLocaleDateString()}
              </p>
            </div>

                <a
                href={`http://localhost:8080/api/materials/download/${mat.fileName}`}
                target="_blank"
                rel="noopener noreferrer"
                className="view-btn"
              >
                <FaEye /> View
              </a>

              <a
                href={`http://localhost:8080/api/materials/download/${mat.fileName}`}
                download={mat.fileName} // <-- this tells browser to download
                className="download-btn"
              >
                <FaDownload /> Download
              </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudyMaterial;