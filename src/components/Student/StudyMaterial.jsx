import React, { useEffect, useState } from "react";
import api from "../Home/API"; // Use your API instance
import { FaFilePdf, FaDownload, FaEye } from "react-icons/fa";

const StudyMaterial = () => {
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMaterials = async () => {
      try {
        const res = await api.get("/api/study-materials"); // relative to baseURL in api.js
        setMaterials(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch study materials");
      } finally {
        setLoading(false);
      }
    };

    fetchMaterials();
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
              {mat.description && <p className="text-gray-600 mb-2">{mat.description}</p>}
              <p className="text-gray-400 text-sm">
                Uploaded: {new Date(mat.uploadedAt).toLocaleDateString()}
              </p>
            </div>

            <div className="flex mt-3 space-x-3">
              <a
                href={`/api/materials/download/${mat.fileName}`}
                target="_blank"
                rel="noopener noreferrer"
                className="view-btn"
              >
                <FaEye /> View
              </a>

              <a
                href={`/api/materials/download/${mat.fileName}`}
                download={mat.fileName}
                className="download-btn"
              >
                <FaDownload /> Download
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudyMaterial;